export type Locale = 'en' | 'ar';

const dict = {
  language: { en: 'Language', ar: 'اللغة' },
  welcome: { en: "Let's set up your running profile", ar: 'لنُعدّ ملفك الشخصي للجري' },
  consent: {
    en: 'I agree to the Privacy Policy and Terms of Use, and consent to processing my health-related data to personalize training.',
    ar: 'أوافق على سياسة الخصوصية وشروط الاستخدام، وأوافق على معالجة بياناتي الصحية لتخصيص التدريب.',
  },
  next: { en: 'Next', ar: 'التالي' },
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
