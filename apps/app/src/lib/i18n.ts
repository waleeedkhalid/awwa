export type Locale = 'en' | 'ar';

const dict = {
  language: { en: 'Language', ar: 'اللغة' },
  welcome: { en: "Let's set up your running profile", ar: 'لنُعدّ ملفك الشخصي للجري' },
  consent_terms: { en: 'I agree to the Terms of Use.', ar: 'أوافق على شروط الاستخدام.' },
  consent_privacy: { en: 'I agree to the Privacy Policy.', ar: 'أوافق على سياسة الخصوصية.' },
  consent_health: {
    en: 'I consent to processing my health-related data (injuries, pain, screening answers) to personalize my training.',
    ar: 'أوافق على معالجة بياناتي الصحية (الإصابات والألم وإجابات الفحص) لتخصيص تدريبي.',
  },
  not_medical: {
    en: 'This app offers general fitness guidance. It is not intended for medical purposes and does not diagnose, treat or prevent any condition.',
    ar: 'يقدّم هذا التطبيق إرشادات لياقة عامة. وهو غير مخصص للأغراض الطبية ولا يشخّص أي حالة ولا يعالجها ولا يمنعها.',
  },
  landing_words: { en: 'week|goal|schedule', ar: 'أسبوعك|هدفك|جدولك' },
  landing_title: { en: 'A running plan that fits your week', ar: 'خطة جري تناسب أسبوعك' },
  landing_sub: {
    en: 'Tell us your goal and your free days. AWWA builds your plan and adjusts it as you log your runs.',
    ar: 'أخبرنا بهدفك وأيامك المتاحة. يبني AWWA خطتك ويعدّلها مع تسجيلك لجرياتك.',
  },
  landing_offer: { en: 'Free to use while we launch. No card needed.', ar: 'مجاني أثناء الإطلاق. لا حاجة لبطاقة.' },
  landing_tagline: {
    en: 'Tell us your goal and your free days. AWWA turns them into a plan you can follow, one run at a time.',
    ar: 'أخبرنا بهدفك وأيامك المتاحة. يحوّلها AWWA إلى خطة تتبعها، جرية بعد جرية.',
  },
  landing_panel: { en: 'Everything you need to start', ar: 'كل ما تحتاجه لتبدأ' },
  landing_week: { en: 'An example week', ar: 'مثال على أسبوع' },
  landing_week_note: { en: 'Your own plan is built from your goal and free days.', ar: 'تُبنى خطتك من هدفك وأيامك المتاحة.' },
  landing_s1_t: { en: 'Set your goal', ar: 'حدّد هدفك' },
  landing_s1_d: { en: 'From your first 5K to a marathon, with or without a race date.', ar: 'من أول 5 كم إلى الماراثون، بتاريخ سباق أو بدونه.' },
  landing_s2_t: { en: 'Log every run', ar: 'سجّل كل جرية' },
  landing_s2_d: { en: 'Distance, time and how it felt. Pace is worked out for you.', ar: 'المسافة والزمن وشعورك. نحسب لك السرعة.' },
  landing_s3_t: { en: 'See your plan', ar: 'تابع خطتك' },
  landing_s3_d: { en: 'Your week at a glance, in Arabic or English.', ar: 'أسبوعك في نظرة، بالعربية أو الإنجليزية.' },
  next: { en: 'Next', ar: 'التالي' },
  retry: { en: 'Retry', ar: 'إعادة المحاولة' },
  back: { en: 'Back', ar: 'رجوع' },
  finish: { en: 'Finish', ar: 'إنهاء' },
  step_of: { en: 'Step {n} of {total}', ar: 'الخطوة {n} من {total}' },
  about: { en: 'About you', ar: 'عنك' },
  birth_year: { en: 'Birth year', ar: 'سنة الميلاد' },
  gender: { en: 'Gender (optional)', ar: 'الجنس (اختياري)' },
  male: { en: 'Male', ar: 'ذكر' },
  female: { en: 'Female', ar: 'أنثى' },
  weight: { en: 'Weight, kg (optional)', ar: 'الوزن بالكيلوغرام (اختياري)' },
  height: { en: 'Height, cm (optional)', ar: 'الطول بالسنتيمتر (اختياري)' },
  background: { en: 'Running background', ar: 'خلفيتك في الجري' },
  new_runner: { en: "I'm new to running", ar: 'أنا مبتدئ في الجري' },
  months: { en: 'Months of running experience', ar: 'أشهر الخبرة في الجري' },
  weekly_km: { en: 'Average weekly distance, km', ar: 'متوسط المسافة الأسبوعية بالكيلومتر' },
  longest_km: { en: 'Longest recent run, km', ar: 'أطول جرية حديثة بالكيلومتر' },
  injuries: { en: 'Current injuries or physical limitations', ar: 'الإصابات أو القيود البدنية الحالية' },
  injuries_hint: { en: 'Leave empty if none', ar: 'اتركه فارغًا إن لم يوجد' },
  recent_result: { en: 'Recent race or timed run (optional)', ar: 'سباق أو جرية حديثة بتوقيت (اختياري)' },
  result_km: { en: 'Distance, km', ar: 'المسافة بالكيلومتر' },
  result_time: { en: 'Time (mm:ss or h:mm:ss)', ar: 'الزمن (د:ث أو س:د:ث)' },
  result_date: { en: 'Date (YYYY-MM-DD)', ar: 'التاريخ (سنة-شهر-يوم)' },
  goal: { en: 'Your goal', ar: 'هدفك' },
  start_running: { en: 'Start running', ar: 'البدء بالجري' },
  general_fitness: { en: 'Improve general fitness', ar: 'تحسين اللياقة العامة' },
  race_5k: { en: '5K', ar: '5 كم' },
  race_10k: { en: '10K', ar: '10 كم' },
  half_marathon: { en: 'Half marathon', ar: 'نصف ماراثون' },
  marathon: { en: 'Marathon', ar: 'ماراثون' },
  target_time: { en: 'Target time (optional)', ar: 'الزمن المستهدف (اختياري)' },
  race_date: { en: 'Race date (optional, YYYY-MM-DD)', ar: 'تاريخ السباق (اختياري، سنة-شهر-يوم)' },
  availability: { en: 'Training days', ar: 'أيام التدريب' },
  pick_days: { en: 'Days you can run', ar: 'الأيام التي يمكنك الجري فيها' },
  long_day: { en: 'Preferred long-run day (optional)', ar: 'يوم الجرية الطويلة المفضل (اختياري)' },
  day_1: { en: 'Mon', ar: 'الاثنين' },
  day_2: { en: 'Tue', ar: 'الثلاثاء' },
  day_3: { en: 'Wed', ar: 'الأربعاء' },
  day_4: { en: 'Thu', ar: 'الخميس' },
  day_5: { en: 'Fri', ar: 'الجمعة' },
  day_6: { en: 'Sat', ar: 'السبت' },
  day_7: { en: 'Sun', ar: 'الأحد' },
  health: { en: 'Health check', ar: 'الفحص الصحي' },
  disclaimer: {
    en: 'This is a screening questionnaire, not a medical diagnosis. If you have concerns, talk to a doctor before training.',
    ar: 'هذا استبيان فحص وليس تشخيصًا طبيًا. إذا كانت لديك مخاوف، فاستشر طبيبًا قبل التدريب.',
  },
  q_injuries: { en: 'Do you currently have an injury?', ar: 'هل لديك إصابة حاليًا؟' },
  q_limitations: { en: 'Do you have a physical limitation that affects running?', ar: 'هل لديك قيد بدني يؤثر على الجري؟' },
  q_medical: { en: 'Has a doctor restricted your physical activity?', ar: 'هل قيّد طبيب نشاطك البدني؟' },
  q_symptoms: {
    en: 'Do you have warning symptoms such as chest pain, dizziness or fainting?',
    ar: 'هل تعاني من أعراض تحذيرية مثل ألم الصدر أو الدوخة أو الإغماء؟',
  },
  q_illness: { en: 'Have you been ill recently?', ar: 'هل أُصبت بمرض مؤخرًا؟' },
  q_fatigue: { en: 'Do you feel unusually tired right now?', ar: 'هل تشعر بتعب غير معتاد الآن؟' },
  yes: { en: 'Yes', ar: 'نعم' },
  no: { en: 'No', ar: 'لا' },
  err_consent: { en: 'Consent is required to continue.', ar: 'الموافقة مطلوبة للمتابعة.' },
  err_year: { en: 'Enter a valid birth year.', ar: 'أدخل سنة ميلاد صحيحة.' },
  err_number: { en: 'Enter valid numbers.', ar: 'أدخل أرقامًا صحيحة.' },
  err_time: { en: 'Enter time as mm:ss or h:mm:ss.', ar: 'أدخل الزمن بصيغة د:ث أو س:د:ث.' },
  err_date: { en: 'Enter date as YYYY-MM-DD.', ar: 'أدخل التاريخ بصيغة سنة-شهر-يوم.' },
  err_result: { en: 'Fill all recent-result fields or none.', ar: 'املأ كل حقول النتيجة الحديثة أو اتركها كلها فارغة.' },
  err_goal: { en: 'Pick a goal to continue.', ar: 'اختر هدفًا للمتابعة.' },
  err_days: { en: 'Pick at least one day.', ar: 'اختر يومًا واحدًا على الأقل.' },
  err_answers: { en: 'Answer every health question.', ar: 'أجب عن كل أسئلة الفحص الصحي.' },
  err_save: { en: 'Could not save. Try again.', ar: 'تعذّر الحفظ. حاول مرة أخرى.' },
  delete_account: { en: 'Delete my account', ar: 'حذف حسابي' },
  delete_confirm: {
    en: 'This permanently deletes your account and all your data. This cannot be undone.',
    ar: 'سيؤدي هذا إلى حذف حسابك وجميع بياناتك نهائيًا ولا يمكن التراجع عنه.',
  },
  cancel: { en: 'Cancel', ar: 'إلغاء' },
  sign_out: { en: 'Sign out', ar: 'تسجيل الخروج' },
  tab_home: { en: 'Home', ar: 'الرئيسية' },
  tab_log: { en: 'Log', ar: 'التمارين' },
  unit_km: { en: 'km', ar: 'كم' },
  today: { en: 'Today', ar: 'اليوم' },
  no_workout_today: { en: 'No workout scheduled today.', ar: 'لا يوجد تمرين مقرر اليوم.' },
  this_week: { en: 'This week', ar: 'هذا الأسبوع' },
  no_plan: {
    en: 'No active training plan yet. Your plan will appear here once it is ready.',
    ar: 'لا توجد خطة تدريب نشطة بعد. ستظهر خطتك هنا عندما تصبح جاهزة.',
  },
  plan_status_paused: { en: 'Your plan is paused.', ar: 'خطتك متوقفة مؤقتًا.' },
  plan_status_suspended: { en: 'Your plan is suspended.', ar: 'خطتك معلّقة.' },
  current_goal: { en: 'Current goal', ar: 'هدفك الحالي' },
  goal_pending: { en: 'Plan not generated yet', ar: 'لم يتم إنشاء الخطة بعد' },
  no_goal: { en: 'No goal set', ar: 'لم يتم تحديد هدف' },
  level: { en: 'Running level', ar: 'مستوى الجري' },
  not_assessed: { en: 'Not yet assessed', ar: 'لم يتم التقييم بعد' },
  provisional: { en: 'provisional', ar: 'مؤقت' },
  lvl_1: { en: 'Novice', ar: 'مبتدئ جدًا' },
  lvl_2: { en: 'Beginner', ar: 'مبتدئ' },
  lvl_3: { en: 'Intermediate', ar: 'متوسط' },
  lvl_4: { en: 'Advanced', ar: 'متقدم' },
  lvl_5: { en: 'Competitive', ar: 'منافس' },
  plan_progress: { en: 'Plan progress', ar: 'تقدم الخطة' },
  weekly_distance: { en: 'Distance this week', ar: 'المسافة هذا الأسبوع' },
  completion_rate: { en: 'Workout completion', ar: 'إكمال التمارين' },
  history: { en: 'Workout history', ar: 'سجل التمارين' },
  no_history: { en: 'No workouts logged yet.', ar: 'لم تسجّل أي تمرين بعد.' },
  race_countdown: { en: 'Race countdown', ar: 'العد التنازلي للسباق' },
  days_left: { en: '{n} days to go', ar: 'باقٍ {n} يوم' },
  race_today: { en: 'Race day!', ar: 'يوم السباق!' },
  race_passed: { en: 'Race date has passed', ar: 'انتهى موعد السباق' },
  safety_alerts: { en: 'Safety alerts', ar: 'تنبيهات السلامة' },
  safety_alert_text: {
    en: 'A safety alert needs your attention. Training may be restricted.',
    ar: 'هناك تنبيه سلامة يحتاج إلى انتباهك. قد يكون التدريب مقيّدًا.',
  },
  load_failed: { en: 'Could not load your data. Pull to retry.', ar: 'تعذّر تحميل بياناتك. اسحب لإعادة المحاولة.' },
  log_workout: { en: 'Log a workout', ar: 'تسجيل تمرين' },
  status_completed: { en: 'Completed', ar: 'مكتمل' },
  status_partial: { en: 'Partly done', ar: 'جزئي' },
  status_missed: { en: 'Missed', ar: 'فائت' },
  duration: { en: 'Duration (mm:ss or h:mm:ss)', ar: 'المدة (د:ث أو س:د:ث)' },
  rpe: { en: 'Perceived exertion (1–10, optional)', ar: 'الجهد المُدرَك (1–10، اختياري)' },
  pain_q: { en: 'Did you feel pain or discomfort?', ar: 'هل شعرت بألم أو انزعاج؟' },
  pain_details: { en: 'Describe it (optional)', ar: 'صِفه (اختياري)' },
  link_planned: { en: 'Planned workout', ar: 'التمرين المخطط' },
  avg_pace: { en: 'Average pace', ar: 'متوسط الوتيرة' },
  per_km: { en: '/km', ar: '/كم' },
  save: { en: 'Save', ar: 'حفظ' },
  saved: { en: 'Workout saved.', ar: 'تم حفظ التمرين.' },
  err_distance: { en: 'Enter a distance and duration.', ar: 'أدخل المسافة والمدة.' },
  err_rpe: { en: 'Pick a rating from 1 to 10 or leave it empty.', ar: 'اختر تقييمًا من 1 إلى 10 أو اتركه فارغًا.' },
  wt_easy_run: { en: 'Easy run', ar: 'جري خفيف' },
  wt_long_run: { en: 'Long run', ar: 'جري طويل' },
  wt_recovery_run: { en: 'Recovery run', ar: 'جري استشفائي' },
  wt_tempo_run: { en: 'Tempo run', ar: 'جري إيقاعي' },
  wt_interval_training: { en: 'Intervals', ar: 'تمارين الفترات' },
  wt_threshold_run: { en: 'Threshold run', ar: 'جري العتبة' },
  wt_fartlek: { en: 'Fartlek', ar: 'فارتلك' },
  wt_hill_repeats: { en: 'Hill repeats', ar: 'تكرارات المرتفعات' },
  wt_strides: { en: 'Strides', ar: 'انطلاقات قصيرة' },
  wt_run_walk: { en: 'Run/walk', ar: 'جري ومشي' },
  wt_progression_run: { en: 'Progression run', ar: 'جري تصاعدي' },
  wt_rest_day: { en: 'Rest day', ar: 'يوم راحة' },
  sign_in: { en: 'Sign in', ar: 'تسجيل الدخول' },
  start_now: { en: 'Start now', ar: 'ابدأ الآن' },
  create_account: { en: 'Create account', ar: 'إنشاء حساب' },
  email: { en: 'Email', ar: 'البريد الإلكتروني' },
  password: { en: 'Password', ar: 'كلمة المرور' },
  sign_up: { en: 'Sign up', ar: 'إنشاء الحساب' },
  no_account: { en: 'No account? Sign up', ar: 'ليس لديك حساب؟ أنشئ حسابًا' },
  have_account: { en: 'Have an account? Sign in', ar: 'لديك حساب؟ سجّل الدخول' },
  forgot: { en: 'Forgot password?', ar: 'نسيت كلمة المرور؟' },
  err_enter_email: { en: 'Enter your email first.', ar: 'أدخل بريدك الإلكتروني أولًا.' },
  reset_sent: { en: 'Password reset email sent.', ar: 'تم إرسال رسالة إعادة تعيين كلمة المرور.' },
  confirm_email: { en: 'Check your email to confirm your account.', ar: 'تحقق من بريدك الإلكتروني لتأكيد حسابك.' },
  err_invalid_login: { en: 'Wrong email or password.', ar: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.' },
  err_exists: { en: 'This email already has an account. Try signing in.', ar: 'هذا البريد لديه حساب بالفعل. جرّب تسجيل الدخول.' },
  err_unconfirmed: { en: 'Confirm your email first, then sign in.', ar: 'أكّد بريدك الإلكتروني أولًا ثم سجّل الدخول.' },
  err_weak: { en: 'Password is too weak. Choose a stronger one.', ar: 'كلمة المرور ضعيفة. اختر كلمة أقوى.' },
  err_rate: { en: 'Too many attempts. Wait a minute and try again.', ar: 'محاولات كثيرة. انتظر دقيقة ثم حاول مجددًا.' },
  err_network: { en: 'Something went wrong. Check your connection and try again.', ar: 'حدث خطأ. تحقق من اتصالك وحاول مرة أخرى.' },
  show: { en: 'Show', ar: 'إظهار' },
  hide: { en: 'Hide', ar: 'إخفاء' },
  notifications: { en: 'Notifications', ar: 'الإشعارات' },
  notif_safety_alert: { en: 'Safety alert', ar: 'تنبيه سلامة' },
  notif_plan_changed: { en: 'Your training plan changed.', ar: 'تم تغيير خطة تدريبك.' },
  notif_workout_upcoming: { en: 'You have an upcoming workout.', ar: 'لديك تمرين قادم.' },
  notif_workout_missed: { en: 'You missed a workout.', ar: 'فاتك تمرين.' },
  notif_weekly_review_due: { en: 'Your weekly review is ready.', ar: 'مراجعتك الأسبوعية جاهزة.' },
  mark_read: { en: 'Mark as read', ar: 'تحديد كمقروء' },
  missed_workouts: { en: 'Workouts without a log: {n}', ar: 'تمارين بلا تسجيل: {n}' },
  tab_plan: { en: 'Plan', ar: 'الخطة' },
  tab_settings: { en: 'Settings', ar: 'الإعدادات' },
  week_n: { en: 'Week {n}', ar: 'الأسبوع {n}' },
  plan_status_active: { en: 'Your plan is active.', ar: 'خطتك نشطة.' },
  pause_plan: { en: 'Pause plan', ar: 'إيقاف الخطة مؤقتًا' },
  resume_plan: { en: 'Resume plan', ar: 'استئناف الخطة' },
  cancel_plan: { en: 'Cancel plan', ar: 'إلغاء الخطة' },
  cancel_confirm: {
    en: 'Cancel your training plan? Your workout history is kept.',
    ar: 'هل تريد إلغاء خطة التدريب؟ سيبقى سجل تمارينك.',
  },
  move_to: { en: 'Move to', ar: 'نقل إلى' },
  err_blocked: { en: "This action isn't available right now.", ar: 'هذا الإجراء غير متاح الآن.' },
  settings: { en: 'Settings', ar: 'الإعدادات' },
  profile: { en: 'Profile', ar: 'الملف الشخصي' },
  saved_generic: { en: 'Saved.', ar: 'تم الحفظ.' },
  availability_note: {
    en: 'Changing your training days may require your plan to be recalculated.',
    ar: 'قد يتطلب تغيير أيام التدريب إعادة حساب خطتك.',
  },
} as const;

export type StringKey = keyof typeof dict;

export function translate(locale: Locale, key: StringKey, vars?: Record<string, string | number>) {
  let s: string = dict[key][locale];
  for (const k in vars) s = s.replace(`{${k}}`, String(vars[k]));
  return s;
}

const ARABIC_DIGITS = '٠١٢٣٤٥٦٧٨٩';
/** Normalize Arabic-Indic digits so users can type numbers in either script. */
export const latinDigits = (s: string) =>
  s.replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d))).replace('٫', '.').trim();

export function parseNumber(s: string): number | null {
  const v = latinDigits(s);
  if (v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : NaN;
}

/** "mm:ss" or "h:mm:ss" -> seconds, null if empty, NaN if invalid. */
export function parseDuration(s: string): number | null {
  const v = latinDigits(s);
  if (v === '') return null;
  const parts = v.split(':').map(Number);
  if (parts.length < 2 || parts.length > 3 || parts.some((p) => !Number.isInteger(p) || p < 0)) return NaN;
  const secs = parts.reduce((acc, p) => acc * 60 + p, 0);
  return secs > 0 ? secs : NaN;
}

/** "YYYY-MM-DD" -> same string if a real date, null if empty, NaN if invalid. */
export function parseDate(s: string): string | null | typeof NaN {
  const v = latinDigits(s);
  if (v === '') return null;
  const d = new Date(`${v}T00:00:00Z`);
  return /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(d.getTime()) && d.toISOString().startsWith(v)
    ? v
    : NaN;
}
