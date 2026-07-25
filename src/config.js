// ============================================
// LMSDoors Centralized Configuration
// Single source of truth for all configurable values
// ============================================

export const CONFIG = {
  // Application metadata
  app: {
    name: 'LMSDoors',
    version: '8.1',
    tagline: 'One Platform for Exams, Admissions & Learning',
    url: 'https://lmsdoors.com',
    support: 'mailto:support@lmsdoors.com',
  },

  // Default student profile (used when state is empty)
  student: {
    defaultName: 'Student',
    defaultAvatar: 'S',
    defaultEmail: '',
    defaultLocation: '',
  },

  // Exam configuration
  exams: {
    targetYear: 2027,
    defaultExam: 'JEE',
    supportedExams: ['JEE', 'NEET', 'SAT', 'AP', 'BITSAT', 'COMEDK', 'VITEEE', 'KCET', 'MHT CET', 'WBJEE', 'KEAM', 'EAMCET'],
    examLabels: {
      jee: 'JEE Main & Advanced',
      neet: 'NEET UG',
      sat: 'SAT',
      ap: 'AP Exams',
      bitsat: 'BITSAT',
      comedk: 'COMEDK',
      viteee: 'VITEEE',
      kcet: 'KCET',
      mhtcet: 'MHT CET',
      wbjee: 'WBJEE',
      keam: 'KEAM',
      eamcet: 'EAMCET',
    },
  },

  // Pricing (INR)
  pricing: {
    currency: 'INR',
    symbol: '₹',
    plans: {
      free: { monthly: 0, annual: 0, label: 'Free' },
      premium: { monthly: 499, annual: 299, label: 'Premium' },
      pro: { monthly: 999, annual: 599, label: 'Pro' },
      elite: { monthly: 1999, annual: 1199, label: 'Elite' },
    },
  },

  // Admissions
  admissions: {
    dasaYear: 2027,
    ciwgYear: 2027,
    applicationYear: '2027-28',
  },

  // Platform limits
  limits: {
    maxSearchHistory: 10,
    maxRecentActivity: 20,
    maxChatHistory: 50,
    maxNotifications: 100,
  },

  // LocalStorage keys (single source of truth)
  storageKeys: {
    theme: 'lmsdoors-theme',
    gamification: 'lmsdoors_gamification',
    studentProfile: 'lmsdoors_student_profile',
    documents: 'lmsdoors_documents',
    collegeBookmarks: 'lmsdoors_college_bookmarks',
    notifications: 'lmsdoors_notifications',
    missions: 'lmsdoors_missions',
    planner: 'lmsdoors_planner',
  },

  // Breadcrumb labels
  breadcrumbs: {
    jee: 'JEE',
    neet: 'NEET',
    sat: 'SAT',
    ap: 'AP',
    bitsat: 'BITSAT',
    comedk: 'COMEDK',
    viteee: 'VITEEE',
    kcet: 'KCET',
    mhtcet: 'MHT CET',
    wbjee: 'WBJEE',
    keam: 'KEAM',
    eamcet: 'EAMCET',
    dasa: 'DASA',
    ciwg: 'CIWG',
    dashboard: 'Dashboard',
    profile: 'Profile',
    settings: 'Settings',
    analytics: 'Analytics',
    missions: 'Missions',
    planner: 'Study Planner',
    'ai-tutor': 'AI Tutor',
    'ai-hub': 'AI Hub',
    'mock-tests': 'Mock Tests',
    'question-bank': 'Question Bank',
    flashcards: 'Flashcards',
    notes: 'Notes',
    courses: 'Courses',
    colleges: 'Colleges',
    predictors: 'Predictors',
    community: 'Community',
    scholarships: 'Scholarships',
    blog: 'Blog',
    membership: 'Membership',
    admin: 'Admin',
    notifications: 'Notifications',
    leaderboard: 'Leaderboard',
    achievements: 'Achievements',
    'mini-games': 'Mini Games',
    'live-classes': 'Live Classes',
    'help-center': 'Help Center',
    referrals: 'Referrals',
    changelog: 'Changelog',
    reports: 'Reports',
    'revision-center': 'Revision Center',
    'career-guidance': 'Career Guidance',
    'study-wrapped': 'Study Wrapped',
  },
};

export default CONFIG;
