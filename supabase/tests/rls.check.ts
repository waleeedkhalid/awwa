// RLS + constraint check for supabase/migrations, run on in-process Postgres (PGlite), no Docker needed.
// Run from a scratch dir: bun add @electric-sql/pglite && bun run <repo>/supabase/tests/rls.check.ts
// Stubs auth.users/auth.uid()/roles; real stack verification (supabase db reset) is still required.
import { PGlite } from "@electric-sql/pglite";
import { readdirSync, readFileSync } from "fs";

const dir = new URL("../migrations", import.meta.url).pathname;
const db = new PGlite();
await db.exec(`
  create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
  create schema auth;
  create table auth.users (id uuid primary key default gen_random_uuid());
  create function auth.uid() returns uuid language sql stable as
    $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  grant usage on schema auth to anon, authenticated, service_role;
  grant usage on schema public to anon, authenticated, service_role;
  alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
`);
for (const f of readdirSync(dir).sort()) {
  await db.exec(readFileSync(`${dir}/${f}`, "utf8"));
  console.log("applied", f);
}

let fail = 0;
const ok = (name: string, cond: boolean) => { console.log(cond ? "PASS" : "FAIL", name); if (!cond) fail++; };
const as = async (uid: string | null, role = "authenticated") => {
  await db.exec(`reset role; select set_config('request.jwt.claim.sub','${uid ?? ""}',false); set role ${role}`);
};
const throws = async (sql: string) => { try { await db.exec(sql); return false; } catch { return true; } };
const q = async (sql: string) => (await db.query<any>(sql)).rows;

// every public table has RLS
await db.exec("reset role");
const noRls = await q(`select relname from pg_class c join pg_namespace n on n.oid=c.relnamespace
  where n.nspname='public' and c.relkind='r' and not c.relrowsecurity`);
ok("RLS enabled on every public table", noRls.length === 0);
const anonGrants = await q(`select table_name from information_schema.role_table_grants
  where table_schema='public' and grantee='anon' limit 1`);
ok("anon has no table grants", anonGrants.length === 0);

const A = "00000000-0000-0000-0000-00000000000a", B = "00000000-0000-0000-0000-00000000000b";
await db.exec(`insert into auth.users(id) values ('${A}'),('${B}')`);
ok("profile created by trigger", (await q(`select count(*)::int c from public.profiles`))[0].c === 2);

// A writes own data
await as(A);
await db.exec(`update public.profiles set display_name='A', birth_year=1990 where id='${A}'`);
await db.exec(`insert into public.runner_profiles(user_id) values ('${A}')`);
await db.exec(`insert into public.goals(user_id,goal_type) values ('${A}','race_10k')`);
await db.exec(`insert into public.workout_logs(user_id,workout_date,completion_status,distance_m,duration_s,rpe)
  values ('${A}','2026-12-09','completed',10000,3000,6)`);
const log = (await q(`select avg_pace_s_per_km::float p, session_load::float l from public.workout_logs`))[0];
ok("pace = 300 s/km (CAL-02)", log.p === 300);
ok("session load = 50 min x 6 = 300 (CAL-03)", log.l === 300);

// future-dated log and onboarding skip are refused
ok("future-dated log rejected", await throws(`insert into public.workout_logs(user_id,workout_date,completion_status,distance_m,duration_s)
  values ('${A}', current_date + 5, 'completed', 5000, 1500)`));
ok("onboarding flag cannot be set by hand", await throws(`update public.profiles set onboarding_completed_at = now() where id='${A}'`));

// isolation
await as(B);
ok("B cannot read A's logs", (await q(`select * from public.workout_logs`)).length === 0);
ok("B cannot read A's goals", (await q(`select * from public.goals`)).length === 0);
ok("B cannot update A's profile", (await db.query(`update public.profiles set display_name='x' where id='${A}'`)).affectedRows === 0);
ok("B cannot insert as A", await throws(`insert into public.runner_profiles(user_id) values ('${A}')`));

// client-write restrictions
await as(A);
ok("client cannot insert profile", await throws(`insert into public.profiles(id) values (gen_random_uuid())`));
ok("client cannot insert active goal", await throws(`insert into public.goals(user_id,goal_type,status) values ('${A}','race_5k','active')`));
ok("time goal requires target_time_s", await throws(`insert into public.goals(user_id,goal_type,goal_mode) values ('${A}','race_5k','time')`));
ok("client cannot write classifications", await throws(`insert into public.runner_classifications(user_id,status,engine_version) values ('${A}','provisional','x')`));
ok("client cannot write training_plans", await throws(`insert into public.training_plans(user_id,goal_id,start_date) values ('${A}',gen_random_uuid(),'2026-12-10')`));
ok("client cannot write safety_events", await throws(`insert into public.safety_events(user_id,source,category,action,rules_version) values ('${A}','user_report','mild_discomfort','monitor','x')`));
ok("client cannot pre-set screening outcome", await throws(`insert into public.safety_screenings(user_id,context,answers,outcome) values ('${A}','onboarding','{}','eligible')`));
await db.exec(`insert into public.safety_screenings(user_id,context,answers) values ('${A}','onboarding','{}')`);
ok("client cannot update screening", await throws(`update public.safety_screenings set outcome='eligible'`));
ok("rpe 11 rejected", await throws(`insert into public.workout_logs(user_id,workout_date,completion_status,distance_m,duration_s,rpe) values ('${A}','2026-12-09','completed',1000,300,11)`));
ok("completed log needs distance", await throws(`insert into public.workout_logs(user_id,workout_date,completion_status) values ('${A}','2026-12-09','completed')`));
ok("client cannot delete logs", await throws(`delete from public.workout_logs`));
ok("cannot forge planned_workout link", await throws(`insert into public.workout_logs(user_id,planned_workout_id,workout_date,completion_status,distance_m,duration_s) values ('${A}',gen_random_uuid(),'2026-12-09','completed',1000,300)`));
await as(null, "anon");
ok("anon cannot read", await throws(`select * from public.profiles`));

// server side (service_role): plans, one-live-plan, one-active-goal, immutability, CAL-01
await as(null, "service_role");
const g1 = (await q(`select id from public.goals where user_id='${A}'`))[0].id;
await db.exec(`update public.goals set status='active' where id='${g1}'`);
ok("second active goal rejected", await throws(`insert into public.goals(user_id,goal_type,status) values ('${A}','race_5k','active')`));
await db.exec(`insert into public.training_plans(id,user_id,goal_id,start_date) values ('11111111-1111-1111-1111-111111111111','${A}','${g1}','2026-12-10')`);
ok("second live plan rejected", await throws(`insert into public.training_plans(user_id,goal_id,start_date) values ('${A}','${g1}','2026-12-11')`));
await db.exec(`insert into public.plan_revisions(id,user_id,plan_id,revision_no,reason,engine_version,rules_version)
  values ('22222222-2222-2222-2222-222222222222','${A}','11111111-1111-1111-1111-111111111111',1,'initial','e1','r1')`);
ok("plan_revisions immutable", await throws(`update public.plan_revisions set reason='goal_change'`));
await db.exec(`insert into public.planned_workouts(id,user_id,plan_id,revision_id,scheduled_date,week_no,workout_type)
  values ('33333333-3333-3333-3333-333333333333','${A}','11111111-1111-1111-1111-111111111111','22222222-2222-2222-2222-222222222222','2026-12-10',1,'easy_run')`);
ok("workout in another user's plan rejected", await throws(`insert into public.planned_workouts(user_id,plan_id,revision_id,scheduled_date,week_no,workout_type)
  values ('${B}','11111111-1111-1111-1111-111111111111','22222222-2222-2222-2222-222222222222','2026-12-10',1,'easy_run')`));
ok("CAL-01 mismatch rejected", await throws(`insert into public.runner_classifications(user_id,status,performance_level,training_capacity,overall_level,engine_version) values ('${A}','assessed',4,2,4,'x')`));
await db.exec(`insert into public.runner_classifications(user_id,status,performance_level,training_capacity,overall_level,engine_version) values ('${A}','assessed',4,2,3,'x')`);
ok("mandatory safety adjustment can't be rejected", await throws(`insert into public.plan_adjustments(user_id,plan_id,scope,status,is_mandatory_safety,proposed_changes) values ('${A}','11111111-1111-1111-1111-111111111111','weekly_schedule','rejected',true,'{}')`));

// client can read engine output, and link own log to own planned workout
await as(A);
ok("A reads own plan", (await q(`select * from public.training_plans`)).length === 1);
ok("A reads own planned workouts", (await q(`select * from public.planned_workouts`)).length === 1);
await db.exec(`insert into public.workout_logs(user_id,planned_workout_id,workout_date,completion_status,distance_m,duration_s) values ('${A}','33333333-3333-3333-3333-333333333333','2026-12-10','completed',5000,1800)`);
await as(B);
ok("B sees no plans", (await q(`select * from public.training_plans`)).length === 0);

// notifications: read_at only
await as(null, "service_role");
await db.exec(`insert into public.notifications(user_id,type) values ('${A}','plan_changed')`);
await as(A);
await db.exec(`update public.notifications set read_at=now()`);
ok("client cannot change notification type", await throws(`update public.notifications set type='safety_alert'`));

// account deletion cascades
await db.exec(`reset role; delete from auth.users where id='${A}'`);
const left = await q(`select (select count(*) from public.profiles where id='${A}')::int + (select count(*) from public.workout_logs where user_id='${A}')::int + (select count(*) from public.training_plans where user_id='${A}')::int c`);
ok("account deletion cascades", left[0].c === 0);

console.log(fail ? `\n${fail} FAILED` : "\nALL PASSED");
process.exit(fail ? 1 : 0);
