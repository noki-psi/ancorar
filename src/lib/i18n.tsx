import React, { createContext, useContext, useState, useEffect } from 'react';

export type SupportedLang = 'pt-BR' | 'en' | 'es' | 'zh' | 'hi' | 'fr' | 'ar' | 'ru';

export const LANGUAGES: { code: SupportedLang; label: string; native: string }[] = [
  { code: 'pt-BR', label: 'Portuguese', native: 'Português' },
  { code: 'en', label: 'English', native: 'English' },
  { code: 'es', label: 'Spanish', native: 'Español' },
  { code: 'zh', label: 'Chinese', native: '中文' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'fr', label: 'French', native: 'Français' },
  { code: 'ar', label: 'Arabic', native: 'العربية' },
  { code: 'ru', label: 'Russian', native: 'Русский' },
];

export interface TranslationDict {
  subtitle: string;
  homeTitle: string;
  homeDesc: string;
  startBtn: string;
  scaleTitle: string;
  scalePreSubtitle: string;
  scalePostSubtitle: string;
  selectedLevel: string;
  tapNumber: string;
  anchor0: string;
  anchor5: string;
  anchor10: string;
  continueBreathing: string;
  finishAndSummary: string;
  skipEval: string;
  inhale: string;
  inhaleSub: string;
  hold: string;
  holdSub: string;
  exhale: string;
  exhaleSub: string;
  holdPostSub: string;
  pause: string;
  resume: string;
  finish: string;
  remaining: string;
  rhythm: string;
  sessionDone: string;
  sessionDoneSub: string;
  before: string;
  after: string;
  variationRecorded: string;
  newSession: string;
  home: string;
  myHistory: string;
  globalPanel: string;
  sessionRecord: string;
  savedLocally: string;
  savedCloud: string;
  menuTitle: string;
  menuSub: string;
  aboutProject: string;
  lightTheme: string;
  darkTheme: string;
  language: string;
}

const translations: Record<SupportedLang, TranslationDict> = {
  'pt-BR': {
    subtitle: 'Pausa, respiração e reconexão',
    homeTitle: 'Respiração guiada',
    homeDesc: 'Um espaço simples para desacelerar o ritmo e respirar conscientemente.',
    startBtn: 'Começar',
    scaleTitle: 'Como você se percebe agora?',
    scalePreSubtitle: 'Selecione seu nível de tensão antes de respirar (opcional).',
    scalePostSubtitle: 'Selecione seu nível de tensão após o exercício (opcional).',
    selectedLevel: 'Nível Selecionado',
    tapNumber: 'Toque em um número de 0 a 10',
    anchor0: '0 • Sem tensão',
    anchor5: '5 • Moderada',
    anchor10: '10 • Tensão máxima',
    continueBreathing: 'Continuar para Respiração',
    finishAndSummary: 'Concluir e ver resumo',
    skipEval: 'Pular avaliação',
    inhale: 'Inspire',
    inhaleSub: 'Pelo nariz',
    hold: 'Suspenda',
    holdSub: 'Mantenha o ar',
    exhale: 'Expire',
    exhaleSub: 'Pela boca',
    holdPostSub: 'Sem tensões',
    pause: 'Pausar',
    resume: 'Retomar',
    finish: 'Concluir',
    remaining: 'Restante',
    rhythm: 'Ritmo',
    sessionDone: 'Sessão Concluída',
    sessionDoneSub: 'Prática de respiração finalizada',
    before: 'Antes',
    after: 'Depois',
    variationRecorded: 'Variação registrada:',
    newSession: 'Nova sessão',
    home: 'Início',
    myHistory: 'Meu Histórico',
    globalPanel: 'Painel Global',
    sessionRecord: 'Registro da sessão:',
    savedLocally: 'Salvo no aparelho',
    savedCloud: 'Gravado com sucesso',
    menuTitle: 'Menu Geral',
    menuSub: 'Navegação do AncorAR',
    aboutProject: 'Sobre o Projeto',
    lightTheme: 'Tema Claro',
    darkTheme: 'Tema Escuro',
    language: 'Idioma',
  },
  en: {
    subtitle: 'Pause, breathe, and reconnect',
    homeTitle: 'Guided breathing',
    homeDesc: 'A simple space to slow down your pace and breathe consciously.',
    startBtn: 'Start',
    scaleTitle: 'How do you feel right now?',
    scalePreSubtitle: 'Select your tension level before breathing (optional).',
    scalePostSubtitle: 'Select your tension level after the exercise (optional).',
    selectedLevel: 'Selected Level',
    tapNumber: 'Tap a number from 0 to 10',
    anchor0: '0 • No tension',
    anchor5: '5 • Moderate',
    anchor10: '10 • Max tension',
    continueBreathing: 'Continue to Breathing',
    finishAndSummary: 'Finish & view summary',
    skipEval: 'Skip assessment',
    inhale: 'Inhale',
    inhaleSub: 'Through the nose',
    hold: 'Hold',
    holdSub: 'Hold gently',
    exhale: 'Exhale',
    exhaleSub: 'Through the mouth',
    holdPostSub: 'Relaxed',
    pause: 'Pause',
    resume: 'Resume',
    finish: 'Finish',
    remaining: 'Remaining',
    rhythm: 'Rhythm',
    sessionDone: 'Session Complete',
    sessionDoneSub: 'Breathing practice finished',
    before: 'Before',
    after: 'After',
    variationRecorded: 'Recorded change:',
    newSession: 'New session',
    home: 'Home',
    myHistory: 'My History',
    globalPanel: 'Global Panel',
    sessionRecord: 'Session record:',
    savedLocally: 'Saved on device',
    savedCloud: 'Saved successfully',
    menuTitle: 'Menu',
    menuSub: 'AncorAR Navigation',
    aboutProject: 'About Project',
    lightTheme: 'Light Theme',
    darkTheme: 'Dark Theme',
    language: 'Language',
  },
  es: {
    subtitle: 'Pausa, respiración y reconexión',
    homeTitle: 'Respiración guiada',
    homeDesc: 'Un espacio sencillo para desacelerar el ritmo y respirar conscientemente.',
    startBtn: 'Comenzar',
    scaleTitle: '¿Cómo te percibes ahora?',
    scalePreSubtitle: 'Selecciona tu nivel de tensión antes de respirar (opcional).',
    scalePostSubtitle: 'Selecciona tu nivel de tensión después del ejercicio (opcional).',
    selectedLevel: 'Nivel Seleccionado',
    tapNumber: 'Toca un número del 0 al 10',
    anchor0: '0 • Sin tensión',
    anchor5: '5 • Moderada',
    anchor10: '10 • Tensión máxima',
    continueBreathing: 'Continuar a Respiración',
    finishAndSummary: 'Finalizar y ver resumen',
    skipEval: 'Omitir evaluación',
    inhale: 'Inhala',
    inhaleSub: 'Por la nariz',
    hold: 'Sostén',
    holdSub: 'Mantén el aire',
    exhale: 'Exhala',
    exhaleSub: 'Por la boca',
    holdPostSub: 'Sin tensiones',
    pause: 'Pausar',
    resume: 'Reanudar',
    finish: 'Finalizar',
    remaining: 'Restante',
    rhythm: 'Ritmo',
    sessionDone: 'Sesión Completada',
    sessionDoneSub: 'Práctica de respiración finalizada',
    before: 'Antes',
    after: 'Después',
    variationRecorded: 'Variación registrada:',
    newSession: 'Nueva sesión',
    home: 'Inicio',
    myHistory: 'Mi Historial',
    globalPanel: 'Panel Global',
    sessionRecord: 'Registro de sesión:',
    savedLocally: 'Guardado en el dispositivo',
    savedCloud: 'Guardado con éxito',
    menuTitle: 'Menú General',
    menuSub: 'Navegación de AncorAR',
    aboutProject: 'Sobre el Proyecto',
    lightTheme: 'Tema Claro',
    darkTheme: 'Tema Oscuro',
    language: 'Idioma',
  },
  zh: {
    subtitle: '暂停、呼吸与重新连接',
    homeTitle: '引导式呼吸',
    homeDesc: '一个简单的空间，让您放慢节奏，有意识地呼吸。',
    startBtn: '开始',
    scaleTitle: '您现在感觉如何？',
    scalePreSubtitle: '呼吸前选择您的紧张程度（可选）。',
    scalePostSubtitle: '练习后选择您的紧张程度（可选）。',
    selectedLevel: '已选等级',
    tapNumber: '点击 0 到 10 之间的数字',
    anchor0: '0 • 无紧张',
    anchor5: '5 • 中等',
    anchor10: '10 • 极度紧张',
    continueBreathing: '继续呼吸练习',
    finishAndSummary: '完成并查看摘要',
    skipEval: '跳过评估',
    inhale: '吸气',
    inhaleSub: '用鼻子吸气',
    hold: '屏息',
    holdSub: '轻轻保持',
    exhale: '呼气',
    exhaleSub: '用嘴呼气',
    holdPostSub: '保持放松',
    pause: '暂停',
    resume: '继续',
    finish: '完成',
    remaining: '剩余',
    rhythm: '节奏',
    sessionDone: '练习完成',
    sessionDoneSub: '呼吸练习已结束',
    before: '练习前',
    after: '练习后',
    variationRecorded: '记录的变化：',
    newSession: '新练习',
    home: '首页',
    myHistory: '我的记录',
    globalPanel: '全球面板',
    sessionRecord: '会话记录：',
    savedLocally: '已保存在本地',
    savedCloud: '已成功保存',
    menuTitle: '菜单',
    menuSub: 'AncorAR 导航',
    aboutProject: '关于项目',
    lightTheme: '浅色主题',
    darkTheme: '深色主题',
    language: '语言',
  },
  hi: {
    subtitle: 'ठहराव, श्वास और जुड़ाव',
    homeTitle: 'निर्देशित श्वास',
    homeDesc: 'अपनी गति धीमी करने और सचेत रूप से सांस लेने के लिए एक सरल स्थान।',
    startBtn: 'शुरू करें',
    scaleTitle: 'अभी आप कैसा महसूस कर रहे हैं?',
    scalePreSubtitle: 'सांस लेने से पहले अपना तनाव स्तर चुनें (वैकल्पिक)।',
    scalePostSubtitle: 'अभ्यास के बाद अपना तनाव स्तर चुनें (वैकल्पिक)।',
    selectedLevel: 'चयनित स्तर',
    tapNumber: '0 से 10 के बीच एक संख्या चुनें',
    anchor0: '0 • कोई तनाव नहीं',
    anchor5: '5 • मध्यम',
    anchor10: '10 • अधिकतम तनाव',
    continueBreathing: 'श्वास अभ्यास पर जाएं',
    finishAndSummary: 'समाप्त करें और सारांश देखें',
    skipEval: 'मूल्यांकन छोड़ें',
    inhale: 'सांस लें',
    inhaleSub: 'नाक से',
    hold: 'रोकें',
    holdSub: 'हवा को रोकें',
    exhale: 'सांस छोड़ें',
    exhaleSub: 'मुंह से',
    holdPostSub: 'तनाव मुक्त',
    pause: 'रोकें',
    resume: 'जारी रखें',
    finish: 'समाप्त',
    remaining: 'शेष',
    rhythm: 'लय',
    sessionDone: 'सत्र पूर्ण हुआ',
    sessionDoneSub: 'श्वास अभ्यास समाप्त',
    before: 'पहले',
    after: 'बाद में',
    variationRecorded: 'दर्ज बदलाव:',
    newSession: 'नया सत्र',
    home: 'होम',
    myHistory: 'मेरा इतिहास',
    globalPanel: 'ग्लोबल पैनल',
    sessionRecord: 'सत्र रिकॉर्ड:',
    savedLocally: 'डिवाइस में सहेजा गया',
    savedCloud: 'सफलतापूर्वक सहेजा गया',
    menuTitle: 'मेनू',
    menuSub: 'AncorAR नेविगेशन',
    aboutProject: 'परियोजना के बारे में',
    lightTheme: 'लाइट थीम',
    darkTheme: 'डार्क थीम',
    language: 'भाषा',
  },
  fr: {
    subtitle: 'Pause, respiration et reconnexion',
    homeTitle: 'Respiration guidée',
    homeDesc: 'Un espace simple pour ralentir votre rythme et respirer consciemment.',
    startBtn: 'Commencer',
    scaleTitle: 'Comment vous sentez-vous maintenant ?',
    scalePreSubtitle: 'Sélectionnez votre niveau de tension avant de respirer (optionnel).',
    scalePostSubtitle: 'Sélectionnez votre niveau de tension après l’exercice (optionnel).',
    selectedLevel: 'Niveau Sélectionné',
    tapNumber: 'Touchez un chiffre de 0 à 10',
    anchor0: '0 • Aucune tension',
    anchor5: '5 • Modérée',
    anchor10: '10 • Tension maximale',
    continueBreathing: 'Continuer vers la respiration',
    finishAndSummary: 'Terminer et voir le résumé',
    skipEval: 'Passer l’évaluation',
    inhale: 'Inspirez',
    inhaleSub: 'Par le nez',
    hold: 'Retenez',
    holdSub: 'Maintenez l’air',
    exhale: 'Expirez',
    exhaleSub: 'Par la bouche',
    holdPostSub: 'Sans tension',
    pause: 'Pause',
    resume: 'Reprendre',
    finish: 'Terminer',
    remaining: 'Restant',
    rhythm: 'Rythme',
    sessionDone: 'Séance Terminée',
    sessionDoneSub: 'Pratique respiratoire achevée',
    before: 'Avant',
    after: 'Après',
    variationRecorded: 'Variation enregistrée :',
    newSession: 'Nouvelle séance',
    home: 'Accueil',
    myHistory: 'Mon Historique',
    globalPanel: 'Panneau Global',
    sessionRecord: 'Enregistrement :',
    savedLocally: 'Enregistré sur l’appareil',
    savedCloud: 'Enregistré avec succès',
    menuTitle: 'Menu',
    menuSub: 'Navigation AncorAR',
    aboutProject: 'À propos du projet',
    lightTheme: 'Thème Clair',
    darkTheme: 'Thème Sombre',
    language: 'Langue',
  },
  ar: {
    subtitle: 'توقف، تنفس، وأعد الاتصال',
    homeTitle: 'تنفس موجه',
    homeDesc: 'مساحة بسيطة لإبطاء إيقاعك والتنفس بوعي.',
    startBtn: 'ابدأ',
    scaleTitle: 'كيف تشعر الآن؟',
    scalePreSubtitle: 'اختر مستوى التوتر لديك قبل التنفس (اختياري).',
    scalePostSubtitle: 'اختر مستوى التوتر لديك بعد التمرين (اختياري).',
    selectedLevel: 'المستوى المختار',
    tapNumber: 'اضغط على رقم من 0 إلى 10',
    anchor0: '0 • لا يوجد توتر',
    anchor5: '5 • متوسط',
    anchor10: '10 • توتر شديد',
    continueBreathing: 'الانتقال إلى التنفس',
    finishAndSummary: 'إنهاء وعرض الملخص',
    skipEval: 'تخطي التقييم',
    inhale: 'شهيق',
    inhaleSub: 'من الأنف',
    hold: 'احبس',
    holdSub: 'أبقِ الهواء',
    exhale: 'زفير',
    exhaleSub: 'من الفم',
    holdPostSub: 'دون توتر',
    pause: 'إيقاف مؤقت',
    resume: 'استئناف',
    finish: 'إنهاء',
    remaining: 'المتبقي',
    rhythm: 'الإيقاع',
    sessionDone: 'اكتملت الجلسة',
    sessionDoneSub: 'انتهى تمرين التنفس',
    before: 'قبل',
    after: 'بعد',
    variationRecorded: 'التغيير المسجل:',
    newSession: 'جلسة جديدة',
    home: 'الرئيسية',
    myHistory: 'سجلي',
    globalPanel: 'اللوحة العالمية',
    sessionRecord: 'سجل الجلسة:',
    savedLocally: 'محفوظ على الجهاز',
    savedCloud: 'تم الحفظ بنجاح',
    menuTitle: 'القائمة',
    menuSub: 'تصفح AncorAR',
    aboutProject: 'عن المشروع',
    lightTheme: 'المظهر الفاتح',
    darkTheme: 'المظهر الداكن',
    language: 'اللغة',
  },
  ru: {
    subtitle: 'Пауза, дыхание и восстановление',
    homeTitle: 'Управляемое дыхание',
    homeDesc: 'Простое пространство, чтобы замедлить темп и дышать осознанно.',
    startBtn: 'Начать',
    scaleTitle: 'Как вы себя чувствуете сейчас?',
    scalePreSubtitle: 'Выберите уровень напряжения перед практикой (необязательно).',
    scalePostSubtitle: 'Выберите уровень напряжения после практики (необязательно).',
    selectedLevel: 'Выбранный уровень',
    tapNumber: 'Нажмите на число от 0 до 10',
    anchor0: '0 • Без напряжения',
    anchor5: '5 • Умеренно',
    anchor10: '10 • Максимум',
    continueBreathing: 'Перейти к дыханию',
    finishAndSummary: 'Завершить и посмотреть итоги',
    skipEval: 'Пропустить оценку',
    inhale: 'Вдох',
    inhaleSub: 'Через нос',
    hold: 'Задержка',
    holdSub: 'Удерживайте воздух',
    exhale: 'Выдох',
    exhaleSub: 'Через рот',
    holdPostSub: 'Расслабленно',
    pause: 'Пауза',
    resume: 'Продолжить',
    finish: 'Завершить',
    remaining: 'Осталось',
    rhythm: 'Ритм',
    sessionDone: 'Сессия завершена',
    sessionDoneSub: 'Дыхательная практика окончена',
    before: 'До',
    after: 'После',
    variationRecorded: 'Зафиксированное изменение:',
    newSession: 'Новая сессия',
    home: 'Главная',
    myHistory: 'Моя история',
    globalPanel: 'Глобальная панель',
    sessionRecord: 'Запись сессии:',
    savedLocally: 'Сохранено на устройстве',
    savedCloud: 'Успешно сохранено',
    menuTitle: 'Меню',
    menuSub: 'Навигация AncorAR',
    aboutProject: 'О проекте',
    lightTheme: 'Светлая тема',
    darkTheme: 'Тёмная тема',
    language: 'Язык',
  },
};

const LANG_STORAGE_KEY = 'ancorar_lang';

function detectInitialLang(): SupportedLang {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY) as SupportedLang | null;
    if (saved && translations[saved]) return saved;

    const nav = (navigator.language || 'pt-BR').toLowerCase();
    if (nav.startsWith('pt')) return 'pt-BR';
    if (nav.startsWith('es')) return 'es';
    if (nav.startsWith('zh')) return 'zh';
    if (nav.startsWith('hi')) return 'hi';
    if (nav.startsWith('fr')) return 'fr';
    if (nav.startsWith('ar')) return 'ar';
    if (nav.startsWith('ru')) return 'ru';
    if (nav.startsWith('en')) return 'en';
  } catch {
    // Fallback
  }
  return 'pt-BR';
}

interface I18nContextValue {
  lang: SupportedLang;
  setLang: (lang: SupportedLang) => void;
  t: TranslationDict;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'pt-BR',
  setLang: () => {},
  t: translations['pt-BR'],
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<SupportedLang>(detectInitialLang);

  const setLang = (newLang: SupportedLang) => {
    setLangState(newLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, newLang);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  return (
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => useContext(I18nContext);
