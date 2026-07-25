// ============================================
// LMSDoors V2 — Mission Engine
// Tracks mission state, progression, unlocks
// Uses localStorage via gamification.js pattern
// ============================================

import { SUBJECTS, getChapter, getSubjectForChapter } from '../data/curriculum.js';
import { getStory } from '../data/stories.js';
import { getState, addXP, incrementStat, playSound } from '../gamification.js';

const MISSION_KEY = 'lmsdoors_missions';

// ============================================
// MISSION STATE
// ============================================
function createDefaultMissionState() {
  return {
    version: 1,
    // Progress per chapter: { chapterId: { status, storyRead, notesProgress, quizScore, bossDefeated, ... } }
    chapters: {},
    // Currently active mission
    activeMission: null,
    // Completed missions list
    completedMissions: [],
    // Bookmarked missions
    bookmarks: [],
    // Recent activity
    recentActivity: [],
    // Subject progress cache
    subjectProgress: {},
  };
}

let _missionState = null;

export function getMissionState() {
  if (!_missionState) {
    try {
      const saved = localStorage.getItem(MISSION_KEY);
      _missionState = saved ? JSON.parse(saved) : createDefaultMissionState();
      // Migration: add missing fields
      const defaults = createDefaultMissionState();
      for (const key of Object.keys(defaults)) {
        if (_missionState[key] === undefined) _missionState[key] = defaults[key];
      }
    } catch (e) {
      _missionState = createDefaultMissionState();
    }
    // Seed initial progress for demo
    seedInitialProgress();
  }
  return _missionState;
}

function saveMission() {
  try {
    localStorage.setItem(MISSION_KEY, JSON.stringify(_missionState));
  } catch (e) { /* quota exceeded fallback */ }
}

// ============================================
// CHAPTER PROGRESS
// ============================================
const CHAPTER_STATUS = {
  LOCKED: 'locked',
  AVAILABLE: 'available',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
};

function getDefaultChapterProgress() {
  return {
    status: CHAPTER_STATUS.LOCKED,
    storyRead: false,
    notesProgress: 0, // 0-100
    notesBookmarks: [],
    flashcardsReviewed: 0,
    flashcardsTotal: 0,
    quizAttempted: false,
    quizScore: 0,
    quizTotal: 0,
    mcqsCorrect: 0,
    mcqsAttempted: 0,
    pyqsCorrect: 0,
    pyqsAttempted: 0,
    bossAttempted: false,
    bossDefeated: false,
    bossHP: 100,
    formulaSheetViewed: false,
    mindMapViewed: false,
    completedAt: null,
    startedAt: null,
    timeSpentMinutes: 0,
    xpEarned: 0,
  };
}

export function getChapterProgress(chapterId) {
  const state = getMissionState();
  if (!state.chapters[chapterId]) {
    state.chapters[chapterId] = getDefaultChapterProgress();
    // Determine lock status based on prerequisites
    updateChapterAvailability(chapterId);
  }
  return state.chapters[chapterId];
}

function updateChapterAvailability(chapterId) {
  const state = getMissionState();
  const chapter = getChapter(chapterId);
  if (!chapter) return;

  const progress = state.chapters[chapterId];
  if (progress.status === CHAPTER_STATUS.COMPLETED || progress.status === CHAPTER_STATUS.IN_PROGRESS) return;

  // Check prerequisites
  const prereqsMet = chapter.prerequisites.every(prereqId => {
    const prereqProgress = state.chapters[prereqId];
    return prereqProgress && prereqProgress.status === CHAPTER_STATUS.COMPLETED;
  });

  if (chapter.prerequisites.length === 0 || prereqsMet) {
    progress.status = CHAPTER_STATUS.AVAILABLE;
  } else {
    progress.status = CHAPTER_STATUS.LOCKED;
  }
}

// ============================================
// MISSION ACTIONS
// ============================================
export function startMission(chapterId) {
  const state = getMissionState();
  const progress = getChapterProgress(chapterId);

  if (progress.status === CHAPTER_STATUS.LOCKED) return false;

  progress.status = CHAPTER_STATUS.IN_PROGRESS;
  progress.startedAt = progress.startedAt || new Date().toISOString();
  state.activeMission = chapterId;

  addActivity('mission_start', chapterId, `Started mission: ${getChapter(chapterId)?.name}`);
  saveMission();
  return true;
}

export function markStoryRead(chapterId) {
  const progress = getChapterProgress(chapterId);
  if (!progress.storyRead) {
    progress.storyRead = true;
    addXP(10, 'Story Read');
    addActivity('story_read', chapterId, 'Completed story intro');
    saveMission();
  }
}

export function updateNotesProgress(chapterId, percent) {
  const progress = getChapterProgress(chapterId);
  progress.notesProgress = Math.max(progress.notesProgress, Math.min(100, percent));
  if (percent >= 100 && progress.notesProgress < 100) {
    addXP(25, 'Notes Completed');
    incrementStat('notesRead', 1);
    addActivity('notes_complete', chapterId, 'Completed chapter notes');
  }
  saveMission();
}

export function updateQuizScore(chapterId, correct, total) {
  const progress = getChapterProgress(chapterId);
  progress.quizAttempted = true;
  progress.quizScore = correct;
  progress.quizTotal = total;
  const xp = Math.round((correct / total) * 30);
  addXP(xp, 'Quiz Complete');
  addActivity('quiz_complete', chapterId, `Quiz: ${correct}/${total}`);
  saveMission();
}

export function updateMCQProgress(chapterId, correct, attempted) {
  const progress = getChapterProgress(chapterId);
  progress.mcqsCorrect += correct;
  progress.mcqsAttempted += attempted;
  const xp = correct * 2;
  addXP(xp, 'MCQs Solved');
  incrementStat('totalQuestionsAnswered', attempted);
  incrementStat('totalCorrect', correct);
  saveMission();
}

export function defeatBoss(chapterId) {
  const progress = getChapterProgress(chapterId);
  progress.bossAttempted = true;
  progress.bossDefeated = true;
  progress.bossHP = 0;
  addXP(50, 'Boss Defeated');
  addActivity('boss_defeated', chapterId, 'Defeated chapter boss!');
  saveMission();
  // Check if mission can be completed
  checkMissionCompletion(chapterId);
}

export function damageBoss(chapterId, damage) {
  const progress = getChapterProgress(chapterId);
  progress.bossAttempted = true;
  progress.bossHP = Math.max(0, progress.bossHP - damage);
  if (progress.bossHP <= 0) {
    defeatBoss(chapterId);
  }
  saveMission();
  return progress.bossHP;
}

export function markFormulaSheetViewed(chapterId) {
  const progress = getChapterProgress(chapterId);
  if (!progress.formulaSheetViewed) {
    progress.formulaSheetViewed = true;
    addXP(5, 'Formula Sheet Viewed');
    saveMission();
  }
}

// ============================================
// MISSION COMPLETION
// ============================================
export function getMissionCompletionPercent(chapterId) {
  const p = getChapterProgress(chapterId);
  let score = 0;
  let total = 6; // 6 criteria

  if (p.storyRead) score++;
  if (p.notesProgress >= 80) score++;
  if (p.quizAttempted && p.quizScore >= p.quizTotal * 0.6) score++;
  if (p.mcqsAttempted >= 5) score++;
  if (p.formulaSheetViewed) score++;
  if (p.bossDefeated) score++;

  return Math.round((score / total) * 100);
}

function checkMissionCompletion(chapterId) {
  const state = getMissionState();
  const progress = getChapterProgress(chapterId);
  const completionPercent = getMissionCompletionPercent(chapterId);

  if (completionPercent >= 100 && progress.status !== CHAPTER_STATUS.COMPLETED) {
    progress.status = CHAPTER_STATUS.COMPLETED;
    progress.completedAt = new Date().toISOString();

    if (!state.completedMissions.includes(chapterId)) {
      state.completedMissions.push(chapterId);
    }

    // Award bonus XP
    addXP(100, 'Mission Complete');
    incrementStat('chaptersCompleted', 1);
    addActivity('mission_complete', chapterId, `Completed mission: ${getChapter(chapterId)?.name}`);

    // Unlock next missions
    unlockDependentChapters(chapterId);

    // Clear active mission if it was this one
    if (state.activeMission === chapterId) {
      state.activeMission = null;
    }

    saveMission();
    return true;
  }
  saveMission();
  return false;
}

function unlockDependentChapters(completedId) {
  const state = getMissionState();
  for (const sub of Object.values(SUBJECTS)) {
    for (const ch of sub.chapters) {
      if (ch.prerequisites.includes(completedId)) {
        const prog = getChapterProgress(ch.id);
        if (prog.status === CHAPTER_STATUS.LOCKED) {
          updateChapterAvailability(ch.id);
        }
      }
    }
  }
}

// ============================================
// ACTIVITY LOG
// ============================================
function addActivity(type, chapterId, description) {
  const state = getMissionState();
  state.recentActivity.unshift({
    type,
    chapterId,
    description,
    timestamp: new Date().toISOString(),
  });
  // Keep last 50
  if (state.recentActivity.length > 50) {
    state.recentActivity = state.recentActivity.slice(0, 50);
  }
}

export function getRecentActivity(limit = 10) {
  return getMissionState().recentActivity.slice(0, limit);
}

// ============================================
// SUBJECT PROGRESS
// ============================================
export function getSubjectProgress(subjectId) {
  const sub = SUBJECTS[subjectId];
  if (!sub) return { completed: 0, total: 0, percent: 0 };

  const total = sub.chapters.length;
  const completed = sub.chapters.filter(ch => {
    const p = getChapterProgress(ch.id);
    return p.status === CHAPTER_STATUS.COMPLETED;
  }).length;

  const inProgress = sub.chapters.filter(ch => {
    const p = getChapterProgress(ch.id);
    return p.status === CHAPTER_STATUS.IN_PROGRESS;
  }).length;

  return { completed, inProgress, total, percent: Math.round((completed / total) * 100) };
}

export function getOverallProgress() {
  let totalChapters = 0;
  let completedChapters = 0;
  let inProgressChapters = 0;

  for (const sub of Object.values(SUBJECTS)) {
    for (const ch of sub.chapters) {
      totalChapters++;
      const p = getChapterProgress(ch.id);
      if (p.status === CHAPTER_STATUS.COMPLETED) completedChapters++;
      if (p.status === CHAPTER_STATUS.IN_PROGRESS) inProgressChapters++;
    }
  }

  return {
    total: totalChapters,
    completed: completedChapters,
    inProgress: inProgressChapters,
    percent: Math.round((completedChapters / totalChapters) * 100),
  };
}

// ============================================
// BOOKMARKS
// ============================================
export function toggleBookmark(chapterId) {
  const state = getMissionState();
  const idx = state.bookmarks.indexOf(chapterId);
  if (idx === -1) {
    state.bookmarks.push(chapterId);
  } else {
    state.bookmarks.splice(idx, 1);
  }
  saveMission();
  return state.bookmarks.includes(chapterId);
}

export function isBookmarked(chapterId) {
  return getMissionState().bookmarks.includes(chapterId);
}

// ============================================
// ACTIVE MISSION
// ============================================
export function getActiveMission() {
  const state = getMissionState();
  if (!state.activeMission) return null;
  const ch = getChapter(state.activeMission);
  if (!ch) return null;
  return {
    chapter: ch,
    progress: getChapterProgress(state.activeMission),
    story: getStory(state.activeMission),
    completionPercent: getMissionCompletionPercent(state.activeMission),
  };
}

// ============================================
// NEXT AVAILABLE MISSIONS
// ============================================
export function getNextAvailableMissions(subjectId, limit = 5) {
  const sub = SUBJECTS[subjectId];
  if (!sub) return [];

  return sub.chapters
    .filter(ch => {
      const p = getChapterProgress(ch.id);
      return p.status === CHAPTER_STATUS.AVAILABLE || p.status === CHAPTER_STATUS.IN_PROGRESS;
    })
    .slice(0, limit)
    .map(ch => ({
      chapter: ch,
      progress: getChapterProgress(ch.id),
      story: getStory(ch.id),
      completionPercent: getMissionCompletionPercent(ch.id),
    }));
}

// ============================================
// SEED DEMO DATA
// ============================================
function seedInitialProgress() {
  const state = getMissionState();
  if (Object.keys(state.chapters).length > 5) return; // Already seeded

  // Mark first 3 physics chapters as completed for demo
  const demoCompleted = ['ph-mech-01', 'ph-mech-02', 'ph-mech-03'];
  demoCompleted.forEach(id => {
    state.chapters[id] = {
      ...getDefaultChapterProgress(),
      status: CHAPTER_STATUS.COMPLETED,
      storyRead: true,
      notesProgress: 100,
      quizAttempted: true,
      quizScore: 8,
      quizTotal: 10,
      mcqsCorrect: 12,
      mcqsAttempted: 15,
      bossDefeated: true,
      bossHP: 0,
      formulaSheetViewed: true,
      completedAt: new Date(Date.now() - 7 * 86400000).toISOString(),
      startedAt: new Date(Date.now() - 14 * 86400000).toISOString(),
      timeSpentMinutes: 90,
      xpEarned: 200,
    };
  });

  // Mark current chapter as in-progress
  state.chapters['ph-mech-04'] = {
    ...getDefaultChapterProgress(),
    status: CHAPTER_STATUS.IN_PROGRESS,
    storyRead: true,
    notesProgress: 65,
    mcqsCorrect: 4,
    mcqsAttempted: 8,
    startedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    timeSpentMinutes: 45,
  };
  state.activeMission = 'ph-mech-04';

  // Unlock next chapters
  state.chapters['ph-mech-05'] = { ...getDefaultChapterProgress(), status: CHAPTER_STATUS.AVAILABLE };
  state.chapters['ph-mech-07'] = { ...getDefaultChapterProgress(), status: CHAPTER_STATUS.AVAILABLE };

  // First chapters of each subject are available
  ['ch-phys-01', 'ch-org-01', 'ch-inorg-01', 'ma-alg-01', 'ma-alg-04', 'ma-coord-01', 'ma-trig-01', 'ma-prob-01',
   'bi-bot-01', 'bi-eco-01', 'ph-thermo-01', 'ph-em-01', 'ph-optics-01', 'ph-modern-01', 'ph-waves-01',
   'ch-phys-04', 'ch-phys-05'].forEach(id => {
    if (!state.chapters[id]) {
      state.chapters[id] = { ...getDefaultChapterProgress(), status: CHAPTER_STATUS.AVAILABLE };
    }
  });

  // Add some completed for chemistry
  state.chapters['ch-phys-01'] = {
    ...getDefaultChapterProgress(),
    status: CHAPTER_STATUS.COMPLETED,
    storyRead: true, notesProgress: 100, quizAttempted: true, quizScore: 9, quizTotal: 10,
    mcqsCorrect: 10, mcqsAttempted: 12, bossDefeated: true, bossHP: 0, formulaSheetViewed: true,
    completedAt: new Date(Date.now() - 5 * 86400000).toISOString(),
  };
  state.chapters['ch-phys-02'] = { ...getDefaultChapterProgress(), status: CHAPTER_STATUS.AVAILABLE };

  // Add demo activity
  state.recentActivity = [
    { type: 'mission_start', chapterId: 'ph-mech-04', description: 'Started Laws of Motion', timestamp: new Date(Date.now() - 2 * 3600000).toISOString() },
    { type: 'notes_progress', chapterId: 'ph-mech-04', description: 'Read 65% of notes', timestamp: new Date(Date.now() - 3 * 3600000).toISOString() },
    { type: 'mission_complete', chapterId: 'ph-mech-03', description: 'Completed Motion in a Plane', timestamp: new Date(Date.now() - 86400000).toISOString() },
    { type: 'boss_defeated', chapterId: 'ph-mech-03', description: 'Defeated chapter boss!', timestamp: new Date(Date.now() - 86400000).toISOString() },
    { type: 'quiz_complete', chapterId: 'ch-phys-01', description: 'Quiz: 9/10', timestamp: new Date(Date.now() - 2 * 86400000).toISOString() },
  ];

  state.completedMissions = ['ph-mech-01', 'ph-mech-02', 'ph-mech-03', 'ch-phys-01'];
  saveMission();
}

// Export constants
export { CHAPTER_STATUS };
