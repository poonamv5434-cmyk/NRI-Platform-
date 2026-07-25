// ============================================
// LMSDoors Gamification Engine
// Backend-ready architecture: all methods return/modify
// a centralized state object. Swap localStorage calls
// with API calls to migrate to Supabase/Firebase/Postgres.
// ============================================

const STORAGE_KEY = 'lmsdoors_gamification';
const DAY_MS = 86400000;

// ============================================
// DEFAULT STATE — Initial student profile
// ============================================
function createDefaultState() {
  const today = new Date().toISOString().slice(0, 10);
  return {
    version: 1,
    // --- Profile ---
    profile: {
      name: 'Student',
      avatar: 'default',
      avatarColor: '#5B4CFF',
      theme: 'default',
      unlockedAvatars: ['default'],
      unlockedThemes: ['default'],
      hideFromLeaderboard: false,
    },
    // --- XP & Levels ---
    xp: {
      total: 4500,
      todayEarned: 0,
      weekEarned: 0,
      monthEarned: 0,
      history: [], // { date, amount, reason }
      multiplier: 1.0,
      multiplierExpiry: null,
    },
    // --- Streaks ---
    streak: {
      current: 27,
      longest: 45,
      weeklyCount: 6,
      monthlyCount: 22,
      lastActiveDate: today,
      freezesRemaining: 1,
      freezeUsedThisMonth: false,
      freezeResetMonth: new Date().getMonth(),
      calendar: {}, // { '2027-01-15': { studied: true, minutes: 45 } }
    },
    // --- Achievements ---
    achievements: {
      unlocked: ['first_login', 'first_question', 'streak_7', 'level_5'],
      progress: {}, // { achievement_id: { current: 5, target: 10 } }
      recentUnlocks: [], // { id, date }
    },
    // --- Daily Missions ---
    missions: {
      date: today,
      items: [],
      completed: [],
    },
    // --- AI Personalization (V2.0) ---
    onboarding: {
      completed: false,
      exam: 'jee', 
      class: '12th',
      country: 'India',
      targetCollege: '',
      targetRank: 0,
      targetScore: 220, 
      studyHours: 4,
      weakSubjects: ['Physics'],
      strongSubjects: ['Math'],
      preferredTime: 'Night',
      learningStyle: 'MCQs',
      examDate: '2026-05-15'
    },
    dna: {
      bestTime: '10 PM - 12 AM',
      focusDuration: 45,
      healthScore: 85,
      successProbability: 72,
      revisionConsistency: 80,
      averageSpeed: '1.2m/q'
    },
    mistakes: [], 
    lastActivity: null, 
    parentMode: false,
    // --- Weekly Challenges ---
    challenges: {
      weekStart: today,
      items: [],
      progress: {},
    },
    // --- Monthly Challenge ---
    monthlyChallenge: {
      month: new Date().getMonth(),
      target: 1000,
      type: 'questions',
      label: 'Solve 1000 Questions',
      progress: 680,
    },
    // --- Mental Health ---
    mentalHealth: {
      lastCheckDate: null,
      currentMood: null,
      moodHistory: [],
      reducedLoad: false,
    },
    // --- Daily Rewards ---
    dailyRewards: {
      lastClaimDate: null,
      consecutiveDays: 0,
      totalClaimed: 0,
    },
    // --- Weekly Chest ---
    weeklyChest: {
      lastClaimWeek: null,
      available: true,
    },
    // --- Daily Spin ---
    dailySpin: {
      lastSpinDate: null,
      todaySpun: false,
    },
    // --- Study Stats ---
    stats: {
      totalStudyMinutes: 2850,
      totalQuestionsAnswered: 1847,
      totalCorrect: 1340,
      totalMockTests: 23,
      chaptersCompleted: 18,
      subjectsCompleted: 0,
      notesRead: 45,
      flashcardsReviewed: 340,
      gamesPlayed: 12,
      certificatesEarned: 2,
    },
    // --- Seasonal Events ---
    events: {
      active: [],
    },
    // --- Certificates ---
    certificates: [],
    // --- Revision Suggestions ---
    revisionQueue: [],
    // --- Sound ---
    soundEnabled: true,
  };
}

// ============================================
// STATE MANAGEMENT
// ============================================
function deepMerge(target, source) {
  for (const key of Object.keys(source)) {
    if (source[key] instanceof Object && !Array.isArray(source[key]) && source[key] !== null) {
      if (!target[key]) target[key] = {};
      deepMerge(target[key], source[key]);
    } else if (target[key] === undefined) {
      target[key] = source[key];
    }
  }
}

let _state = null;

export function getState() {
  if (!_state) {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      _state = saved ? JSON.parse(saved) : createDefaultState();
      // Ensure new fields exist (deep migration)
      deepMerge(_state, createDefaultState());
    } catch (e) {
      _state = createDefaultState();
    }
    // Run daily checks
    checkDailyReset();
    checkWeeklyReset();
    checkMonthlyReset();
    generateDailyMissions();
    generateWeeklyChallenges();
    checkSeasonalEvents();
  }
  return _state;
}

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(_state));
  } catch (e) {
    console.warn('Storage quota exceeded');
  }
}

// ============================================
// Phase D: Mistake & Revision Logging
// ============================================
export function logMistake(chapterId, type, questionText, correctAns, explanation) {
  if (!_state.mistakes) _state.mistakes = [];
  _state.mistakes.push({
    id: 'm_' + Date.now().toString(36),
    chapterId,
    type,
    questionText,
    correctAns,
    explanation,
    date: new Date().toISOString(),
    retryCount: 0
  });
  saveState();
}

export function addToRevisionQueue(chapterId) {
  if (!_state.revisionQueue) _state.revisionQueue = [];
  const exists = _state.revisionQueue.find(r => r.chapterId === chapterId);
  if (!exists) {
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + 1); // Space 1 day initially
    _state.revisionQueue.push({
      chapterId,
      nextDate: nextDate.toISOString(),
      level: 1
    });
    saveState();
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(_state));
  } catch(e) { console.warn('[LMSDoors] Failed to save gamification state:', e.message); }
}

export function resetState() {
  _state = createDefaultState();
  save();
  return _state;
}

// ============================================
// LEVEL SYSTEM
// ============================================
export const LEVELS = [
  { level: 1, name: 'Starter', xpRequired: 0, icon: '🌱' },
  { level: 2, name: 'Beginner', xpRequired: 100, icon: '📖' },
  { level: 3, name: 'Novice', xpRequired: 300, icon: '✏️' },
  { level: 5, name: 'Explorer', xpRequired: 800, icon: '🧭' },
  { level: 7, name: 'Apprentice', xpRequired: 1500, icon: '🔬' },
  { level: 10, name: 'Learner', xpRequired: 3000, icon: '📚' },
  { level: 15, name: 'Achiever', xpRequired: 6000, icon: '🎯' },
  { level: 20, name: 'Warrior', xpRequired: 10000, icon: '⚔️' },
  { level: 25, name: 'Champion', xpRequired: 16000, icon: '🏅' },
  { level: 30, name: 'Expert', xpRequired: 24000, icon: '💎' },
  { level: 35, name: 'Scholar', xpRequired: 35000, icon: '🎓' },
  { level: 40, name: 'Prodigy', xpRequired: 50000, icon: '🌟' },
  { level: 50, name: 'Master', xpRequired: 75000, icon: '👑' },
  { level: 60, name: 'Grandmaster', xpRequired: 110000, icon: '🔥' },
  { level: 75, name: 'AIR Hunter', xpRequired: 160000, icon: '🚀' },
  { level: 100, name: 'JEE Legend', xpRequired: 250000, icon: '🏆' },
];

export function getLevel(xp) {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.xpRequired) current = lvl;
    else break;
  }
  return current;
}

export function getNextLevel(xp) {
  for (const lvl of LEVELS) {
    if (xp < lvl.xpRequired) return lvl;
  }
  return null; // Max level
}

export function getLevelProgress(xp) {
  const current = getLevel(xp);
  const next = getNextLevel(xp);
  if (!next) return { level: current, next: null, progress: 1, xpInLevel: 0, xpNeeded: 0 };
  const xpInLevel = xp - current.xpRequired;
  const xpNeeded = next.xpRequired - current.xpRequired;
  return {
    level: current,
    next,
    progress: Math.min(xpInLevel / xpNeeded, 1),
    xpInLevel,
    xpNeeded,
  };
}

// ============================================
// XP SYSTEM
// ============================================
export const XP_REWARDS = {
  read_notes: { xp: 10, label: 'Read Notes' },
  complete_flashcards: { xp: 15, label: 'Complete Flashcards' },
  solve_mcq: { xp: 5, label: 'Solve MCQ' },
  solve_mcq_correct: { xp: 25, label: 'Correct Answer' },
  complete_pyq: { xp: 8, label: 'Complete PYQ' },
  finish_mock_test: { xp: 100, label: 'Finish Mock Test' },
  complete_chapter: { xp: 250, label: 'Complete Chapter' },
  complete_subject: { xp: 1000, label: 'Complete Subject' },
  daily_login: { xp: 20, label: 'Daily Login' },
  daily_mission: { xp: 50, label: 'Daily Mission' },
  weekly_challenge: { xp: 200, label: 'Weekly Challenge' },
  monthly_challenge: { xp: 500, label: 'Monthly Challenge' },
  game_complete: { xp: 30, label: 'Game Complete' },
  game_perfect: { xp: 75, label: 'Perfect Game' },
  spin_wheel: { xp: 0, label: 'Spin Wheel' }, // Variable
  weekly_chest: { xp: 100, label: 'Weekly Chest' },
  streak_bonus: { xp: 10, label: 'Streak Bonus' },
};

export function addXP(amount, reason = 'activity') {
  const state = getState();
  const prevLevel = getLevel(state.xp.total);
  const multiplied = Math.round(amount * state.xp.multiplier);
  
  state.xp.total += multiplied;
  state.xp.todayEarned += multiplied;
  state.xp.weekEarned += multiplied;
  state.xp.monthEarned += multiplied;
  state.xp.history.push({
    date: new Date().toISOString(),
    amount: multiplied,
    reason,
  });
  // Keep only last 100 history entries
  if (state.xp.history.length > 100) state.xp.history = state.xp.history.slice(-100);
  
  const newLevel = getLevel(state.xp.total);
  const leveledUp = newLevel.level > prevLevel.level;
  
  // Update streak
  recordActivity();
  
  save();
  
  return {
    xpGained: multiplied,
    totalXP: state.xp.total,
    leveledUp,
    newLevel: leveledUp ? newLevel : null,
    prevLevel,
  };
}

// ============================================
// STREAK SYSTEM
// ============================================
function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(dateStr1, dateStr2) {
  const d1 = new Date(dateStr1);
  const d2 = new Date(dateStr2);
  return Math.floor(Math.abs(d2 - d1) / DAY_MS);
}

export function recordActivity() {
  const state = getState();
  const today = getToday();
  
  if (state.streak.lastActiveDate === today) return; // Already recorded today
  
  const daysSinceLast = state.streak.lastActiveDate
    ? daysBetween(state.streak.lastActiveDate, today)
    : 0;
  
  if (daysSinceLast <= 1) {
    // Consecutive day
    state.streak.current++;
  } else if (daysSinceLast === 2 && state.streak.freezesRemaining > 0) {
    // Missed 1 day, use freeze
    state.streak.freezesRemaining--;
    state.streak.freezeUsedThisMonth = true;
    state.streak.current++; // Continue streak
  } else if (daysSinceLast > 1) {
    // Streak broken — but be gentle
    state.streak.current = 1;
  }
  
  if (state.streak.current > state.streak.longest) {
    state.streak.longest = state.streak.current;
  }
  
  // Update calendar
  if (!state.streak.calendar[today]) {
    state.streak.calendar[today] = { studied: true, minutes: 0 };
  }
  state.streak.calendar[today].studied = true;
  
  state.streak.lastActiveDate = today;
  state.streak.weeklyCount = countWeekActivity(state);
  state.streak.monthlyCount = countMonthActivity(state);
  
  // Check streak achievements
  checkStreakAchievements(state);
  
  save();
}

function countWeekActivity(state) {
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  let count = 0;
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    if (state.streak.calendar[key]?.studied) count++;
  }
  return count;
}

function countMonthActivity(state) {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  let count = 0;
  for (let d = 1; d <= 31; d++) {
    const date = new Date(year, month, d);
    if (date.getMonth() !== month) break;
    const key = date.toISOString().slice(0, 10);
    if (state.streak.calendar[key]?.studied) count++;
  }
  return count;
}

export function useStreakFreeze() {
  const state = getState();
  if (state.streak.freezesRemaining > 0) {
    state.streak.freezesRemaining--;
    save();
    return true;
  }
  return false;
}

export function getStreakCalendarData(months = 12) {
  const state = getState();
  const data = [];
  const now = new Date();
  for (let i = months * 30; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const entry = state.streak.calendar[key];
    data.push({
      date: key,
      day: d.getDay(),
      studied: entry?.studied || false,
      minutes: entry?.minutes || 0,
    });
  }
  return data;
}

// ============================================
// ACHIEVEMENTS
// ============================================
export const ACHIEVEMENT_DEFS = [
  // Study
  { id: 'first_login', name: 'Welcome Aboard', desc: 'Log in for the first time', icon: '🎉', cat: 'General', xp: 50 },
  { id: 'first_question', name: 'First Steps', desc: 'Answer your first question', icon: '✅', cat: 'Study', xp: 25 },
  { id: 'questions_100', name: 'Century', desc: 'Answer 100 questions', icon: '💯', cat: 'Study', xp: 100, target: 100, stat: 'totalQuestionsAnswered' },
  { id: 'questions_500', name: 'Half K', desc: 'Answer 500 questions', icon: '📊', cat: 'Study', xp: 250, target: 500, stat: 'totalQuestionsAnswered' },
  { id: 'questions_1000', name: 'Thousand Solver', desc: 'Answer 1000 questions', icon: '🏅', cat: 'Study', xp: 500, target: 1000, stat: 'totalQuestionsAnswered' },
  { id: 'questions_5000', name: 'Question Machine', desc: 'Answer 5000 questions', icon: '⚡', cat: 'Study', xp: 1000, target: 5000, stat: 'totalQuestionsAnswered' },
  // Streaks
  { id: 'streak_3', name: 'Getting Started', desc: '3-day study streak', icon: '🔥', cat: 'Streaks', xp: 30, target: 3 },
  { id: 'streak_7', name: 'One Week Strong', desc: '7-day study streak', icon: '🔥', cat: 'Streaks', xp: 75, target: 7 },
  { id: 'streak_14', name: 'Two Weeks!', desc: '14-day study streak', icon: '🔥', cat: 'Streaks', xp: 150, target: 14 },
  { id: 'streak_30', name: 'Monthly Champion', desc: '30-day study streak', icon: '🏆', cat: 'Streaks', xp: 300, target: 30 },
  { id: 'streak_60', name: 'Iron Will', desc: '60-day study streak', icon: '💪', cat: 'Streaks', xp: 500, target: 60 },
  { id: 'streak_100', name: 'Consistency Legend', desc: '100-day study streak', icon: '👑', cat: 'Streaks', xp: 1000, target: 100 },
  // Subjects
  { id: 'physics_master', name: 'Physics Master', desc: 'Complete all Physics chapters', icon: '⚛️', cat: 'Subjects', xp: 1000 },
  { id: 'chemistry_champion', name: 'Chemistry Champion', desc: 'Complete all Chemistry chapters', icon: '🧪', cat: 'Subjects', xp: 1000 },
  { id: 'math_wizard', name: 'Math Wizard', desc: 'Complete all Math chapters', icon: '📐', cat: 'Subjects', xp: 1000 },
  { id: 'biology_genius', name: 'Biology Genius', desc: 'Complete all Biology chapters', icon: '🧬', cat: 'Subjects', xp: 1000 },
  // Tests
  { id: 'mock_5', name: 'Test Taker', desc: 'Complete 5 mock tests', icon: '📝', cat: 'Tests', xp: 100, target: 5, stat: 'totalMockTests' },
  { id: 'mock_25', name: 'Mock Test Hero', desc: 'Complete 25 mock tests', icon: '⚡', cat: 'Tests', xp: 500, target: 25, stat: 'totalMockTests' },
  { id: 'mock_perfect', name: 'Perfect Score', desc: 'Get 100% on a mock test', icon: '🎯', cat: 'Tests', xp: 500 },
  // Games
  { id: 'games_10', name: 'Game On', desc: 'Play 10 mini-games', icon: '🎮', cat: 'Games', xp: 100, target: 10, stat: 'gamesPlayed' },
  { id: 'games_50', name: 'Gamer Scholar', desc: 'Play 50 mini-games', icon: '🕹️', cat: 'Games', xp: 500, target: 50, stat: 'gamesPlayed' },
  // Special
  { id: 'revision_king', name: 'Revision King', desc: 'Review 500 flashcards', icon: '📚', cat: 'Special', xp: 250, target: 500, stat: 'flashcardsReviewed' },
  { id: 'pyq_slayer', name: 'PYQ Slayer', desc: 'Solve 200 PYQs', icon: '🎯', cat: 'Special', xp: 300, target: 200 },
  { id: 'air_dreamer', name: 'AIR Dreamer', desc: 'Reach Level 50', icon: '🏆', cat: 'Special', xp: 2000 },
  { id: 'night_owl', name: 'Night Owl', desc: 'Study after midnight', icon: '🦉', cat: 'Special', xp: 50 },
  { id: 'early_bird', name: 'Early Bird', desc: 'Study before 6 AM', icon: '🐦', cat: 'Special', xp: 50 },
  { id: 'chapter_10', name: 'Chapter Cruncher', desc: 'Complete 10 chapters', icon: '📖', cat: 'Study', xp: 200, target: 10, stat: 'chaptersCompleted' },
  { id: 'study_100h', name: 'Century Hours', desc: 'Study for 100 hours', icon: '⏰', cat: 'Study', xp: 500, target: 6000, stat: 'totalStudyMinutes' },
];

export function unlockAchievement(id) {
  const state = getState();
  if (state.achievements.unlocked.includes(id)) return null;
  
  const def = ACHIEVEMENT_DEFS.find(a => a.id === id);
  if (!def) return null;
  
  state.achievements.unlocked.push(id);
  state.achievements.recentUnlocks.unshift({ id, date: new Date().toISOString() });
  if (state.achievements.recentUnlocks.length > 20) {
    state.achievements.recentUnlocks = state.achievements.recentUnlocks.slice(0, 20);
  }
  
  // Award XP
  if (def.xp) {
    state.xp.total += def.xp;
    state.xp.todayEarned += def.xp;
  }
  
  save();
  return def;
}

export function checkStatAchievements() {
  const state = getState();
  const results = [];
  for (const def of ACHIEVEMENT_DEFS) {
    if (def.stat && def.target && !state.achievements.unlocked.includes(def.id)) {
      const current = state.stats[def.stat] || 0;
      state.achievements.progress[def.id] = { current, target: def.target };
      if (current >= def.target) {
        const unlocked = unlockAchievement(def.id);
        if (unlocked) results.push(unlocked);
      }
    }
  }
  return results;
}

function checkStreakAchievements(state) {
  const streakDefs = ACHIEVEMENT_DEFS.filter(a => a.cat === 'Streaks' && a.target);
  for (const def of streakDefs) {
    if (!state.achievements.unlocked.includes(def.id) && state.streak.current >= def.target) {
      state.achievements.unlocked.push(def.id);
      state.achievements.recentUnlocks.unshift({ id: def.id, date: new Date().toISOString() });
      if (def.xp) state.xp.total += def.xp;
    }
  }
}

export function getAchievementProgress(id) {
  const state = getState();
  return state.achievements.progress[id] || null;
}

export function isAchievementUnlocked(id) {
  return getState().achievements.unlocked.includes(id);
}

// ============================================
// DAILY MISSIONS
// ============================================
const MISSION_POOL = [
  { id: 'read_chapter', label: 'Read 1 chapter of notes', icon: '📖', xp: 50, target: 1 },
  { id: 'solve_25_mcq', label: 'Solve 25 MCQs', icon: '❓', xp: 75, target: 25 },
  { id: 'solve_10_pyq', label: 'Solve 10 PYQs', icon: '📋', xp: 60, target: 10 },
  { id: 'revise_flashcards', label: 'Review 20 flashcards', icon: '🃏', xp: 40, target: 20 },
  { id: 'mock_test', label: 'Complete 1 mock test', icon: '📝', xp: 100, target: 1 },
  { id: 'study_30min', label: 'Study for 30 minutes', icon: '⏱️', xp: 50, target: 30 },
  { id: 'play_game', label: 'Play 1 mini-game', icon: '🎮', xp: 30, target: 1 },
  { id: 'formula_review', label: 'Review formula sheet', icon: '📐', xp: 35, target: 1 },
  { id: 'solve_50_mcq', label: 'Solve 50 MCQs', icon: '🎯', xp: 120, target: 50 },
  { id: 'chapter_complete', label: 'Complete a full chapter', icon: '✅', xp: 100, target: 1 },
];

function generateDailyMissions() {
  const state = getState();
  const today = getToday();
  if (state.missions.date === today && state.missions.items.length > 0) return;
  
  // Pick 4 random missions
  const shuffled = [...MISSION_POOL].sort(() => Math.random() - 0.5);
  state.missions.items = shuffled.slice(0, 4).map(m => ({
    ...m,
    progress: 0,
    completed: false,
  }));
  state.missions.date = today;
  state.missions.completed = [];
  save();
}

export function getDailyMissions() {
  const state = getState();
  generateDailyMissions();
  return state.missions.items;
}

export function completeMission(missionId) {
  const state = getState();
  const mission = state.missions.items.find(m => m.id === missionId);
  if (!mission || mission.completed) return null;
  
  mission.completed = true;
  mission.progress = mission.target;
  state.missions.completed.push(missionId);
  
  save();
  return mission;
}

export function updateMissionProgress(missionId, amount) {
  const state = getState();
  const mission = state.missions.items.find(m => m.id === missionId);
  if (!mission || mission.completed) return;
  
  mission.progress = Math.min(mission.progress + amount, mission.target);
  if (mission.progress >= mission.target) {
    mission.completed = true;
    state.missions.completed.push(missionId);
  }
  save();
}

// ============================================
// WEEKLY CHALLENGES
// ============================================
const CHALLENGE_POOL = [
  { id: 'wk_5_chapters', label: 'Complete 5 Chapters', icon: '📖', xp: 200, target: 5 },
  { id: 'wk_500_mcq', label: 'Solve 500 MCQs', icon: '❓', xp: 300, target: 500 },
  { id: 'wk_3_mocks', label: 'Finish 3 Mock Tests', icon: '📝', xp: 250, target: 3 },
  { id: 'wk_bio_revision', label: 'Complete Biology Revision', icon: '🧬', xp: 200, target: 1 },
  { id: 'wk_streak_7', label: 'Maintain 7-day streak', icon: '🔥', xp: 150, target: 7 },
  { id: 'wk_5_games', label: 'Play 5 Mini-Games', icon: '🎮', xp: 100, target: 5 },
  { id: 'wk_100_flash', label: 'Review 100 Flashcards', icon: '🃏', xp: 150, target: 100 },
  { id: 'wk_study_10h', label: 'Study 10 Hours', icon: '⏱️', xp: 250, target: 600 },
];

function generateWeeklyChallenges() {
  const state = getState();
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  const weekKey = weekStart.toISOString().slice(0, 10);
  
  if (state.challenges.weekStart === weekKey && state.challenges.items.length > 0) return;
  
  const shuffled = [...CHALLENGE_POOL].sort(() => Math.random() - 0.5);
  state.challenges.items = shuffled.slice(0, 4).map(c => ({
    ...c,
    progress: 0,
    completed: false,
  }));
  state.challenges.weekStart = weekKey;
  state.challenges.progress = {};
  save();
}

export function getWeeklyChallenges() {
  const state = getState();
  generateWeeklyChallenges();
  return state.challenges.items;
}

export function updateChallengeProgress(challengeId, amount) {
  const state = getState();
  const challenge = state.challenges.items.find(c => c.id === challengeId);
  if (!challenge || challenge.completed) return;
  
  challenge.progress = Math.min(challenge.progress + amount, challenge.target);
  if (challenge.progress >= challenge.target) {
    challenge.completed = true;
  }
  save();
}

// ============================================
// DAILY REWARDS
// ============================================
export function claimDailyReward() {
  const state = getState();
  const today = getToday();
  if (state.dailyRewards.lastClaimDate === today) return null;
  
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const wasYesterday = state.dailyRewards.lastClaimDate === yesterday.toISOString().slice(0, 10);
  
  state.dailyRewards.consecutiveDays = wasYesterday ? state.dailyRewards.consecutiveDays + 1 : 1;
  state.dailyRewards.lastClaimDate = today;
  state.dailyRewards.totalClaimed++;
  
  // Rewards scale with consecutive days
  const day = state.dailyRewards.consecutiveDays;
  const rewards = [
    { day: 1, xp: 20, label: 'Day 1 — 20 XP' },
    { day: 2, xp: 30, label: 'Day 2 — 30 XP' },
    { day: 3, xp: 40, label: 'Day 3 — 40 XP' },
    { day: 4, xp: 50, label: 'Day 4 — 50 XP' },
    { day: 5, xp: 75, label: 'Day 5 — 75 XP' },
    { day: 6, xp: 100, label: 'Day 6 — 100 XP' },
    { day: 7, xp: 200, label: 'Day 7 — 200 XP + Bonus Badge!' },
  ];
  const reward = rewards[Math.min(day, 7) - 1];
  
  state.xp.total += reward.xp;
  state.xp.todayEarned += reward.xp;
  save();
  
  return { ...reward, consecutiveDays: day };
}

export function canClaimDailyReward() {
  return getState().dailyRewards.lastClaimDate !== getToday();
}

// ============================================
// WEEKLY CHEST
// ============================================
export function openWeeklyChest() {
  const state = getState();
  const now = new Date();
  const weekNum = Math.floor(now.getTime() / (7 * DAY_MS));
  
  if (state.weeklyChest.lastClaimWeek === weekNum) return null;
  
  state.weeklyChest.lastClaimWeek = weekNum;
  state.weeklyChest.available = false;
  
  // Random reward
  const rewards = [
    { type: 'xp', amount: 100, label: '100 Bonus XP' },
    { type: 'xp', amount: 200, label: '200 Bonus XP' },
    { type: 'xp', amount: 500, label: '500 Bonus XP!' },
    { type: 'multiplier', amount: 1.5, duration: 3600000, label: '1.5x XP for 1 hour' },
    { type: 'multiplier', amount: 2.0, duration: 1800000, label: '2x XP for 30 minutes!' },
    { type: 'freeze', amount: 1, label: 'Extra Streak Freeze' },
  ];
  const reward = rewards[Math.floor(Math.random() * rewards.length)];
  
  if (reward.type === 'xp') {
    state.xp.total += reward.amount;
    state.xp.todayEarned += reward.amount;
  } else if (reward.type === 'multiplier') {
    state.xp.multiplier = reward.amount;
    state.xp.multiplierExpiry = Date.now() + reward.duration;
  } else if (reward.type === 'freeze') {
    state.streak.freezesRemaining += reward.amount;
  }
  
  save();
  return reward;
}

export function isWeeklyChestAvailable() {
  const state = getState();
  const weekNum = Math.floor(Date.now() / (7 * DAY_MS));
  return state.weeklyChest.lastClaimWeek !== weekNum;
}

// ============================================
// DAILY SPIN WHEEL
// ============================================
export function spinWheel() {
  const state = getState();
  const today = getToday();
  if (state.dailySpin.lastSpinDate === today) return null;
  
  state.dailySpin.lastSpinDate = today;
  state.dailySpin.todaySpun = true;
  
  const prizes = [
    { label: '10 XP', xp: 10, color: '#5B4CFF' },
    { label: '25 XP', xp: 25, color: '#10B981' },
    { label: '50 XP', xp: 50, color: '#F59E0B' },
    { label: '100 XP', xp: 100, color: '#EF4444' },
    { label: '2x XP (30m)', xp: 0, multiplier: 2, duration: 1800000, color: '#8B5CF6' },
    { label: 'Streak Freeze', xp: 0, freeze: true, color: '#3B82F6' },
    { label: '200 XP!', xp: 200, color: '#EC4899' },
    { label: '15 XP', xp: 15, color: '#06B6D4' },
  ];
  
  const idx = Math.floor(Math.random() * prizes.length);
  const prize = prizes[idx];
  
  if (prize.xp) {
    state.xp.total += prize.xp;
    state.xp.todayEarned += prize.xp;
  }
  if (prize.multiplier) {
    state.xp.multiplier = prize.multiplier;
    state.xp.multiplierExpiry = Date.now() + prize.duration;
  }
  if (prize.freeze) {
    state.streak.freezesRemaining++;
  }
  
  save();
  return { ...prize, index: idx, total: prizes.length };
}

export function canSpin() {
  return getState().dailySpin.lastSpinDate !== getToday();
}

// ============================================
// MONTHLY CHALLENGE
// ============================================
export function getMonthlyChallenge() {
  const state = getState();
  checkMonthlyReset();
  return state.monthlyChallenge;
}

export function updateMonthlyProgress(amount) {
  const state = getState();
  state.monthlyChallenge.progress = Math.min(
    state.monthlyChallenge.progress + amount,
    state.monthlyChallenge.target
  );
  save();
}

// ============================================
// MENTAL HEALTH
// ============================================
export function shouldShowMoodCheck() {
  const state = getState();
  if (!state.mentalHealth.lastCheckDate) return true;
  return daysBetween(state.mentalHealth.lastCheckDate, getToday()) >= 7;
}

export function recordMood(mood) {
  const state = getState();
  state.mentalHealth.currentMood = mood;
  state.mentalHealth.lastCheckDate = getToday();
  state.mentalHealth.moodHistory.push({ date: getToday(), mood });
  
  // Adjust load based on mood
  state.mentalHealth.reducedLoad = ['stressed', 'burnt_out'].includes(mood);
  
  save();
  return getMoodResponse(mood);
}

function getMoodResponse(mood) {
  const responses = {
    confident: { message: "You're on fire! Keep up the amazing work! 🔥", loadAdjust: 'normal' },
    good: { message: "Great to hear! Let's make today productive! 💪", loadAdjust: 'normal' },
    average: { message: "Every step counts. Let's take it one topic at a time. 📚", loadAdjust: 'normal' },
    stressed: { message: "It's okay to feel stressed. Let's do some light revision today. 🌿", loadAdjust: 'reduced' },
    burnt_out: { message: "You deserve a break. Let's do just 10 easy flashcards today. 💙", loadAdjust: 'minimal' },
  };
  return responses[mood] || responses.average;
}

export function getMentalHealthStatus() {
  return getState().mentalHealth;
}

// ============================================
// AI STUDY BUDDY MESSAGES
// ============================================
export function getAIBuddyMessage() {
  const state = getState();
  const streak = state.streak.current;
  const today = state.xp.todayEarned;
  const total = state.stats.totalQuestionsAnswered;
  const daysSince = state.streak.lastActiveDate
    ? daysBetween(state.streak.lastActiveDate, getToday())
    : 0;
  
  // Return after absence
  if (daysSince > 3) {
    return {
      message: "Welcome back! 🎉 We missed you. Let's restart with one small topic today.",
      type: 'welcome_back',
      icon: '👋',
    };
  }
  if (daysSince > 1) {
    return {
      message: "Hey! Don't worry about missing a day. Let's get back on track! 💪",
      type: 'gentle_return',
      icon: '🤗',
    };
  }
  
  // Active student messages
  if (today > 200) {
    return {
      message: `Wow! You've earned ${today} XP today! You're absolutely crushing it! 🚀`,
      type: 'high_performer',
      icon: '🌟',
    };
  }
  if (streak >= 30) {
    return {
      message: `${streak}-day streak! You're building incredible habits. JEE toppers are built like this! 🏆`,
      type: 'streak_praise',
      icon: '🔥',
    };
  }
  if (streak >= 7) {
    return {
      message: `${streak} days strong! Consistency is your superpower. Keep going! 💪`,
      type: 'streak_encourage',
      icon: '🔥',
    };
  }
  if (total > 1500) {
    return {
      message: `You've solved ${total.toLocaleString()} questions! You're way ahead of most students. 📊`,
      type: 'progress',
      icon: '📈',
    };
  }
  
  // Default encouraging messages
  const defaults = [
    { message: "Today is a great day to learn something new! 🌟", icon: '📚' },
    { message: "Small progress is still progress. Let's go! 🎯", icon: '🎯' },
    { message: "Your future self will thank you for studying today. 💡", icon: '💡' },
    { message: "One topic at a time. You've got this! 💪", icon: '✨' },
  ];
  return { ...defaults[Math.floor(Math.random() * defaults.length)], type: 'default' };
}

// ============================================
// SEASONAL EVENTS
// ============================================
function checkSeasonalEvents() {
  const state = getState();
  const now = new Date();
  const month = now.getMonth();
  const day = now.getDate();
  
  state.events.active = [];
  
  // JEE Main — typically January
  if (month === 0) {
    const daysUntil = Math.max(0, 28 - day);
    state.events.active.push({
      id: 'jee_main_countdown',
      name: 'JEE Main Countdown',
      icon: '⚛️',
      daysLeft: daysUntil,
      xpMultiplier: 1.5,
      label: `${daysUntil} days to JEE Main — 1.5x XP on Physics & Math!`,
    });
  }
  
  // NEET — typically May
  if (month === 4) {
    const daysUntil = Math.max(0, 15 - day);
    state.events.active.push({
      id: 'neet_countdown',
      name: 'NEET Countdown',
      icon: '🧬',
      daysLeft: daysUntil,
      xpMultiplier: 1.5,
      label: `${daysUntil} days to NEET — 1.5x XP on Biology!`,
    });
  }
  
  // Weekend XP Boost
  if (now.getDay() === 0 || now.getDay() === 6) {
    state.events.active.push({
      id: 'weekend_boost',
      name: 'Weekend XP Boost',
      icon: '🎉',
      xpMultiplier: 1.25,
      label: 'Weekend Boost — 1.25x XP on all activities!',
    });
  }
  
  save();
}

export function getActiveEvents() {
  return getState().events.active;
}

// ============================================
// CERTIFICATES
// ============================================
export function awardCertificate(type, title, detail) {
  const state = getState();
  state.certificates.push({
    id: `cert_${Date.now()}`,
    type,
    title,
    detail,
    date: new Date().toISOString(),
  });
  state.stats.certificatesEarned++;
  save();
}

export function getCertificates() {
  return getState().certificates;
}

// ============================================
// AVATAR & THEMES
// ============================================
export function setAvatar(avatarId) {
  const state = getState();
  if (state.profile.unlockedAvatars.includes(avatarId)) {
    state.profile.avatar = avatarId;
    save();
    return true;
  }
  return false;
}

export function unlockAvatar(avatarId) {
  const state = getState();
  if (!state.profile.unlockedAvatars.includes(avatarId)) {
    state.profile.unlockedAvatars.push(avatarId);
    save();
  }
}

export function setTheme(themeId) {
  const state = getState();
  if (state.profile.unlockedThemes.includes(themeId)) {
    state.profile.theme = themeId;
    save();
    return true;
  }
  return false;
}

export function unlockTheme(themeId) {
  const state = getState();
  if (!state.profile.unlockedThemes.includes(themeId)) {
    state.profile.unlockedThemes.push(themeId);
    save();
  }
}

// ============================================
// REVISION SUGGESTIONS
// ============================================
export function getRevisionSuggestions() {
  // Smart suggestions based on weak areas (simulated)
  return [
    { topic: 'Thermodynamics', subject: 'Physics', reason: 'Scored 45% in last test', priority: 'high' },
    { topic: 'Organic Reactions', subject: 'Chemistry', reason: 'Not revised in 2 weeks', priority: 'medium' },
    { topic: 'Integral Calculus', subject: 'Mathematics', reason: '3 mistakes in PYQs', priority: 'high' },
    { topic: 'Genetics', subject: 'Biology', reason: 'Flashcards due for review', priority: 'low' },
  ];
}

// ============================================
// LEADERBOARD (Simulated)
// ============================================
const SIMULATED_STUDENTS = [
  { name: 'Aarav Patel', xp: 18500, level: 25, streak: 45, avatar: '🧑‍💻' },
  { name: 'Priya Singh', xp: 16200, level: 22, streak: 38, avatar: '👩‍🔬' },
  { name: 'Rohan Gupta', xp: 15800, level: 21, streak: 32, avatar: '🧑‍🎓' },
  { name: 'Ananya Sharma', xp: 14500, level: 20, streak: 28, avatar: '👩‍💻' },
  { name: 'Vikram Reddy', xp: 13200, level: 18, streak: 25, avatar: '🧑‍🔬' },
  { name: 'Neha Agarwal', xp: 12800, level: 17, streak: 22, avatar: '👩‍🎓' },
  { name: 'Arjun Iyer', xp: 11500, level: 16, streak: 20, avatar: '🧑‍💻' },
  { name: 'Kavita Nair', xp: 10200, level: 15, streak: 18, avatar: '👩‍🔬' },
  { name: 'Siddharth Joshi', xp: 9800, level: 14, streak: 15, avatar: '🧑‍🎓' },
  { name: 'Meera Desai', xp: 8500, level: 12, streak: 12, avatar: '👩‍💻' },
  { name: 'Rahul Verma', xp: 7200, level: 10, streak: 10, avatar: '🧑‍🔬' },
  { name: 'Ishita Kapoor', xp: 6800, level: 9, streak: 8, avatar: '👩‍🎓' },
  { name: 'Aditya Malhotra', xp: 5500, level: 8, streak: 6, avatar: '🧑‍💻' },
  { name: 'Shreya Menon', xp: 4200, level: 7, streak: 5, avatar: '👩‍🔬' },
  { name: 'Karthik Rajan', xp: 3800, level: 6, streak: 4, avatar: '🧑‍🎓' },
];

export function getLeaderboard(scope = 'weekly') {
  const state = getState();
  const me = {
    name: state.profile.name,
    xp: state.xp.total,
    level: getLevel(state.xp.total).level,
    streak: state.streak.current,
    avatar: '⭐',
    isMe: true,
  };
  
  let students = [...SIMULATED_STUDENTS, me];
  
  // Vary data by scope
  if (scope === 'daily') {
    students = students.map(s => ({ ...s, xp: Math.floor(s.xp * 0.01 + Math.random() * 50) }));
  } else if (scope === 'weekly') {
    students = students.map(s => ({ ...s, xp: Math.floor(s.xp * 0.1 + Math.random() * 200) }));
  } else if (scope === 'monthly') {
    students = students.map(s => ({ ...s, xp: Math.floor(s.xp * 0.4 + Math.random() * 500) }));
  }
  
  // Sort by XP descending
  students.sort((a, b) => b.xp - a.xp);
  
  // Add rank
  students.forEach((s, i) => s.rank = i + 1);
  
  return students;
}

// ============================================
// SOUND EFFECTS (Web Audio API stubs)
// ============================================
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    // Only create AudioContext after user interaction (browser autoplay policy)
    if (typeof AudioContext !== 'undefined' || typeof webkitAudioContext !== 'undefined') {
      try {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      } catch(e) {
        console.warn('[LMSDoors] AudioContext not available:', e.message);
      }
    }
  }
  return audioCtx;
}

export function playSound(type) {
  if (!getState().soundEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  gain.gain.value = 0.1;
  
  switch (type) {
    case 'xp':
      osc.frequency.value = 880;
      osc.type = 'sine';
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.2);
      break;
    case 'levelup':
      osc.frequency.value = 523;
      osc.type = 'sine';
      gain.gain.value = 0.15;
      osc.start(ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1046, ctx.currentTime + 0.3);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
      osc.stop(ctx.currentTime + 0.5);
      break;
    case 'achievement':
      osc.frequency.value = 660;
      osc.type = 'triangle';
      gain.gain.value = 0.12;
      osc.start(ctx.currentTime);
      osc.frequency.setValueAtTime(880, ctx.currentTime + 0.1);
      osc.frequency.setValueAtTime(1100, ctx.currentTime + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
      osc.stop(ctx.currentTime + 0.4);
      break;
    case 'correct':
      osc.frequency.value = 600;
      osc.type = 'sine';
      gain.gain.value = 0.08;
      osc.start(ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.stop(ctx.currentTime + 0.15);
      break;
    case 'wrong':
      osc.frequency.value = 200;
      osc.type = 'square';
      gain.gain.value = 0.06;
      osc.start(ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
      osc.stop(ctx.currentTime + 0.2);
      break;
    case 'click':
      osc.frequency.value = 1200;
      osc.type = 'sine';
      gain.gain.value = 0.04;
      osc.start(ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
      osc.stop(ctx.currentTime + 0.05);
      break;
    case 'spin':
      osc.frequency.value = 400;
      osc.type = 'sine';
      gain.gain.value = 0.06;
      osc.start(ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.8);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1);
      osc.stop(ctx.currentTime + 1);
      break;
  }
}

export function toggleSound() {
  const state = getState();
  state.soundEnabled = !state.soundEnabled;
  save();
  return state.soundEnabled;
}

export function isSoundEnabled() {
  return getState().soundEnabled;
}

// ============================================
// STAT HELPERS
// ============================================
export function incrementStat(key, amount = 1) {
  const state = getState();
  if (state.stats[key] !== undefined) {
    state.stats[key] += amount;
    save();
    checkStatAchievements();
  }
}

export function getStats() {
  return getState().stats;
}

export function getProfile() {
  return getState().profile;
}

// ============================================
// DAILY / WEEKLY / MONTHLY RESETS
// ============================================
function checkDailyReset() {
  const state = _state;
  const today = getToday();
  if (state.missions.date !== today) {
    state.xp.todayEarned = 0;
    state.dailySpin.todaySpun = false;
  }
  // Check XP multiplier expiry
  if (state.xp.multiplierExpiry && Date.now() > state.xp.multiplierExpiry) {
    state.xp.multiplier = 1.0;
    state.xp.multiplierExpiry = null;
  }
}

function checkWeeklyReset() {
  const state = _state;
  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  const weekKey = weekStart.toISOString().slice(0, 10);
  
  if (state.challenges.weekStart !== weekKey) {
    state.xp.weekEarned = 0;
    state.weeklyChest.available = true;
  }
}

function checkMonthlyReset() {
  const state = _state;
  const currentMonth = new Date().getMonth();
  
  if (state.monthlyChallenge.month !== currentMonth) {
    state.xp.monthEarned = 0;
    state.monthlyChallenge.month = currentMonth;
    state.monthlyChallenge.progress = 0;
    
    // Reset streak freeze
    if (state.streak.freezeResetMonth !== currentMonth) {
      state.streak.freezesRemaining = 1;
      state.streak.freezeUsedThisMonth = false;
      state.streak.freezeResetMonth = currentMonth;
    }
  }
}

// ============================================
// POPULATE CALENDAR WITH SAMPLE DATA
// ============================================
(function populateSampleCalendar() {
  // Only run on first load (no calendar data)
  const state = createDefaultState();
  if (Object.keys(state.streak.calendar).length > 5) return;
  
  const now = new Date();
  // Fill last 90 days with random study data
  for (let i = 90; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const studied = Math.random() > 0.2; // 80% chance studied
    if (studied) {
      state.streak.calendar[key] = {
        studied: true,
        minutes: Math.floor(Math.random() * 120) + 15,
      };
    }
  }
})();

// Pre-populate calendar in state on first load
function ensureCalendarData() {
  const state = getState();
  if (Object.keys(state.streak.calendar).length < 30) {
    const now = new Date();
    for (let i = 90; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      if (!state.streak.calendar[key]) {
        const studied = Math.random() > 0.25;
        if (studied) {
          state.streak.calendar[key] = {
            studied: true,
            minutes: Math.floor(Math.random() * 120) + 15,
          };
        }
      }
    }
    save();
  }
}

// Run on import
setTimeout(ensureCalendarData, 100);
