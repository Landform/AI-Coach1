import { TranslationDictionary } from './types';

export const en: TranslationDictionary = {
  common: {
    back: '← back',
    continue: 'Continue',
    logout: 'Logout',
    examples: 'Examples',
    quickPicks: 'Quick picks',
    tapToContinue: 'tap to continue',
    tapToBegin: 'tap to begin',
  },

  onboarding: {
    welcome: {
      line1: 'Every story has a beginning.',
      line2: 'A moment when the universe first breathed you into existence.',
      line3: "Let's find yours.",
    },
    date: {
      title: 'When did your story begin?',
      subtitle: 'Write it however you remember it.',
      placeholder: 'March 15, 1990...',
      errorHint: 'I couldn\'t quite understand that. Try something like "March 15, 1990" or "spring of 1992"',
      exampleFormats: ['March 15, 1990', 'summer of 1988', '15/08/1995', 'December 1992'],
    },
    time: {
      title: 'What time of day were you born?',
      subtitle: 'As close as you know. Or describe it—"early morning," "middle of the night."',
      placeholder: "3:30 am, or 'before dawn'...",
      approximate: '(approximate)',
      examples: ['3:30 am', 'early morning', 'around noon', 'middle of the night', "I don't know"],
    },
    place: {
      title: 'Where did you take your first breath?',
      subtitle: 'The city or town where you were born.',
      placeholder: 'Start typing a city...',
    },
    reveal: {
      calculating: 'Reading the stars...',
      error: 'Something went wrong. Please try again.',
      goBack: '← Go back',
      elementLabel: 'Element:',
      beginJournal: 'Begin your journal',
    },
  },

  auth: {
    appName: 'Mirror',
    welcomeBack: 'Welcome back',
    beginJourney: 'Begin your journey',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    signIn: 'Sign In',
    signingIn: 'Signing in...',
    createAccount: 'Create Account',
    creatingAccount: 'Creating account...',
    noAccount: "Don't have an account?",
    signUp: 'Sign up',
    hasAccount: 'Already have an account?',
    signInLink: 'Sign in',
    errors: {
      fillAllFields: 'Please fill in all fields',
      passwordLength: 'Password must be at least 8 characters',
      passwordMismatch: 'Passwords do not match',
    },
  },

  journal: {
    today: 'Today',
    yesterday: 'Yesterday',
    viewCalendar: 'view calendar',
    backToJournal: 'back to journal',
    entryWritten: 'Entry written',
    yourReflection: '― your reflection',
    askReflection: 'Ask for another reflection',
    receiveReflection: 'Receive a reflection',
    reflecting: 'Reflecting...',
  },

  creature: {
    level: 'Level',
    xp: 'XP',
    element: 'Element',
  },

  calendar: {
    weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    months: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ],
  },

  chat: {
    thinking: 'Thinking...',
    here: 'Here',
    startWhenReady: "Start whenever you're ready.",
    placeholder: "What's on your mind?",
  },

  sync: {
    offline: 'Offline',
    syncing: 'Syncing...',
    pending: 'pending',
    synced: 'Synced',
  },

  errors: {
    generic: 'Something went wrong. Please try again.',
    chartCalculation: 'Could not calculate chart. Please try again.',
    profileGeneration: 'Could not generate profile. Please try again.',
  },
};
