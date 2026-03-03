// Supported languages
export type Language = 'en' | 'ja';

// Translation dictionary structure
export interface TranslationDictionary {
  // Common UI elements
  common: {
    back: string;
    continue: string;
    logout: string;
    examples: string;
    quickPicks: string;
    tapToContinue: string;
    tapToBegin: string;
  };

  // Onboarding flow
  onboarding: {
    welcome: {
      line1: string;
      line2: string;
      line3: string;
    };
    date: {
      title: string;
      subtitle: string;
      placeholder: string;
      errorHint: string;
      exampleFormats: string[];
    };
    time: {
      title: string;
      subtitle: string;
      placeholder: string;
      approximate: string;
      examples: string[];
    };
    place: {
      title: string;
      subtitle: string;
      placeholder: string;
    };
    reveal: {
      calculating: string;
      error: string;
      goBack: string;
      elementLabel: string;
      beginJournal: string;
    };
  };

  // Auth / Login
  auth: {
    appName: string;
    welcomeBack: string;
    beginJourney: string;
    email: string;
    password: string;
    confirmPassword: string;
    signIn: string;
    signingIn: string;
    createAccount: string;
    creatingAccount: string;
    noAccount: string;
    signUp: string;
    hasAccount: string;
    signInLink: string;
    errors: {
      fillAllFields: string;
      passwordLength: string;
      passwordMismatch: string;
    };
  };

  // Journal
  journal: {
    today: string;
    yesterday: string;
    viewCalendar: string;
    backToJournal: string;
    entryWritten: string;
    yourReflection: string;
    askReflection: string;
    receiveReflection: string;
    reflecting: string;
  };

  // Creature Panel
  creature: {
    level: string;
    xp: string;
    element: string;
  };

  // Calendar
  calendar: {
    weekdays: string[];
    months: string[];
  };

  // Chat
  chat: {
    thinking: string;
    here: string;
    startWhenReady: string;
    placeholder: string;
  };

  // Sync status
  sync: {
    offline: string;
    syncing: string;
    pending: string;
    synced: string;
  };

  // Errors
  errors: {
    generic: string;
    chartCalculation: string;
    profileGeneration: string;
  };
}
