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

export const DATE_LOCALES: Record<SupportedLang, string> = {
  'pt-BR': 'pt-BR',
  en: 'en-US',
  es: 'es-ES',
  zh: 'zh-CN',
  hi: 'hi-IN',
  fr: 'fr-FR',
  ar: 'ar-SA',
  ru: 'ru-RU',
};

export interface TranslationDict {
  // Brand & Header
  subtitle: string;
  backToHome: string;
  openMenu: string;
  stepOf: (cur: number, total: number) => string;

  // Footer
  institutionTag: string;
  aboutProject: string;

  // Home / Onboarding
  homeTitle: string;
  homeDesc: string;
  startBtn: string;
  adjustSessionTooltip: string;

  // Tension Scale (0..10)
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
  scaleLabels: string[];
  notEvaluated: string;

  // Breathing Engine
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
  decreaseDuration: string;
  increaseDuration: string;
  sessionDurationTooltip: string;
  adjustRhythm: string;
  toggleSound: string;
  adjustLiveRhythm: string;
  allMinus1s: string;
  allPlus1s: string;
  hideAdjustments: string;
  inhaleShort: string;
  holdShort: string;
  exhaleShort: string;
  postHoldShort: string;

  // Settings Modal
  customizeSession: string;
  totalDurationLabel: string;
  minutesLabel: string;
  secondsLabel: string;
  quickShortcuts: string;
  defaultTag: string;
  stagesRhythmSeconds: string;
  inhaleFull: string;
  holdFullTitle: string;
  holdFullSub: string;
  exhaleFull: string;
  postHoldTitle: string;
  optionalTag: string;
  disabledPattern: string;
  cycleDuration: string;
  secondsUnit: string;
  expectedCycles: string;
  cyclesUnit: string;
  saveSettings: string;
  restoreDefault: string;
  minShort: string;
  secShort: string;
  minLongSingular: string;
  minLongPlural: string;
  andWord: string;

  // Summary Screen
  sessionDone: string;
  ofPracticeDone: string;
  plannedShort: string;
  tensionSelfEvalHeader: string;
  before: string;
  after: string;
  variationRecorded: string;
  recordedStartEnd: (pre: number, post: number) => string;
  initialLabel: string;
  finalLabel: string;
  notInformed: string;
  onlyPreNote: string;
  onlyPostNote: string;
  neitherNote: string;
  sessionRecord: string;
  savedLocally: string;
  savedCloud: string;
  newSession: string;
  home: string;
  myHistory: string;
  globalPanel: string;

  // Navigation Menu
  menuTitle: string;
  closeMenu: string;
  breathingExercise: string;
  lightTheme: string;
  darkTheme: string;
  language: string;
  emotionalSupport: string;
  versionLabel: string;

  // About Modal
  aboutTitle: string;
  academicContext: string;
  academicBody1: string;
  academicBody2: string;
  academicBody3: string;
  pillarsTitle: string;
  pillar1Title: string;
  pillar1Desc: string;
  pillar2Title: string;
  pillar2Desc: string;
  pillar3Title: string;
  pillar3Desc: string;
  privacyTitle: string;
  privacyDesc: string;
  cloudActive: string;
  offlineMode: string;
  cloudDesc: string;
  offlineDesc: string;
  needImmediateSupport: string;
  helplineActionText: (org: string) => string;
  ethicalDisclaimer: string;

  // Admin / Global Panel
  dbConnected: string;
  offlineSavedLocally: string;
  refresh: string;
  totalSessions: string;
  uniqueUsers: string;
  avgPreVsPost: string;
  scale0to10Hint: string;
  pctWithReduction: string;
  withBothCount: (n: number) => string;
  geoSectionTitle: string;
  currentGeoLabel: string;
  geoUnknown: string;
  recordsHistory: (n: number) => string;
  exportCSV: string;
  noSessionsYet: string;
  dateNotRecorded: string;
  preShort: string;
  postShort: string;
  noVariation: string;
  csvHeaders: string[];

  // Personal Drawer
  personalHistoryTitle: string;
  privateTag: string;
  yourSessions: string;
  totalTime: string;
  avgVariation: string;
  favoriteRhythm: string;
  startNewSession: string;
  exportHistoryCSV: string;
  yourPracticesCount: (n: number) => string;
  confirmClearQuestion: string;
  clearHistory: string;
  doFirstSession: string;
  durationWord: string;
  completedPct: (pct: number) => string;
  recentWord: string;
}

const translations: Record<SupportedLang, TranslationDict> = {
  'pt-BR': {
    subtitle: 'Pausa, respiração e reconexão',
    backToHome: 'Voltar para o início',
    openMenu: 'Menu',
    stepOf: (c, tot) => `Etapa ${c} de ${tot}`,

    institutionTag: 'Psicologia • UNI-RN',
    aboutProject: 'Sobre o projeto',

    homeTitle: 'Respiração guiada',
    homeDesc: 'Um espaço simples para desacelerar o ritmo e respirar conscientemente.',
    startBtn: 'Começar',
    adjustSessionTooltip: 'Ajustar tempo ou proporção da respiração',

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
    scaleLabels: [
      'Sem tensão (Muito calmo)',
      'Tensão mínima',
      'Muito leve',
      'Leve',
      'Leve a moderada',
      'Tensão moderada',
      'Moderada a intensa',
      'Intensa',
      'Muito intensa',
      'Severa',
      'Tensão máxima',
    ],
    notEvaluated: 'Não avaliado',

    inhale: 'Inspire',
    inhaleSub: 'Pelo nariz',
    hold: 'Suspenda',
    holdSub: 'Com suavidade',
    exhale: 'Expire',
    exhaleSub: 'Pela boca',
    holdPostSub: 'Sem tensões',
    pause: 'Pausar',
    resume: 'Retomar',
    finish: 'Concluir',
    remaining: 'restantes',
    rhythm: 'Ritmo',
    decreaseDuration: 'Diminuir 30 segundos',
    increaseDuration: 'Aumentar 30 segundos',
    sessionDurationTooltip: 'Duração da sessão',
    adjustRhythm: 'Ajustar ritmo',
    toggleSound: 'Alternar som',
    adjustLiveRhythm: 'Ajustar ritmo ao vivo:',
    allMinus1s: '-1s em tudo',
    allPlus1s: '+1s em tudo',
    hideAdjustments: 'Ocultar',
    inhaleShort: 'Inspire',
    holdShort: 'Suspenda',
    exhaleShort: 'Expire',
    postHoldShort: 'Pausa',

    customizeSession: 'Personalizar Sessão',
    totalDurationLabel: 'Duração total da sessão:',
    minutesLabel: 'Minutos',
    secondsLabel: 'Segundos',
    quickShortcuts: 'Atalhos rápidos:',
    defaultTag: 'Padrão',
    stagesRhythmSeconds: 'Ritmo das etapas (segundos):',
    inhaleFull: 'Inspiração',
    holdFullTitle: 'Pausa suave (Pulmões cheios)',
    holdFullSub: 'Manter com suavidade',
    exhaleFull: 'Expiração',
    postHoldTitle: 'Pausa pós-exalação',
    optionalTag: 'Opcional',
    disabledPattern: 'Desativada (padrão 3:2:6)',
    cycleDuration: 'Duração de 1 ciclo:',
    secondsUnit: 'segundos',
    expectedCycles: 'Ciclos previstos:',
    cyclesUnit: 'ciclos',
    saveSettings: 'Salvar configurações',
    restoreDefault: 'Restaurar padrão científico (3:2:6 • 2 min)',
    minShort: 'min',
    secShort: 'seg',
    minLongSingular: 'minuto',
    minLongPlural: 'minutos',
    andWord: 'e',

    sessionDone: 'Sessão Concluída',
    ofPracticeDone: 'de prática realizada',
    plannedShort: 'previstos',
    tensionSelfEvalHeader: 'Autoavaliação de Tensão (Escala 0 a 10)',
    before: 'Antes',
    after: 'Depois',
    variationRecorded: 'Variação registrada:',
    recordedStartEnd: (pre, post) => `Você registrou ${pre} no início e ${post} ao final.`,
    initialLabel: 'Inicial',
    finalLabel: 'Final',
    notInformed: 'Não informado',
    onlyPreNote: 'Apenas a resposta inicial foi registrada. Variação não calculada.',
    onlyPostNote: 'Apenas a resposta final foi registrada. Variação não calculada.',
    neitherNote: 'As avaliações foram puladas nesta sessão. Nenhuma variação foi calculada.',
    sessionRecord: 'Registro da sessão:',
    savedLocally: 'Salvo no aparelho',
    savedCloud: 'Gravado com sucesso',
    newSession: 'Nova sessão',
    home: 'Início',
    myHistory: 'Meu Histórico',
    globalPanel: 'Painel Global',

    menuTitle: 'Menu',
    closeMenu: 'Fechar menu',
    breathingExercise: 'Exercício de Respiração',
    lightTheme: 'Tema Claro',
    darkTheme: 'Tema Escuro',
    language: 'Idioma',
    emotionalSupport: 'Apoio Emocional',
    versionLabel: 'AncorAR • v1.2',

    aboutTitle: 'Sobre o AncorAR',
    academicContext: 'Contexto Acadêmico e Institucional',
    academicBody1: 'Projeto de Extensão I — Teorias Comportamentalistas',
    academicBody2: 'Curso de Psicologia • Centro Universitário do RN (UNI-RN)',
    academicBody3: 'Docente Responsável: Profa. Ms. Marianna Lucena',
    pillarsTitle: 'Pilares Teórico-Metodológicos',
    pillar1Title: '1. Modelo Cognitivo-Comportamental (Beck)',
    pillar1Desc: 'Psicoeducação sobre pensamentos automáticos em momentos de sobrecarga e sua repercussão fisiológica no corpo.',
    pillar2Title: '2. Estimulação Vagal e Respiração Pautada (3:2:6)',
    pillar2Desc: 'Inspiração consciente (3s), pausa suave (2s) e expiração prolongada (6s) favorecendo a regulação parassimpática.',
    pillar3Title: '3. Acolhimento Compassivo',
    pillar3Desc: 'Despatologização da ansiedade: o corpo atua como um sistema protetor que precisa de sinais de segurança.',
    privacyTitle: 'Privacidade & LGPD',
    privacyDesc: 'Dados 100% anônimos. Nenhum nome, e-mail, telefone ou matrícula é coletado.',
    cloudActive: 'Conexão Cloud Ativa',
    offlineMode: 'Modo Offline Resiliente',
    cloudDesc: 'Sincronização em nuvem segura com a base da pesquisa.',
    offlineDesc: 'Sessões salvas no aparelho; serão enviadas ao reconectar.',
    needImmediateSupport: 'Precisa de apoio emocional imediato?',
    helplineActionText: (org) => `Canal gratuito de apoio emocional (${org}).`,
    ethicalDisclaimer: 'Ferramenta estritamente acadêmica, preventiva e psicoeducativa. Não substitui psicoterapia clínica ou atendimento emergencial.',

    dbConnected: 'Banco de dados conectado',
    offlineSavedLocally: 'Modo Offline (dados salvos localmente)',
    refresh: 'Atualizar',
    totalSessions: 'Total Sessões',
    uniqueUsers: 'Usuários Únicos',
    avgPreVsPost: 'Pré vs Pós Médio',
    scale0to10Hint: 'escala 0 a 10',
    pctWithReduction: '% com Redução',
    withBothCount: (n) => `${n} c/ ambos`,
    geoSectionTitle: 'Distribuição Geográfica (Geo)',
    currentGeoLabel: 'Seu Geo atual:',
    geoUnknown: 'Não detectado',
    recordsHistory: (n) => `Histórico de Registros (${n})`,
    exportCSV: 'Exportar CSV',
    noSessionsYet: 'Nenhuma sessão realizada ainda neste dispositivo ou banco.',
    dateNotRecorded: 'Data não registrada',
    preShort: 'Pré',
    postShort: 'Pós',
    noVariation: '(sem variação)',
    csvHeaders: ['ID_Anonimo', 'Pais', 'Data_Hora', 'Pre_Tensao_0a10', 'Post_Tensao_0a10', 'Variacao', 'Duracao_Segundos', 'Tempo_Previsto_Segundos', 'Ritmo'],

    personalHistoryTitle: 'Meu Histórico',
    privateTag: 'Privado',
    yourSessions: 'Suas Sessões',
    totalTime: 'Tempo Total',
    avgVariation: 'Variação Média',
    favoriteRhythm: 'Ritmo Favorito',
    startNewSession: 'Iniciar Nova Sessão',
    exportHistoryCSV: 'Exportar Histórico (CSV)',
    yourPracticesCount: (n) => `Suas Práticas Realizadas (${n})`,
    confirmClearQuestion: 'Confirmar exclusão?',
    clearHistory: 'Limpar histórico',
    doFirstSession: 'Fazer primeira sessão',
    durationWord: 'Duração',
    completedPct: (pct) => `${pct}% concluído`,
    recentWord: 'Recente',
  },
  en: {
    subtitle: 'Pause, breathe, and reconnect',
    backToHome: 'Back to home',
    openMenu: 'Menu',
    stepOf: (c, tot) => `Step ${c} of ${tot}`,

    institutionTag: 'Psychology • UNI-RN',
    aboutProject: 'About',

    homeTitle: 'Guided breathing',
    homeDesc: 'A simple space to slow down your pace and breathe consciously.',
    startBtn: 'Start',
    adjustSessionTooltip: 'Adjust session duration or breathing rhythm',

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
    scaleLabels: [
      'No tension (Very calm)',
      'Minimal tension',
      'Very mild',
      'Mild',
      'Mild to moderate',
      'Moderate tension',
      'Moderate to intense',
      'Intense',
      'Very intense',
      'Severe',
      'Maximum tension',
    ],
    notEvaluated: 'Not rated',

    inhale: 'Inhale',
    inhaleSub: 'Through the nose',
    hold: 'Suspend',
    holdSub: 'Gently, relaxed',
    exhale: 'Exhale',
    exhaleSub: 'Through the mouth',
    holdPostSub: 'No tension',
    pause: 'Pause',
    resume: 'Resume',
    finish: 'Finish',
    remaining: 'left',
    rhythm: 'Rhythm',
    decreaseDuration: 'Decrease 30 seconds',
    increaseDuration: 'Increase 30 seconds',
    sessionDurationTooltip: 'Session duration',
    adjustRhythm: 'Adjust rhythm',
    toggleSound: 'Toggle sound',
    adjustLiveRhythm: 'Adjust live rhythm:',
    allMinus1s: '-1s all',
    allPlus1s: '+1s all',
    hideAdjustments: 'Hide',
    inhaleShort: 'Inhale',
    holdShort: 'Suspend',
    exhaleShort: 'Exhale',
    postHoldShort: 'Pause',

    customizeSession: 'Customize Session',
    totalDurationLabel: 'Total session duration:',
    minutesLabel: 'Minutes',
    secondsLabel: 'Seconds',
    quickShortcuts: 'Quick presets:',
    defaultTag: 'Default',
    stagesRhythmSeconds: 'Phase rhythm (seconds):',
    inhaleFull: 'Inhale',
    holdFullTitle: 'Suspend (Lungs full)',
    holdFullSub: 'Gently, without tension',
    exhaleFull: 'Exhale',
    postHoldTitle: 'Post-exhale pause',
    optionalTag: 'Optional',
    disabledPattern: 'Off (default 3:2:6)',
    cycleDuration: '1 cycle duration:',
    secondsUnit: 'seconds',
    expectedCycles: 'Planned cycles:',
    cyclesUnit: 'cycles',
    saveSettings: 'Save settings',
    restoreDefault: 'Restore scientific default (3:2:6 • 2 min)',
    minShort: 'min',
    secShort: 'sec',
    minLongSingular: 'minute',
    minLongPlural: 'minutes',
    andWord: 'and',

    sessionDone: 'Session Complete',
    ofPracticeDone: 'of practice completed',
    plannedShort: 'planned',
    tensionSelfEvalHeader: 'Tension Self-Assessment (0 to 10 Scale)',
    before: 'Before',
    after: 'After',
    variationRecorded: 'Recorded change:',
    recordedStartEnd: (pre, post) => `You recorded ${pre} at start and ${post} at the end.`,
    initialLabel: 'Initial',
    finalLabel: 'Final',
    notInformed: 'Not reported',
    onlyPreNote: 'Only the initial rating was recorded. Change not calculated.',
    onlyPostNote: 'Only the final rating was recorded. Change not calculated.',
    neitherNote: 'Assessments were skipped in this session. No change calculated.',
    sessionRecord: 'Session record:',
    savedLocally: 'Saved on device',
    savedCloud: 'Saved successfully',
    newSession: 'New session',
    home: 'Home',
    myHistory: 'My History',
    globalPanel: 'Global Panel',

    menuTitle: 'Menu',
    closeMenu: 'Close menu',
    breathingExercise: 'Breathing Exercise',
    lightTheme: 'Light Theme',
    darkTheme: 'Dark Theme',
    language: 'Language',
    emotionalSupport: 'Emotional Support',
    versionLabel: 'AncorAR • v1.2',

    aboutTitle: 'About AncorAR',
    academicContext: 'Academic & Institutional Context',
    academicBody1: 'Extension Project I — Behavioral Theories',
    academicBody2: 'Psychology Program • UNI-RN University Center (Brazil)',
    academicBody3: 'Faculty Advisor: Prof. Ms. Marianna Lucena',
    pillarsTitle: 'Theoretical & Methodological Pillars',
    pillar1Title: '1. Cognitive-Behavioral Model (Beck)',
    pillar1Desc: 'Psychoeducation on automatic thoughts during stressful moments and their immediate physiological response in the body.',
    pillar2Title: '2. Vagal Stimulation & Paced Breathing (3:2:6)',
    pillar2Desc: 'Conscious inhale (3s), gentle suspension (2s), and prolonged exhale (6s) supporting parasympathetic regulation.',
    pillar3Title: '3. Compassionate Care',
    pillar3Desc: 'Non-pathologizing view of anxiety: the body acts as a protective system seeking signals of safety.',
    privacyTitle: 'Privacy & Data Ethics',
    privacyDesc: '100% anonymous data. No names, emails, phones, or personal IDs are ever collected.',
    cloudActive: 'Cloud Sync Active',
    offlineMode: 'Resilient Offline Mode',
    cloudDesc: 'Secure cloud sync with the anonymous research database.',
    offlineDesc: 'Sessions saved on device; will sync when reconnected.',
    needImmediateSupport: 'Need immediate emotional support?',
    helplineActionText: (org) => `Free emotional support service (${org}).`,
    ethicalDisclaimer: 'Strictly academic, preventive, and psychoeducational tool. Not a substitute for clinical psychotherapy or emergency mental health care.',

    dbConnected: 'Database connected',
    offlineSavedLocally: 'Offline Mode (saved locally)',
    refresh: 'Refresh',
    totalSessions: 'Total Sessions',
    uniqueUsers: 'Unique Users',
    avgPreVsPost: 'Avg Pre vs Post',
    scale0to10Hint: '0 to 10 scale',
    pctWithReduction: '% Reduced',
    withBothCount: (n) => `${n} w/ both`,
    geoSectionTitle: 'Geographic Distribution (Geo)',
    currentGeoLabel: 'Your current Geo:',
    geoUnknown: 'Not detected',
    recordsHistory: (n) => `Records History (${n})`,
    exportCSV: 'Export CSV',
    noSessionsYet: 'No sessions recorded yet on this device or database.',
    dateNotRecorded: 'Date not recorded',
    preShort: 'Pre',
    postShort: 'Post',
    noVariation: '(no change)',
    csvHeaders: ['Anonymous_ID', 'Country', 'Date_Time', 'Pre_Tension_0to10', 'Post_Tension_0to10', 'Change', 'Duration_Seconds', 'Target_Duration_Seconds', 'Rhythm'],

    personalHistoryTitle: 'My History',
    privateTag: 'Private',
    yourSessions: 'Your Sessions',
    totalTime: 'Total Time',
    avgVariation: 'Avg Change',
    favoriteRhythm: 'Favorite Rhythm',
    startNewSession: 'Start New Session',
    exportHistoryCSV: 'Export History (CSV)',
    yourPracticesCount: (n) => `Your Completed Practices (${n})`,
    confirmClearQuestion: 'Confirm deletion?',
    clearHistory: 'Clear history',
    doFirstSession: 'Start first session',
    durationWord: 'Duration',
    completedPct: (pct) => `${pct}% completed`,
    recentWord: 'Recent',
  },
  es: {
    subtitle: 'Pausa, respiración y reconexión',
    backToHome: 'Volver al inicio',
    openMenu: 'Menú',
    stepOf: (c, tot) => `Paso ${c} de ${tot}`,

    institutionTag: 'Psicología • UNI-RN',
    aboutProject: 'Sobre el proyecto',

    homeTitle: 'Respiración guiada',
    homeDesc: 'Un espacio sencillo para desacelerar el ritmo y respirar conscientemente.',
    startBtn: 'Comenzar',
    adjustSessionTooltip: 'Ajustar tiempo o ritmo de respiración',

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
    scaleLabels: [
      'Sin tensión (Muy calmo)',
      'Tensión mínima',
      'Muy leve',
      'Leve',
      'Leve a moderada',
      'Tensión moderada',
      'Moderada a intensa',
      'Intensa',
      'Muy intensa',
      'Severa',
      'Tensión máxima',
    ],
    notEvaluated: 'No evaluado',

    inhale: 'Inhala',
    inhaleSub: 'Por la nariz',
    hold: 'Pausa',
    holdSub: 'Con suavidad',
    exhale: 'Exhala',
    exhaleSub: 'Por la boca',
    holdPostSub: 'Sin tensiones',
    pause: 'Pausar',
    resume: 'Reanudar',
    finish: 'Finalizar',
    remaining: 'restantes',
    rhythm: 'Ritmo',
    decreaseDuration: 'Disminuir 30 segundos',
    increaseDuration: 'Aumentar 30 segundos',
    sessionDurationTooltip: 'Duración de la sesión',
    adjustRhythm: 'Ajustar ritmo',
    toggleSound: 'Alternar sonido',
    adjustLiveRhythm: 'Ajustar ritmo en vivo:',
    allMinus1s: '-1s en todo',
    allPlus1s: '+1s en todo',
    hideAdjustments: 'Ocultar',
    inhaleShort: 'Inhala',
    holdShort: 'Pausa',
    exhaleShort: 'Exhala',
    postHoldShort: 'Calma',

    customizeSession: 'Personalizar Sesión',
    totalDurationLabel: 'Duración total de la sesión:',
    minutesLabel: 'Minutos',
    secondsLabel: 'Segundos',
    quickShortcuts: 'Atajos rápidos:',
    defaultTag: 'Predeterminado',
    stagesRhythmSeconds: 'Ritmo de las etapas (segundos):',
    inhaleFull: 'Inhalación',
    holdFullTitle: 'Pausa suave (Pulmones llenos)',
    holdFullSub: 'Mantener con suavidad',
    exhaleFull: 'Exhalación',
    postHoldTitle: 'Pausa post-exhalación',
    optionalTag: 'Opcional',
    disabledPattern: 'Desactivada (predeterminado 3:2:6)',
    cycleDuration: 'Duración de 1 ciclo:',
    secondsUnit: 'segundos',
    expectedCycles: 'Ciclos previstos:',
    cyclesUnit: 'ciclos',
    saveSettings: 'Guardar configuración',
    restoreDefault: 'Restaurar estándar científico (3:2:6 • 2 min)',
    minShort: 'min',
    secShort: 'seg',
    minLongSingular: 'minuto',
    minLongPlural: 'minutos',
    andWord: 'y',

    sessionDone: 'Sesión Completada',
    ofPracticeDone: 'de práctica realizada',
    plannedShort: 'previstos',
    tensionSelfEvalHeader: 'Autoevaluación de Tensión (Escala 0 a 10)',
    before: 'Antes',
    after: 'Después',
    variationRecorded: 'Variación registrada:',
    recordedStartEnd: (pre, post) => `Registraste ${pre} al inicio y ${post} al final.`,
    initialLabel: 'Inicial',
    finalLabel: 'Final',
    notInformed: 'No informado',
    onlyPreNote: 'Solo se registró la respuesta inicial. Variación no calculada.',
    onlyPostNote: 'Solo se registró la respuesta final. Variación no calculada.',
    neitherNote: 'Se omitieron las evaluaciones en esta sesión. Sin variación calculada.',
    sessionRecord: 'Registro de sesión:',
    savedLocally: 'Guardado en el dispositivo',
    savedCloud: 'Guardado con éxito',
    newSession: 'Nueva sesión',
    home: 'Inicio',
    myHistory: 'Mi Historial',
    globalPanel: 'Panel Global',

    menuTitle: 'Menú',
    closeMenu: 'Cerrar menú',
    breathingExercise: 'Ejercicio de Respiración',
    lightTheme: 'Tema Claro',
    darkTheme: 'Tema Oscuro',
    language: 'Idioma',
    emotionalSupport: 'Apoyo Emocional',
    versionLabel: 'AncorAR • v1.2',

    aboutTitle: 'Sobre AncorAR',
    academicContext: 'Contexto Académico e Institucional',
    academicBody1: 'Proyecto de Extensión I — Teorías Conductistas',
    academicBody2: 'Carrera de Psicología • Centro Universitario de RN (UNI-RN)',
    academicBody3: 'Docente Responsable: Profa. Ms. Marianna Lucena',
    pillarsTitle: 'Pilares Teórico-Metodológicos',
    pillar1Title: '1. Modelo Cognitivo-Conductual (Beck)',
    pillar1Desc: 'Psicoeducación sobre pensamientos automáticos en momentos de sobrecarga y su respuesta fisiológica en el cuerpo.',
    pillar2Title: '2. Estimulación Vagal y Respiración Pautada (3:2:6)',
    pillar2Desc: 'Inhalación consciente (3s), pausa suave (2s) y exhalación prolongada (6s) favoreciendo la regulación parasimpática.',
    pillar3Title: '3. Acogida Compasiva',
    pillar3Desc: 'Despatologización de la ansiedad: el cuerpo actúa como un sistema protector que necesita señales de seguridad.',
    privacyTitle: 'Privacidad & Ética',
    privacyDesc: 'Datos 100% anónimos. No se recopilan nombres, correos ni identificaciones.',
    cloudActive: 'Conexión Cloud Activa',
    offlineMode: 'Modo Offline Resiliente',
    cloudDesc: 'Sincronización segura en la nube con la base de investigación.',
    offlineDesc: 'Sesiones guardadas en el dispositivo; se enviarán al reconectar.',
    needImmediateSupport: '¿Necesitas apoyo emocional inmediato?',
    helplineActionText: (org) => `Servicio gratuito de apoyo emocional (${org}).`,
    ethicalDisclaimer: 'Herramienta estrictamente académica, preventiva y psicoeducativa. No sustituye la psicoterapia clínica ni la atención de emergencia.',

    dbConnected: 'Base de datos conectada',
    offlineSavedLocally: 'Modo Offline (guardado localmente)',
    refresh: 'Actualizar',
    totalSessions: 'Total Sesiones',
    uniqueUsers: 'Usuarios Únicos',
    avgPreVsPost: 'Pre vs Post Medio',
    scale0to10Hint: 'escala 0 a 10',
    pctWithReduction: '% con Reducción',
    withBothCount: (n) => `${n} c/ ambos`,
    geoSectionTitle: 'Distribución Geográfica (Geo)',
    currentGeoLabel: 'Tu Geo actual:',
    geoUnknown: 'No detectado',
    recordsHistory: (n) => `Historial de Registros (${n})`,
    exportCSV: 'Exportar CSV',
    noSessionsYet: 'Aún no hay sesiones en este dispositivo o base de datos.',
    dateNotRecorded: 'Fecha no registrada',
    preShort: 'Pre',
    postShort: 'Post',
    noVariation: '(sin variación)',
    csvHeaders: ['ID_Anonimo', 'Pais', 'Fecha_Hora', 'Pre_Tension_0a10', 'Post_Tension_0a10', 'Variacion', 'Duracion_Segundos', 'Tiempo_Previsto_Segundos', 'Ritmo'],

    personalHistoryTitle: 'Mi Historial',
    privateTag: 'Privado',
    yourSessions: 'Tus Sesiones',
    totalTime: 'Tiempo Total',
    avgVariation: 'Variación Media',
    favoriteRhythm: 'Ritmo Favorito',
    startNewSession: 'Iniciar Nueva Sesión',
    exportHistoryCSV: 'Exportar Historial (CSV)',
    yourPracticesCount: (n) => `Tus Prácticas Realizadas (${n})`,
    confirmClearQuestion: '¿Confirmar eliminación?',
    clearHistory: 'Limpiar historial',
    doFirstSession: 'Hacer primera sesión',
    durationWord: 'Duración',
    completedPct: (pct) => `${pct}% completado`,
    recentWord: 'Reciente',
  },
  zh: {
    subtitle: '暂停、呼吸与重新连接',
    backToHome: '返回首页',
    openMenu: '菜单',
    stepOf: (c, tot) => `第 ${c} / ${tot} 步`,

    institutionTag: '心理学 • UNI-RN',
    aboutProject: '关于项目',

    homeTitle: '引导式呼吸',
    homeDesc: '一个简单的空间，让您放慢节奏，有意识地呼吸。',
    startBtn: '开始',
    adjustSessionTooltip: '调整练习时长或呼吸节奏',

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
    scaleLabels: [
      '无紧张（非常平静）',
      '极轻微紧张',
      '很轻',
      '轻微',
      '轻至中度',
      '中等紧张',
      '中至重度',
      '较强',
      '很强',
      '严重',
      '极度紧张',
    ],
    notEvaluated: '未评估',

    inhale: '吸气',
    inhaleSub: '用鼻子吸气',
    hold: '轻停',
    holdSub: '温和放松',
    exhale: '呼气',
    exhaleSub: '用嘴呼气',
    holdPostSub: '舒缓无紧张',
    pause: '暂停',
    resume: '继续',
    finish: '完成',
    remaining: '剩余',
    rhythm: '节奏',
    decreaseDuration: '减少 30 秒',
    increaseDuration: '增加 30 秒',
    sessionDurationTooltip: '练习时长',
    adjustRhythm: '调整节奏',
    toggleSound: '切换声音',
    adjustLiveRhythm: '实时调整节奏：',
    allMinus1s: '全部 -1秒',
    allPlus1s: '全部 +1秒',
    hideAdjustments: '隐藏',
    inhaleShort: '吸气',
    holdShort: '轻停',
    exhaleShort: '呼气',
    postHoldShort: '静息',

    customizeSession: '自定义练习',
    totalDurationLabel: '练习总时长：',
    minutesLabel: '分钟',
    secondsLabel: '秒',
    quickShortcuts: '快捷选项：',
    defaultTag: '默认',
    stagesRhythmSeconds: '各阶段节奏（秒）：',
    inhaleFull: '吸气',
    holdFullTitle: '温和停顿（吸气后）',
    holdFullSub: '柔和保持，不紧张',
    exhaleFull: '呼气',
    postHoldTitle: '呼气后停顿',
    optionalTag: '可选',
    disabledPattern: '关闭（默认 3:2:6）',
    cycleDuration: '单次循环时长：',
    secondsUnit: '秒',
    expectedCycles: '预计循环次数：',
    cyclesUnit: '次',
    saveSettings: '保存设置',
    restoreDefault: '恢复科学默认 (3:2:6 • 2 分钟)',
    minShort: '分',
    secShort: '秒',
    minLongSingular: '分钟',
    minLongPlural: '分钟',
    andWord: '',

    sessionDone: '练习完成',
    ofPracticeDone: '已完成练习',
    plannedShort: '计划',
    tensionSelfEvalHeader: '紧张度自我评估（0-10 级）',
    before: '练习前',
    after: '练习后',
    variationRecorded: '记录的变化：',
    recordedStartEnd: (pre, post) => `开始时记录为 ${pre}，结束时为 ${post}。`,
    initialLabel: '练习前',
    finalLabel: '练习后',
    notInformed: '未填写',
    onlyPreNote: '仅记录了练习前评估，未计算变化。',
    onlyPostNote: '仅记录了练习后评估，未计算变化。',
    neitherNote: '本次跳过了评估，未计算变化。',
    sessionRecord: '会话记录：',
    savedLocally: '已保存在本地',
    savedCloud: '已成功保存',
    newSession: '新练习',
    home: '首页',
    myHistory: '我的记录',
    globalPanel: '全球面板',

    menuTitle: '菜单',
    closeMenu: '关闭菜单',
    breathingExercise: '呼吸练习',
    lightTheme: '浅色主题',
    darkTheme: '深色主题',
    language: '语言',
    emotionalSupport: '心理援助热线',
    versionLabel: 'AncorAR • v1.2',

    aboutTitle: '关于 AncorAR',
    academicContext: '学术与机构背景',
    academicBody1: '推广项目 I — 行为理论',
    academicBody2: '心理学系 • UNI-RN 大学中心（巴西）',
    academicBody3: '指导教师：Profa. Ms. Marianna Lucena',
    pillarsTitle: '理论与方法论支柱',
    pillar1Title: '1. 认知行为模型 (Beck)',
    pillar1Desc: '关于压力时刻自动化思维及其在身体上引起的即时生理反应的心理教育。',
    pillar2Title: '2. 迷走神经调节与节律呼吸 (3:2:6)',
    pillar2Desc: '有意识吸气 (3秒)、柔和停顿 (2秒) 与延长呼气 (6秒)，促进副交感神经调节。',
    pillar3Title: '3. 同理关怀',
    pillar3Desc: '去病理化理解焦虑：身体是一个寻求安全信号的保护系统。',
    privacyTitle: '隐私与数据伦理',
    privacyDesc: '100% 匿名数据。绝不收集姓名、邮箱、电话或任何个人身份信息。',
    cloudActive: '云端同步已连接',
    offlineMode: '离线韧性模式',
    cloudDesc: '与匿名研究数据库进行安全云端同步。',
    offlineDesc: '会话保存在设备本地；联网后自动同步。',
    needImmediateSupport: '需要即时的心理情绪支持吗？',
    helplineActionText: (org) => `免费情绪支持热线 (${org})。`,
    ethicalDisclaimer: '严格的学术、预防性和心理教育工具。不能替代临床心理治疗或紧急心理医疗服务。',

    dbConnected: '数据库已连接',
    offlineSavedLocally: '离线模式（保存在本地）',
    refresh: '刷新',
    totalSessions: '总练习数',
    uniqueUsers: '独立用户',
    avgPreVsPost: '前后均值',
    scale0to10Hint: '0 至 10 级',
    pctWithReduction: '舒缓比例',
    withBothCount: (n) => `${n} 次完整评估`,
    geoSectionTitle: '地理分布 (Geo)',
    currentGeoLabel: '您当前的 Geo：',
    geoUnknown: '未检测到',
    recordsHistory: (n) => `记录历史 (${n})`,
    exportCSV: '导出 CSV',
    noSessionsYet: '当前设备或数据库中暂无记录。',
    dateNotRecorded: '未记录日期',
    preShort: '前',
    postShort: '后',
    noVariation: '（无变化）',
    csvHeaders: ['匿名ID', '国家', '日期时间', '练习前_0到10', '练习后_0到10', '变化', '实际时长_秒', '计划时长_秒', '节奏'],

    personalHistoryTitle: '我的记录',
    privateTag: '私密',
    yourSessions: '您的练习',
    totalTime: '累计时长',
    avgVariation: '平均变化',
    favoriteRhythm: '常用节奏',
    startNewSession: '开始新练习',
    exportHistoryCSV: '导出个人记录 (CSV)',
    yourPracticesCount: (n) => `已完成的练习 (${n})`,
    confirmClearQuestion: '确认清空？',
    clearHistory: '清空记录',
    doFirstSession: '开始第一次练习',
    durationWord: '时长',
    completedPct: (pct) => `已完成 ${pct}%`,
    recentWord: '最近',
  },
  hi: {
    subtitle: 'ठहराव, श्वास और जुड़ाव',
    backToHome: 'होम पर वापस जाएं',
    openMenu: 'मेनू',
    stepOf: (c, tot) => `चरण ${c} / ${tot}`,

    institutionTag: 'मनोविज्ञान • UNI-RN',
    aboutProject: 'परियोजना के बारे में',

    homeTitle: 'निर्देशित श्वास',
    homeDesc: 'अपनी गति धीमी करने और सचेत रूप से सांस लेने के लिए एक सरल स्थान।',
    startBtn: 'शुरू करें',
    adjustSessionTooltip: 'समय या श्वास लय बदलें',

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
    scaleLabels: [
      'कोई तनाव नहीं (बहुत शांत)',
      'न्यूनतम तनाव',
      'बहुत हल्का',
      'हल्का',
      'हल्का से मध्यम',
      'मध्यम तनाव',
      'मध्यम से तीव्र',
      'तीव्र',
      'बहुत तीव्र',
      'गंभीर',
      'अधिकतम तनाव',
    ],
    notEvaluated: 'मूल्यांकित नहीं',

    inhale: 'सांस लें',
    inhaleSub: 'नाक से',
    hold: 'ठहरें',
    holdSub: 'आराम से, सहज',
    exhale: 'सांस छोड़ें',
    exhaleSub: 'मुंह से',
    holdPostSub: 'तनाव मुक्त',
    pause: 'रोकें',
    resume: 'जारी रखें',
    finish: 'समाप्त',
    remaining: 'शेष',
    rhythm: 'लय',
    decreaseDuration: '30 सेकंड कम करें',
    increaseDuration: '30 सेकंड बढ़ाएं',
    sessionDurationTooltip: 'सत्र की अवधि',
    adjustRhythm: 'लय बदलें',
    toggleSound: 'ध्वनि बदलें',
    adjustLiveRhythm: 'लाइव लय बदलें:',
    allMinus1s: 'सभी -1s',
    allPlus1s: 'सभी +1s',
    hideAdjustments: 'छुपाएं',
    inhaleShort: 'लें',
    holdShort: 'ठहरें',
    exhaleShort: 'छोड़ें',
    postHoldShort: 'शांत',

    customizeSession: 'सत्र अनुकूलित करें',
    totalDurationLabel: 'सत्र की कुल अवधि:',
    minutesLabel: 'मिनट',
    secondsLabel: 'सेकंड',
    quickShortcuts: 'त्वरित विकल्प:',
    defaultTag: 'डिफ़ॉल्ट',
    stagesRhythmSeconds: 'चरणों की लय (सेकंड):',
    inhaleFull: 'सांस अंदर लें',
    holdFullTitle: 'कोमल ठहराव (सांस भरकर)',
    holdFullSub: 'बिना किसी दबाव के ठहरें',
    exhaleFull: 'सांस बाहर छोड़ें',
    postHoldTitle: 'सांस छोड़ने के बाद ठहराव',
    optionalTag: 'वैकल्पिक',
    disabledPattern: 'बंद (डिफ़ॉल्ट 3:2:6)',
    cycleDuration: '1 चक्र की अवधि:',
    secondsUnit: 'सेकंड',
    expectedCycles: 'अनुमानित चक्र:',
    cyclesUnit: 'चक्र',
    saveSettings: 'सेटिंग्स सहेजें',
    restoreDefault: 'वैज्ञानिक डिफ़ॉल्ट बहाल करें (3:2:6 • 2 मिनट)',
    minShort: 'मि',
    secShort: 'से',
    minLongSingular: 'मिनट',
    minLongPlural: 'मिनट',
    andWord: 'और',

    sessionDone: 'सत्र पूर्ण हुआ',
    ofPracticeDone: 'अभ्यास पूरा हुआ',
    plannedShort: 'नियोजित',
    tensionSelfEvalHeader: 'तनाव स्व-मूल्यांकन (0 से 10 स्केल)',
    before: 'पहले',
    after: 'बाद में',
    variationRecorded: 'दर्ज बदलाव:',
    recordedStartEnd: (pre, post) => `शुरुआत में ${pre} और अंत में ${post} दर्ज किया गया।`,
    initialLabel: 'शुरुआती',
    finalLabel: 'अंतिम',
    notInformed: 'दर्ज नहीं',
    onlyPreNote: 'केवल शुरुआती स्तर दर्ज किया गया। बदलाव की गणना नहीं की गई।',
    onlyPostNote: 'केवल अंतिम स्तर दर्ज किया गया। बदलाव की गणना नहीं की गई।',
    neitherNote: 'इस सत्र में मूल्यांकन छोड़ा गया। कोई बदलाव गणना नहीं।',
    sessionRecord: 'सत्र रिकॉर्ड:',
    savedLocally: 'डिवाइस में सहेजा गया',
    savedCloud: 'सफलतापूर्वक सहेजा गया',
    newSession: 'नया सत्र',
    home: 'होम',
    myHistory: 'मेरा इतिहास',
    globalPanel: 'ग्लोबल पैनल',

    menuTitle: 'मेनू',
    closeMenu: 'मेनू बंद करें',
    breathingExercise: 'श्वास अभ्यास',
    lightTheme: 'लाइट थीम',
    darkTheme: 'डार्क थीम',
    language: 'भाषा',
    emotionalSupport: 'भावनात्मक सहायता',
    versionLabel: 'AncorAR • v1.2',

    aboutTitle: 'AncorAR के बारे में',
    academicContext: 'शैक्षणिक और संस्थागत संदर्भ',
    academicBody1: 'विस्तार परियोजना I — व्यवहार सिद्धांत',
    academicBody2: 'मनोविज्ञान पाठ्यक्रम • UNI-RN विश्वविद्यालय (ब्राजील)',
    academicBody3: 'मार्गदर्शक: Profa. Ms. Marianna Lucena',
    pillarsTitle: 'सैद्धांतिक और कार्यप्रणाली स्तंभ',
    pillar1Title: '1. संज्ञानात्मक-व्यवहार मॉडल (Beck)',
    pillar1Desc: 'तनाव के समय स्वचालित विचारों और शरीर पर उनकी तत्काल शारीरिक प्रतिक्रिया पर मनो-शिक्षा।',
    pillar2Title: '2. वेगस उत्तेजना और लयबद्ध श्वास (3:2:6)',
    pillar2Desc: 'पैरासिम्पेथेटिक संतुलन के लिए सचेत सांस (3s), कोमल ठहराव (2s) और लंबा उच्छ्वास (6s)।',
    pillar3Title: '3. करुणामय देखभाल',
    pillar3Desc: 'चिंता की गैर-रोगजनक समझ: शरीर एक सुरक्षा प्रणाली है जो शांति के संकेत खोजता है।',
    privacyTitle: 'गोपनीयता और डेटा नैतिकता',
    privacyDesc: '100% गुमनाम डेटा। कोई नाम, ईमेल या व्यक्तिगत पहचान एकत्र नहीं की जाती।',
    cloudActive: 'क्लाउड सिंक सक्रिय',
    offlineMode: 'ऑफ़लाइन मोड',
    cloudDesc: 'शोध डेटाबेस के साथ सुरक्षित क्लाउड सिंक।',
    offlineDesc: 'सत्र डिवाइस पर सहेजे गए; ऑनलाइन होने पर सिंक होंगे।',
    needImmediateSupport: 'क्या आपको तुरंत भावनात्मक सहायता की आवश्यकता है?',
    helplineActionText: (org) => `निःशुल्क भावनात्मक सहायता सेवा (${org})।`,
    ethicalDisclaimer: 'विशुद्ध रूप से शैक्षणिक, निवारक और मनो-शैक्षिक उपकरण। यह नैदानिक चिकित्सा या आपातकालीन सेवा का विकल्प नहीं है।',

    dbConnected: 'डेटाबेस जुड़ा हुआ है',
    offlineSavedLocally: 'ऑफ़लाइन मोड (स्थानीय रूप से सहेजा गया)',
    refresh: 'ताज़ा करें',
    totalSessions: 'कुल सत्र',
    uniqueUsers: 'अद्वितीय उपयोगकर्ता',
    avgPreVsPost: 'औसत पहले बनाम बाद',
    scale0to10Hint: '0 से 10 स्केल',
    pctWithReduction: '% में कमी',
    withBothCount: (n) => `${n} पूर्ण`,
    geoSectionTitle: 'भौगोलिक वितरण (Geo)',
    currentGeoLabel: 'आपका वर्तमान Geo:',
    geoUnknown: 'पता नहीं चला',
    recordsHistory: (n) => `रिकॉर्ड इतिहास (${n})`,
    exportCSV: 'CSV निर्यात करें',
    noSessionsYet: 'इस डिवाइस या डेटाबेस में अभी तक कोई सत्र नहीं है।',
    dateNotRecorded: 'तारीख दर्ज नहीं',
    preShort: 'पहले',
    postShort: 'बाद में',
    noVariation: '(कोई बदलाव नहीं)',
    csvHeaders: ['गुमनाम_ID', 'देश', 'दिनांक_समय', 'पहले_0से10', 'बाद_0से10', 'बदलाव', 'अवधि_सेकंड', 'नियोजित_सेकंड', 'लय'],

    personalHistoryTitle: 'मेरा इतिहास',
    privateTag: 'निजी',
    yourSessions: 'आपके सत्र',
    totalTime: 'कुल समय',
    avgVariation: 'औसत बदलाव',
    favoriteRhythm: 'पसंदीदा लय',
    startNewSession: 'नया सत्र शुरू करें',
    exportHistoryCSV: 'इतिहास निर्यात करें (CSV)',
    yourPracticesCount: (n) => `आपके पूर्ण अभ्यास (${n})`,
    confirmClearQuestion: 'हटाने की पुष्टि करें?',
    clearHistory: 'इतिहास साफ़ करें',
    doFirstSession: 'पहला सत्र शुरू करें',
    durationWord: 'अवधि',
    completedPct: (pct) => `${pct}% पूर्ण`,
    recentWord: 'हाल का',
  },
  fr: {
    subtitle: 'Pause, respiration et reconnexion',
    backToHome: 'Retour à l’accueil',
    openMenu: 'Menu',
    stepOf: (c, tot) => `Étape ${c} sur ${tot}`,

    institutionTag: 'Psychologie • UNI-RN',
    aboutProject: 'À propos',

    homeTitle: 'Respiration guidée',
    homeDesc: 'Un espace simple pour ralentir votre rythme et respirer consciemment.',
    startBtn: 'Commencer',
    adjustSessionTooltip: 'Ajuster la durée ou le rythme respiratoire',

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
    scaleLabels: [
      'Aucune tension (Très calme)',
      'Tension minimale',
      'Très légère',
      'Légère',
      'Légère à modérée',
      'Tension modérée',
      'Modérée à intense',
      'Intense',
      'Très intense',
      'Sévère',
      'Tension maximale',
    ],
    notEvaluated: 'Non évalué',

    inhale: 'Inspirez',
    inhaleSub: 'Par le nez',
    hold: 'Pause',
    holdSub: 'En douceur',
    exhale: 'Expirez',
    exhaleSub: 'Par la bouche',
    holdPostSub: 'Sans tension',
    pause: 'Pause',
    resume: 'Reprendre',
    finish: 'Terminer',
    remaining: 'restantes',
    rhythm: 'Rythme',
    decreaseDuration: 'Réduire de 30 secondes',
    increaseDuration: 'Ajouter 30 secondes',
    sessionDurationTooltip: 'Durée de la séance',
    adjustRhythm: 'Ajuster le rythme',
    toggleSound: 'Activer/couper le son',
    adjustLiveRhythm: 'Ajuster en direct :',
    allMinus1s: '-1s partout',
    allPlus1s: '+1s partout',
    hideAdjustments: 'Masquer',
    inhaleShort: 'Inspirez',
    holdShort: 'Pause',
    exhaleShort: 'Expirez',
    postHoldShort: 'Calme',

    customizeSession: 'Personnaliser la Séance',
    totalDurationLabel: 'Durée totale de la séance :',
    minutesLabel: 'Minutes',
    secondsLabel: 'Secondes',
    quickShortcuts: 'Raccourcis rapides :',
    defaultTag: 'Défaut',
    stagesRhythmSeconds: 'Rythme des phases (secondes) :',
    inhaleFull: 'Inspiration',
    holdFullTitle: 'Pause douce (Poumons pleins)',
    holdFullSub: 'Rester détendu, sans tension',
    exhaleFull: 'Expiration',
    postHoldTitle: 'Pause après expiration',
    optionalTag: 'Optionnel',
    disabledPattern: 'Désactivée (défaut 3:2:6)',
    cycleDuration: 'Durée d’un cycle :',
    secondsUnit: 'secondes',
    expectedCycles: 'Cycles prévus :',
    cyclesUnit: 'cycles',
    saveSettings: 'Enregistrer',
    restoreDefault: 'Rétablir le modèle (3:2:6 • 2 min)',
    minShort: 'min',
    secShort: 'sec',
    minLongSingular: 'minute',
    minLongPlural: 'minutes',
    andWord: 'et',

    sessionDone: 'Séance Terminée',
    ofPracticeDone: 'de pratique effectuée',
    plannedShort: 'prévus',
    tensionSelfEvalHeader: 'Auto-évaluation de la Tension (0 à 10)',
    before: 'Avant',
    after: 'Après',
    variationRecorded: 'Variation enregistrée :',
    recordedStartEnd: (pre, post) => `Vous avez noté ${pre} au début et ${post} à la fin.`,
    initialLabel: 'Initial',
    finalLabel: 'Final',
    notInformed: 'Non renseigné',
    onlyPreNote: 'Seule la réponse initiale a été enregistrée. Variation non calculée.',
    onlyPostNote: 'Seule la réponse finale a été enregistrée. Variation non calculée.',
    neitherNote: 'Les évaluations ont été ignorées. Aucune variation calculée.',
    sessionRecord: 'Enregistrement :',
    savedLocally: 'Enregistré sur l’appareil',
    savedCloud: 'Enregistré avec succès',
    newSession: 'Nouvelle séance',
    home: 'Accueil',
    myHistory: 'Mon Historique',
    globalPanel: 'Panneau Global',

    menuTitle: 'Menu',
    closeMenu: 'Fermer le menu',
    breathingExercise: 'Exercice de Respiration',
    lightTheme: 'Thème Clair',
    darkTheme: 'Thème Sombre',
    language: 'Langue',
    emotionalSupport: 'Soutien Émotionnel',
    versionLabel: 'AncorAR • v1.2',

    aboutTitle: 'À propos d’AncorAR',
    academicContext: 'Contexte Académique et Institutionnel',
    academicBody1: 'Projet d’Extension I — Théories Comportementales',
    academicBody2: 'Psychologie • Centre Universitaire du RN (UNI-RN)',
    academicBody3: 'Responsable : Profa. Ms. Marianna Lucena',
    pillarsTitle: 'Piliers Théoriques et Méthodologiques',
    pillar1Title: '1. Modèle Cognitivo-Comportemental (Beck)',
    pillar1Desc: 'Psychoéducation sur les pensées automatiques lors des moments de tension et leur impact physiologique.',
    pillar2Title: '2. Stimulation Vagale et Respiration (3:2:6)',
    pillar2Desc: 'Inspiration consciente (3s), pause douce (2s) et expiration prolongée (6s) favorisant l’équilibre parasympathique.',
    pillar3Title: '3. Accueil Bienveillant',
    pillar3Desc: 'Dépathologisation de l’anxiété : le corps agit comme un système protecteur cherchant la sécurité.',
    privacyTitle: 'Confidentialité & Éthique',
    privacyDesc: 'Données 100% anonymes. Aucun nom, e-mail ou donnée personnelle n’est collecté.',
    cloudActive: 'Connexion Cloud Active',
    offlineMode: 'Mode Hors Ligne',
    cloudDesc: 'Synchronisation sécurisée avec la base de recherche.',
    offlineDesc: 'Séances enregistrées localement ; envoi dès reconnexion.',
    needImmediateSupport: 'Besoin d’un soutien émotionnel immédiat ?',
    helplineActionText: (org) => `Ligne gratuite d’écoute (${org}).`,
    ethicalDisclaimer: 'Outil strictement académique, préventif et psychoéducatif. Ne remplace pas une psychothérapie clinique ou une aide d’urgence.',

    dbConnected: 'Base de données connectée',
    offlineSavedLocally: 'Mode hors ligne (enregistré localement)',
    refresh: 'Actualiser',
    totalSessions: 'Total Séances',
    uniqueUsers: 'Utilisateurs Uniques',
    avgPreVsPost: 'Moyenne Avant/Après',
    scale0to10Hint: 'échelle 0 à 10',
    pctWithReduction: '% de Réduction',
    withBothCount: (n) => `${n} complètes`,
    geoSectionTitle: 'Répartition Géographique (Geo)',
    currentGeoLabel: 'Votre Geo actuel :',
    geoUnknown: 'Non détecté',
    recordsHistory: (n) => `Historique des Séances (${n})`,
    exportCSV: 'Exporter CSV',
    noSessionsYet: 'Aucune séance enregistrée pour le moment.',
    dateNotRecorded: 'Date non enregistrée',
    preShort: 'Avant',
    postShort: 'Après',
    noVariation: '(sans variation)',
    csvHeaders: ['ID_Anonyme', 'Pays', 'Date_Heure', 'Pre_Tension_0a10', 'Post_Tension_0a10', 'Variation', 'Duree_Secondes', 'Duree_Prevue_Secondes', 'Rythme'],

    personalHistoryTitle: 'Mon Historique',
    privateTag: 'Privé',
    yourSessions: 'Vos Séances',
    totalTime: 'Temps Total',
    avgVariation: 'Variation Moy.',
    favoriteRhythm: 'Rythme Favori',
    startNewSession: 'Nouvelle Séance',
    exportHistoryCSV: 'Exporter Historique (CSV)',
    yourPracticesCount: (n) => `Vos Pratiques (${n})`,
    confirmClearQuestion: 'Confirmer la suppression ?',
    clearHistory: 'Effacer l’historique',
    doFirstSession: 'Faire la première séance',
    durationWord: 'Durée',
    completedPct: (pct) => `${pct}% terminé`,
    recentWord: 'Récent',
  },
  ar: {
    subtitle: 'توقف، تنفس، وأعد الاتصال',
    backToHome: 'العودة للرئيسية',
    openMenu: 'القائمة',
    stepOf: (c, tot) => `الخطوة ${c} من ${tot}`,

    institutionTag: 'علم النفس • UNI-RN',
    aboutProject: 'عن المشروع',

    homeTitle: 'تنفس موجه',
    homeDesc: 'مساحة بسيطة لإبطاء إيقاعك والتنفس بوعي.',
    startBtn: 'ابدأ',
    adjustSessionTooltip: 'تعديل المدة أو إيقاع التنفس',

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
    scaleLabels: [
      'لا يوجد توتر (هادئ جداً)',
      'توتر طفيف جداً',
      'خفيف جداً',
      'خفيف',
      'خفيف إلى متوسط',
      'توتر متوسط',
      'متوسط إلى شديد',
      'شديد',
      'شديد جداً',
      'حاد',
      'أقصى توتر',
    ],
    notEvaluated: 'غير مقيّم',

    inhale: 'شهيق',
    inhaleSub: 'من الأنف',
    hold: 'سكون',
    holdSub: 'بلطف واسترخاء',
    exhale: 'زفير',
    exhaleSub: 'من الفم',
    holdPostSub: 'بلا توتر',
    pause: 'إيقاف',
    resume: 'استئناف',
    finish: 'إنهاء',
    remaining: 'متبقي',
    rhythm: 'الإيقاع',
    decreaseDuration: 'إنقاص 30 ثانية',
    increaseDuration: 'زيادة 30 ثانية',
    sessionDurationTooltip: 'مدة الجلسة',
    adjustRhythm: 'تعديل الإيقاع',
    toggleSound: 'تبديل الصوت',
    adjustLiveRhythm: 'تعديل الإيقاع مباشرة:',
    allMinus1s: '-1ث للكل',
    allPlus1s: '+1ث للكل',
    hideAdjustments: 'إخفاء',
    inhaleShort: 'شهيق',
    holdShort: 'سكون',
    exhaleShort: 'زفير',
    postHoldShort: 'هدوء',

    customizeSession: 'تخصيص الجلسة',
    totalDurationLabel: 'المدة الإجمالية للجلسة:',
    minutesLabel: 'دقائق',
    secondsLabel: 'ثوانٍ',
    quickShortcuts: 'خيارات سريعة:',
    defaultTag: 'افتراضي',
    stagesRhythmSeconds: 'إيقاع المراحل (بالثواني):',
    inhaleFull: 'الشهيق',
    holdFullTitle: 'توقف لطيف (امتلاء الرئتين)',
    holdFullSub: 'استرخِ بلطف دون شد',
    exhaleFull: 'الزفير',
    postHoldTitle: 'توقف بعد الزفير',
    optionalTag: 'اختياري',
    disabledPattern: 'معطّل (الافتراضي 3:2:6)',
    cycleDuration: 'مدة الدورة الواحدة:',
    secondsUnit: 'ثانية',
    expectedCycles: 'الدورات المتوقعة:',
    cyclesUnit: 'دورات',
    saveSettings: 'حفظ الإعدادات',
    restoreDefault: 'استعادة الافتراضي (3:2:6 • 2 د)',
    minShort: 'د',
    secShort: 'ث',
    minLongSingular: 'دقيقة',
    minLongPlural: 'دقائق',
    andWord: 'و',

    sessionDone: 'اكتملت الجلسة',
    ofPracticeDone: 'من الممارسة المكتملة',
    plannedShort: 'مخطط',
    tensionSelfEvalHeader: 'التقييم الذاتي للتوتر (مقياس 0 إلى 10)',
    before: 'قبل',
    after: 'بعد',
    variationRecorded: 'التغيير المسجل:',
    recordedStartEnd: (pre, post) => `سجلت ${pre} في البداية و ${post} في النهاية.`,
    initialLabel: 'البداية',
    finalLabel: 'النهاية',
    notInformed: 'غير محدد',
    onlyPreNote: 'تم تسجيل التقييم الأولي فقط. لم يُحسب التغيير.',
    onlyPostNote: 'تم تسجيل التقييم النهائي فقط. لم يُحسب التغيير.',
    neitherNote: 'تم تخطي التقييم في هذه الجلسة. لم يُحسب أي تغيير.',
    sessionRecord: 'سجل الجلسة:',
    savedLocally: 'محفوظ على الجهاز',
    savedCloud: 'تم الحفظ بنجاح',
    newSession: 'جلسة جديدة',
    home: 'الرئيسية',
    myHistory: 'سجلي',
    globalPanel: 'اللوحة العالمية',

    menuTitle: 'القائمة',
    closeMenu: 'إغلاق القائمة',
    breathingExercise: 'تمرين التنفس',
    lightTheme: 'المظهر الفاتح',
    darkTheme: 'المظهر الداكن',
    language: 'اللغة',
    emotionalSupport: 'الدعم النفسي',
    versionLabel: 'AncorAR • v1.2',

    aboutTitle: 'عن AncorAR',
    academicContext: 'السياق الأكاديمي والمؤسسي',
    academicBody1: 'مشروع الإرشاد I — النظريات السلوكية',
    academicBody2: 'قسم علم النفس • جامعة UNI-RN (البرازيل)',
    academicBody3: 'إشراف: Profa. Ms. Marianna Lucena',
    pillarsTitle: 'الركائز النظرية والمنهجية',
    pillar1Title: '1. النموذج المعرفي السلوكي (بيك)',
    pillar1Desc: 'التوعية بالأفكار التلقائية أثناء الضغوط واستجابتها الفسيولوجية الفورية في الجسم.',
    pillar2Title: '2. تحفيز العصب الحائر والتنفس (3:2:6)',
    pillar2Desc: 'شهيق واعٍ (3ث)، سكون لطيف (2ث) وزفير مطوّل (6ث) لتنشيط الجهاز العصبي اللاودي.',
    pillar3Title: '3. الرعاية الرحيمة',
    pillar3Desc: 'فهم القلق بشكل غير مرضي: الجسم نظام وقائي يبحث عن إشارات الأمان.',
    privacyTitle: 'الخصوصية والبيانات',
    privacyDesc: 'بيانات مجهولة المصدر 100%. لا يتم جمع أي أسماء أو بريد إلكتروني أو أرقام هوية.',
    cloudActive: 'الاتصال السحابي نشط',
    offlineMode: 'وضع عدم الاتصال',
    cloudDesc: 'مزامنة سحابية آمنة مع قاعدة بيانات البحث.',
    offlineDesc: 'الجلسات محفوظة محلياً وستُرسل عند الاتصال.',
    needImmediateSupport: 'هل تحتاج إلى دعم عاطفي فوري؟',
    helplineActionText: (org) => `خدمة دعم مجانية (${org}).`,
    ethicalDisclaimer: 'أداة أكاديمية ووقائية وتثقيفية بحتة. لا تغني عن العلاج النفسي السريري أو الرعاية الطارئة.',

    dbConnected: 'قاعدة البيانات متصلة',
    offlineSavedLocally: 'وضع عدم الاتصال (محفوظ محلياً)',
    refresh: 'تحديث',
    totalSessions: 'إجمالي الجلسات',
    uniqueUsers: 'مستخدمون فريدون',
    avgPreVsPost: 'متوسط قبل/بعد',
    scale0to10Hint: 'مقياس 0 إلى 10',
    pctWithReduction: 'نسبة التحسن',
    withBothCount: (n) => `${n} مكتملة`,
    geoSectionTitle: 'التوزيع الجغرافي (Geo)',
    currentGeoLabel: 'موقعك الجغرافي الحالي:',
    geoUnknown: 'غير محدد',
    recordsHistory: (n) => `سجل الجلسات (${n})`,
    exportCSV: 'تصدير CSV',
    noSessionsYet: 'لا توجد جلسات مسجلة بعد على هذا الجهاز أو قاعدة البيانات.',
    dateNotRecorded: 'تاريخ غير مسجل',
    preShort: 'قبل',
    postShort: 'بعد',
    noVariation: '(لا يوجد تغيير)',
    csvHeaders: ['معرف_مجهول', 'الدولة', 'التاريخ_الوقت', 'قبل_0_10', 'بعد_0_10', 'التغيير', 'المدة_ثانية', 'المخطط_ثانية', 'الإيقاع'],

    personalHistoryTitle: 'سجلي',
    privateTag: 'خاص',
    yourSessions: 'جلساتك',
    totalTime: 'الوقت الإجمالي',
    avgVariation: 'متوسط التغيير',
    favoriteRhythm: 'الإيقاع المفضل',
    startNewSession: 'بدء جلسة جديدة',
    exportHistoryCSV: 'تصدير السجل (CSV)',
    yourPracticesCount: (n) => `ممارساتك المكتملة (${n})`,
    confirmClearQuestion: 'تأكيد المسح؟',
    clearHistory: 'مسح السجل',
    doFirstSession: 'ابدأ أول جلسة',
    durationWord: 'المدة',
    completedPct: (pct) => `مكتمل ${pct}%`,
    recentWord: 'حديث',
  },
  ru: {
    subtitle: 'Пауза, дыхание и восстановление',
    backToHome: 'На главную',
    openMenu: 'Меню',
    stepOf: (c, tot) => `Шаг ${c} из ${tot}`,

    institutionTag: 'Психология • UNI-RN',
    aboutProject: 'О проекте',

    homeTitle: 'Управляемое дыхание',
    homeDesc: 'Простое пространство, чтобы замедлить темп и дышать осознанно.',
    startBtn: 'Начать',
    adjustSessionTooltip: 'Настроить время или ритм дыхания',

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
    scaleLabels: [
      'Без напряжения (Очень спокойно)',
      'Минимальное напряжение',
      'Очень лёгкое',
      'Лёгкое',
      'От лёгкого к умеренному',
      'Умеренное напряжение',
      'От умеренного к сильному',
      'Сильное',
      'Очень сильное',
      'Выраженное',
      'Максимальное напряжение',
    ],
    notEvaluated: 'Не оценено',

    inhale: 'Вдох',
    inhaleSub: 'Через нос',
    hold: 'Пауза',
    holdSub: 'Мягко и спокойно',
    exhale: 'Выдох',
    exhaleSub: 'Через рот',
    holdPostSub: 'Без напряжения',
    pause: 'Пауза',
    resume: 'Продолжить',
    finish: 'Завершить',
    remaining: 'осталось',
    rhythm: 'Ритм',
    decreaseDuration: 'Уменьшить на 30 сек',
    increaseDuration: 'Увеличить на 30 сек',
    sessionDurationTooltip: 'Длительность сессии',
    adjustRhythm: 'Настроить ритм',
    toggleSound: 'Звук',
    adjustLiveRhythm: 'Настройка ритма:',
    allMinus1s: '-1с ко всем',
    allPlus1s: '+1с ко всем',
    hideAdjustments: 'Скрыть',
    inhaleShort: 'Вдох',
    holdShort: 'Пауза',
    exhaleShort: 'Выдох',
    postHoldShort: 'Покой',

    customizeSession: 'Настроить сессию',
    totalDurationLabel: 'Общая длительность:',
    minutesLabel: 'Минуты',
    secondsLabel: 'Секунды',
    quickShortcuts: 'Быстрый выбор:',
    defaultTag: 'По умолч.',
    stagesRhythmSeconds: 'Ритм фаз (секунды):',
    inhaleFull: 'Вдох',
    holdFullTitle: 'Мягкая пауза (полные лёгкие)',
    holdFullSub: 'Спокойно, без напряжения',
    exhaleFull: 'Выдох',
    postHoldTitle: 'Пауза после выдоха',
    optionalTag: 'Опционально',
    disabledPattern: 'Откл. (стандарт 3:2:6)',
    cycleDuration: 'Длительность 1 цикла:',
    secondsUnit: 'секунд',
    expectedCycles: 'Ожидается циклов:',
    cyclesUnit: 'циклов',
    saveSettings: 'Сохранить',
    restoreDefault: 'Сбросить к стандарту (3:2:6 • 2 мин)',
    minShort: 'мин',
    secShort: 'сек',
    minLongSingular: 'минута',
    minLongPlural: 'минут',
    andWord: 'и',

    sessionDone: 'Сессия завершена',
    ofPracticeDone: 'практики выполнено',
    plannedShort: 'план',
    tensionSelfEvalHeader: 'Самооценка напряжения (шкала от 0 до 10)',
    before: 'До',
    after: 'После',
    variationRecorded: 'Зафиксированное изменение:',
    recordedStartEnd: (pre, post) => `Вы отметили ${pre} в начале и ${post} в конце.`,
    initialLabel: 'До',
    finalLabel: 'После',
    notInformed: 'Не указано',
    onlyPreNote: 'Указана только начальная оценка. Изменение не вычислено.',
    onlyPostNote: 'Указана только конечная оценка. Изменение не вычислено.',
    neitherNote: 'Оценки пропущены в этой сессии. Изменение не вычислено.',
    sessionRecord: 'Запись сессии:',
    savedLocally: 'Сохранено на устройстве',
    savedCloud: 'Успешно сохранено',
    newSession: 'Новая сессия',
    home: 'Главная',
    myHistory: 'Моя история',
    globalPanel: 'Глобальная панель',

    menuTitle: 'Меню',
    closeMenu: 'Закрыть меню',
    breathingExercise: 'Дыхательная практика',
    lightTheme: 'Светлая тема',
    darkTheme: 'Тёмная тема',
    language: 'Язык',
    emotionalSupport: 'Психологическая помощь',
    versionLabel: 'AncorAR • v1.2',

    aboutTitle: 'О проекте AncorAR',
    academicContext: 'Академический контекст',
    academicBody1: 'Учебный проект I — Бихевиористские теории',
    academicBody2: 'Факультет психологии • Центр UNI-RN (Бразилия)',
    academicBody3: 'Руководитель: Profa. Ms. Marianna Lucena',
    pillarsTitle: 'Теоретическая основа',
    pillar1Title: '1. Когнитивно-поведенческая модель (Бек)',
    pillar1Desc: 'Психообразование об автоматических мыслях в стрессовых ситуациях и их физиологическом влиянии.',
    pillar2Title: '2. Вагусная стимуляция и ритм (3:2:6)',
    pillar2Desc: 'Осознанный вдох (3с), мягкая пауза (2с) и удлинённый выдох (6с) для парасимпатической регуляции.',
    pillar3Title: '3. Бережный подход',
    pillar3Desc: 'Депатологизация тревоги: тело действует как защитная система, ищущая сигналы безопасности.',
    privacyTitle: 'Приватность и этика',
    privacyDesc: '100% анонимные данные. Имена, почта, телефоны и личные данные не собираются.',
    cloudActive: 'Облако подключено',
    offlineMode: 'Автономный режим',
    cloudDesc: 'Надёжная облачная синхронизация с базой исследования.',
    offlineDesc: 'Сессии сохранены локально и отправятся при подключении.',
    needImmediateSupport: 'Нужна срочная эмоциональная поддержка?',
    helplineActionText: (org) => `Бесплатная линия поддержки (${org}).`,
    ethicalDisclaimer: 'Строго академический, профилактический и психообразовательный инструмент. Не заменяет клиническую психотерапию или экстренную помощь.',

    dbConnected: 'База данных подключена',
    offlineSavedLocally: 'Офлайн-режим (сохранено локально)',
    refresh: 'Обновить',
    totalSessions: 'Всего сессий',
    uniqueUsers: 'Уникальных польз.',
    avgPreVsPost: 'Средн. До / После',
    scale0to10Hint: 'шкала от 0 до 10',
    pctWithReduction: '% со снижением',
    withBothCount: (n) => `${n} полных`,
    geoSectionTitle: 'География (Geo)',
    currentGeoLabel: 'Ваш текущий Geo:',
    geoUnknown: 'Не определено',
    recordsHistory: (n) => `История записей (${n})`,
    exportCSV: 'Экспорт CSV',
    noSessionsYet: 'Пока нет записей на этом устройстве или в базе данных.',
    dateNotRecorded: 'Дата не указана',
    preShort: 'До',
    postShort: 'После',
    noVariation: '(нет данных)',
    csvHeaders: ['Анонимный_ID', 'Страна', 'Дата_Время', 'До_0_10', 'После_0_10', 'Изменение', 'Длительность_сек', 'План_сек', 'Ритм'],

    personalHistoryTitle: 'Моя история',
    privateTag: 'Личное',
    yourSessions: 'Ваши сессии',
    totalTime: 'Общее время',
    avgVariation: 'Средн. изменение',
    favoriteRhythm: 'Любимый ритм',
    startNewSession: 'Начать новую сессию',
    exportHistoryCSV: 'Экспорт истории (CSV)',
    yourPracticesCount: (n) => `Ваши практики (${n})`,
    confirmClearQuestion: 'Подтвердить удаление?',
    clearHistory: 'Очистить историю',
    doFirstSession: 'Начать первую сессию',
    durationWord: 'Длительность',
    completedPct: (pct) => `${pct}% выполнено`,
    recentWord: 'Недавно',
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
  dateLocale: string;
}

const I18nContext = createContext<I18nContextValue>({
  lang: 'pt-BR',
  setLang: () => {},
  t: translations['pt-BR'],
  dateLocale: 'pt-BR',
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
    <I18nContext.Provider value={{ lang, setLang, t: translations[lang], dateLocale: DATE_LOCALES[lang] }}>
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = () => useContext(I18nContext);
