import type { Database } from '@awwa/shared';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { todayStr, weekRange } from '@/lib/dates';
import { useSession } from '@/lib/session';
import { supabase } from '@/lib/supabase';

type T = Database['public']['Tables'];
export type Plan = Pick<T['training_plans']['Row'], 'id' | 'status' | 'start_date' | 'end_date' | 'current_revision_id'>;
export type Goal = T['goals']['Row'];
export type Classification = T['runner_classifications']['Row'];
export type Planned = T['planned_workouts']['Row'];
export type WorkoutLog = T['workout_logs']['Row'];
export type Notification = Pick<T['notifications']['Row'], 'id' | 'type' | 'created_at'>;
export type SafetyEvent = Pick<T['safety_events']['Row'], 'id' | 'category' | 'action' | 'created_at'>;

export type Dashboard = {
  plan: Plan | null;
  goal: Goal | null;
  classification: Classification | null;
  today: Planned[];
  week: Planned[];
  progress: { done: number; total: number } | null;
  weekDistanceM: number;
  completion: { done: number; due: number } | null;
  history: WorkoutLog[];
  alerts: SafetyEvent[];
  notifications: Notification[];
  missed: number;
};

const ok = <D,>(r: { data: D | null; error: unknown }) => {
  if (r.error) throw r.error;
  return r.data;
};

export async function fetchDashboard(): Promise<Dashboard> {
  const today = todayStr();
  const { start, end } = weekRange(today);

  const [plan, goals, cls, history, weekLogs, alerts, notifications] = await Promise.all([
    supabase
      .from('training_plans')
      .select('id, status, start_date, end_date, current_revision_id')
      .in('status', ['active', 'paused', 'suspended'])
      .maybeSingle()
      .then(ok),
    supabase.from('goals').select('*').in('status', ['active', 'draft']).order('created_at', { ascending: false }).then(ok),
    supabase.from('runner_classifications').select('*').order('created_at', { ascending: false }).limit(1).then(ok),
    supabase.from('workout_logs').select('*').order('workout_date', { ascending: false }).order('created_at', { ascending: false }).limit(10).then(ok),
    supabase.from('workout_logs').select('distance_m, completion_status').gte('workout_date', start).lte('workout_date', end).then(ok),
    supabase.from('safety_events').select('id, category, action, created_at').is('resolved_at', null).order('created_at', { ascending: false }).then(ok),
    supabase.from('notifications').select('id, type, created_at').is('read_at', null).order('created_at', { ascending: false }).limit(10).then(ok),
  ]);

  const planned: Planned[] = plan?.current_revision_id
    ? (ok(
        await supabase
          .from('planned_workouts')
          .select('*')
          .eq('plan_id', plan.id)
          .eq('revision_id', plan.current_revision_id)
          .neq('status', 'cancelled')
          .order('scheduled_date'),
      ) ?? [])
    : [];

  const linked = plan
    ? ok(
        await supabase
          .from('workout_logs')
          .select('planned_workout_id, completion_status')
          .not('planned_workout_id', 'is', null)
          .gte('workout_date', plan.start_date),
      )
    : [];

  const runs = planned.filter((w) => w.workout_type !== 'rest_day');
  const doneIds = new Set((linked ?? []).filter((l) => l.completion_status === 'completed').map((l) => l.planned_workout_id));
  const loggedIds = new Set((linked ?? []).map((l) => l.planned_workout_id));
  const due = runs.filter((w) => w.scheduled_date <= today);
  const sorted = [...(goals ?? [])].sort((a, b) => Number(b.status === 'active') - Number(a.status === 'active'));

  return {
    plan,
    goal: sorted[0] ?? null,
    classification: cls?.[0] ?? null,
    today: planned.filter((w) => w.scheduled_date === today),
    week: planned.filter((w) => w.scheduled_date >= start && w.scheduled_date <= end),
    progress: runs.length ? { done: runs.filter((w) => doneIds.has(w.id)).length, total: runs.length } : null,
    weekDistanceM: (weekLogs ?? [])
      .filter((l) => l.completion_status !== 'missed')
      .reduce((sum, l) => sum + (l.distance_m ?? 0), 0),
    completion: due.length ? { done: due.filter((w) => doneIds.has(w.id)).length, due: due.length } : null,
    history: history ?? [],
    alerts: alerts ?? [],
    notifications: notifications ?? [],
    missed: runs.filter((w) => w.scheduled_date < today && !loggedIds.has(w.id)).length,
  };
}

export function useDashboard() {
  const { session } = useSession();
  const [data, setData] = useState<Dashboard | null>(null);
  const [failed, setFailed] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Wait for the session: a cold load otherwise queries as anon and RLS returns empty rows.
  const load = useCallback(
    () =>
      !session
        ? Promise.resolve()
        : fetchDashboard()
        .then((d) => {
          setData(d);
          setFailed(false);
        })
        .catch(() => setFailed(true)),
    [session],
  );

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const refresh = useCallback(() => {
    setRefreshing(true);
    load().finally(() => setRefreshing(false));
  }, [load]);

  return { data, failed, refreshing, refresh };
}

/** Planned workouts for one date in the user's current plan revision (to link a log to). */
export async function plannedOnDate(date: string): Promise<Planned[]> {
  const plan = await supabase
    .from('training_plans')
    .select('id, current_revision_id')
    .eq('status', 'active')
    .maybeSingle()
    .then(ok);
  if (!plan?.current_revision_id) return [];
  const rows = await supabase
    .from('planned_workouts')
    .select('*')
    .eq('plan_id', plan.id)
    .eq('revision_id', plan.current_revision_id)
    .eq('scheduled_date', date)
    .neq('status', 'cancelled')
    .neq('workout_type', 'rest_day')
    .then(ok);
  return rows ?? [];
}
