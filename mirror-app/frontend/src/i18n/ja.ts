import { TranslationDictionary } from './types';

export const ja: TranslationDictionary = {
  common: {
    back: '← 戻る',
    continue: '続ける',
    logout: 'ログアウト',
    examples: '例',
    quickPicks: 'クイック選択',
    tapToContinue: 'タップして続ける',
    tapToBegin: 'タップして始める',
  },

  onboarding: {
    welcome: {
      line1: 'すべての物語には始まりがあります。',
      line2: '宇宙があなたを初めて息づかせた瞬間。',
      line3: 'あなたの始まりを見つけましょう。',
    },
    date: {
      title: 'あなたの物語はいつ始まりましたか？',
      subtitle: '覚えているとおりに書いてください。',
      placeholder: '1990年3月15日...',
      errorHint: '理解できませんでした。「1990年3月15日」や「1992年春」のように入力してください',
      exampleFormats: ['1990年3月15日', '1988年夏', '1995/08/15', '1992年12月'],
    },
    time: {
      title: '何時頃に生まれましたか？',
      subtitle: 'わかる範囲で。「早朝」「深夜」などでも構いません。',
      placeholder: '午前3時30分、または「夜明け前」...',
      approximate: '（おおよそ）',
      examples: ['午前3時30分', '早朝', '正午頃', '深夜', 'わかりません'],
    },
    place: {
      title: '最初の息を吸った場所は？',
      subtitle: '生まれた都市や町。',
      placeholder: '都市名を入力...',
    },
    reveal: {
      calculating: '星を読んでいます...',
      error: '問題が発生しました。もう一度お試しください。',
      goBack: '← 戻る',
      elementLabel: '元素：',
      beginJournal: '日記を始める',
    },
  },

  auth: {
    appName: 'Mirror',
    welcomeBack: 'おかえりなさい',
    beginJourney: '旅を始めましょう',
    email: 'メールアドレス',
    password: 'パスワード',
    confirmPassword: 'パスワード確認',
    signIn: 'サインイン',
    signingIn: 'サインイン中...',
    createAccount: 'アカウント作成',
    creatingAccount: 'アカウント作成中...',
    noAccount: 'アカウントをお持ちでないですか？',
    signUp: '新規登録',
    hasAccount: 'すでにアカウントをお持ちですか？',
    signInLink: 'サインイン',
    errors: {
      fillAllFields: 'すべての項目を入力してください',
      passwordLength: 'パスワードは8文字以上にしてください',
      passwordMismatch: 'パスワードが一致しません',
    },
  },

  journal: {
    today: '今日',
    yesterday: '昨日',
    viewCalendar: 'カレンダーを見る',
    backToJournal: '日記に戻る',
    entryWritten: '記入済み',
    yourReflection: '― あなたへの振り返り',
    askReflection: '別の振り返りをリクエスト',
    receiveReflection: '振り返りを受け取る',
    reflecting: '考え中...',
  },

  creature: {
    level: 'レベル',
    xp: '経験値',
    element: '元素',
  },

  calendar: {
    weekdays: ['日', '月', '火', '水', '木', '金', '土'],
    months: [
      '1月', '2月', '3月', '4月', '5月', '6月',
      '7月', '8月', '9月', '10月', '11月', '12月'
    ],
  },

  chat: {
    thinking: '考え中...',
    here: 'ここにいます',
    startWhenReady: '準備ができたら始めてください。',
    placeholder: '何を考えていますか？',
  },

  sync: {
    offline: 'オフライン',
    syncing: '同期中...',
    pending: '保留中',
    synced: '同期済み',
  },

  errors: {
    generic: '問題が発生しました。もう一度お試しください。',
    chartCalculation: 'チャートを計算できませんでした。もう一度お試しください。',
    profileGeneration: 'プロフィールを生成できませんでした。もう一度お試しください。',
  },
};
