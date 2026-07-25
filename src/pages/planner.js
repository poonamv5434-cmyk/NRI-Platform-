// ============================================
// LMSDoors V2 — Study Planner (#/planner)
// Daily / Weekly / Monthly planning with mission sync
// ============================================

import { SUBJECTS, getChapter } from '../data/curriculum.js';
import { getMissionState, getChapterProgress, getActiveMission, CHAPTER_STATUS } from '../services/mission-engine.js';
import { getState } from '../gamification.js';
import { refreshIcons, safeGet, safeSet, makeClickable } from '../services/ui-utils.js';


const PLANNER_KEY = 'lmsdoors_planner';

// ============================================
// PLANNER STATE
// ============================================
function createDefaultPlannerState() {
  const today = new Date().toISOString().slice(0, 10);
  return {
    version: 1,
    // Daily slots: { '2027-01-15': [ { id, type, title, subject, chapterId, duration, completed, priority } ] }
    dailySlots: {},
    // Weekly goals
    weeklyGoals: {
      studyHoursTarget: 20,
      questionsTarget: 100,
      chaptersTarget: 3,
      mockTestsTarget: 2,
    },
    // Monthly targets
    monthlyTargets: {
      month: new Date().getMonth(),
      subjectFocus: 'physics',
      chaptersTarget: 12,
    },
    // Settings
    settings: {
      startHour: 9,
      endHour: 22,
      breakDuration: 15,
      sessionDuration: 45,
    },
  };
}

let _plannerState = null;

function getPlannerState() {
  if (!_plannerState) {
    try {
      const saved = safeGet(PLANNER_KEY, null);
      _plannerState = saved ? saved : createDefaultPlannerState();
      const defaults = createDefaultPlannerState();
      for (const key of Object.keys(defaults)) {
        if (_plannerState[key] === undefined) _plannerState[key] = defaults[key];
      }
    } catch (e) {
      _plannerState = createDefaultPlannerState();
    }
    seedPlannerData();
  }
  return _plannerState;
}

function savePlanner() {
  safeSet(PLANNER_KEY, _plannerState);
}

function seedPlannerData() {
  const state = getPlannerState();
  const today = new Date().toISOString().slice(0, 10);
  if (state.dailySlots[today] && state.dailySlots[today].length > 0) return;

  // Generate today's schedule from active mission + suggestions
  const activeMission = getActiveMission();
  const slots = [];

  if (activeMission) {
    slots.push(
      { id: 's1', type: 'mission', title: `Continue: ${activeMission.chapter.name}`, subject: activeMission.chapter.subject.id, chapterId: activeMission.chapter.id, duration: 45, completed: false, priority: 'high', time: '09:00' },
      { id: 's2', type: 'practice', title: 'Practice MCQs — Laws of Motion', subject: 'physics', chapterId: activeMission.chapter.id, duration: 30, completed: false, priority: 'medium', time: '10:00' },
    );
  }

  slots.push(
    { id: 's3', type: 'revision', title: 'Revise Chemical Bonding', subject: 'chemistry', chapterId: 'ch-phys-03', duration: 30, completed: true, priority: 'medium', time: '11:00' },
    { id: 's4', type: 'break', title: '☕ Break', subject: null, chapterId: null, duration: 15, completed: true, priority: 'low', time: '11:30' },
    { id: 's5', type: 'flashcards', title: 'Flashcard Review — Organic Chemistry', subject: 'chemistry', chapterId: 'ch-org-01', duration: 20, completed: false, priority: 'medium', time: '12:00' },
    { id: 's6', type: 'mock-test', title: 'Mini Mock Test — Physics', subject: 'physics', chapterId: null, duration: 60, completed: false, priority: 'high', time: '14:00' },
    { id: 's7', type: 'break', title: '🏃 Exercise Break', subject: null, chapterId: null, duration: 15, completed: false, priority: 'low', time: '15:00' },
    { id: 's8', type: 'mission', title: 'Start: Work, Energy & Power', subject: 'physics', chapterId: 'ph-mech-05', duration: 45, completed: false, priority: 'high', time: '15:30' },
    { id: 's9', type: 'notes', title: 'Read Notes — Integral Calculus', subject: 'mathematics', chapterId: 'ma-calc-03', duration: 40, completed: false, priority: 'medium', time: '17:00' },
    { id: 's10', type: 'revision', title: 'Daily Review & Reflection', subject: null, chapterId: null, duration: 15, completed: false, priority: 'low', time: '18:00' },
  );

  state.dailySlots[today] = slots;

  // Yesterday
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  state.dailySlots[yesterday] = [
    { id: 'y1', type: 'mission', title: 'Motion in a Plane', subject: 'physics', chapterId: 'ph-mech-03', duration: 60, completed: true, priority: 'high', time: '09:00' },
    { id: 'y2', type: 'practice', title: 'PYQ Practice — Mechanics', subject: 'physics', chapterId: null, duration: 45, completed: true, priority: 'high', time: '10:30' },
    { id: 'y3', type: 'flashcards', title: 'Flashcard Review — Kinematics', subject: 'physics', chapterId: 'ph-mech-02', duration: 20, completed: true, priority: 'medium', time: '14:00' },
    { id: 'y4', type: 'notes', title: 'Read Notes — Mole Concept', subject: 'chemistry', chapterId: 'ch-phys-01', duration: 40, completed: true, priority: 'medium', time: '15:00' },
  ];

  savePlanner();
}

// ============================================
// RENDER
// ============================================
let viewMode = 'daily';
let selectedDate = new Date().toISOString().slice(0, 10);

const TYPE_CONFIG = {
  mission: { icon: '🎯', color: 'var(--primary)', bg: 'var(--primary-50)' },
  practice: { icon: '📝', color: '#3B82F6', bg: '#DBEAFE' },
  revision: { icon: '🔄', color: '#10B981', bg: '#D1FAE5' },
  flashcards: { icon: '🃏', color: '#F59E0B', bg: '#FEF3C7' },
  notes: { icon: '📖', color: '#8B5CF6', bg: '#EDE8FD' },
  'mock-test': { icon: '📋', color: '#EF4444', bg: '#FEE2E2' },
  break: { icon: '☕', color: 'var(--text-tertiary)', bg: 'var(--gray-100)' },
};

export function renderPlanner() {
  const state = getPlannerState();
  const todaySlots = state.dailySlots[selectedDate] || [];
  const completedCount = todaySlots.filter(s => s.completed).length;
  const totalMinutes = todaySlots.reduce((s, sl) => s + sl.duration, 0);
  const completedMinutes = todaySlots.filter(s => s.completed).reduce((s, sl) => s + sl.duration, 0);

  // Build 7-day nav
  const days = [];
  const now = new Date();
  for (let i = -2; i <= 4; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const key = d.toISOString().slice(0, 10);
    const daySlots = state.dailySlots[key] || [];
    days.push({
      key,
      label: i === 0 ? 'Today' : i === -1 ? 'Yesterday' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' }),
      date: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
      slotsCount: daySlots.length,
      completedCount: daySlots.filter(s => s.completed).length,
      isSelected: key === selectedDate,
      isToday: i === 0,
    });
  }

  return `<div style="max-width:900px;margin:0 auto">
    <!-- Header -->
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
      <div>
        <h2 style="font-size:28px;font-weight:900">Study Planner 📅</h2>
        <p style="font-size:13px;color:var(--text-secondary)">Stay consistent. Plan your day. Crush your goals.</p>
      </div>
      <div style="display:flex;gap:8px">
        <button id="aiAutoFillBtn" class="v2-tab" style="padding:8px 14px;border-radius:10px;font-size:12px;border:1px solid var(--primary);background:var(--primary-50);color:var(--primary);cursor:pointer;font-weight:700">✨ AI Auto-Fill</button>
        ${['daily', 'weekly', 'monthly'].map(m => `
          <button class="v2-tab ${m === viewMode ? 'active' : ''}" data-view="${m}" style="padding:8px 14px;border-radius:10px;font-size:12px;border:1px solid ${m === viewMode ? 'var(--primary)' : 'var(--border-light)'};background:${m === viewMode ? 'var(--primary)' : 'white'};color:${m === viewMode ? 'white' : 'var(--text-secondary)'};cursor:pointer">${m.charAt(0).toUpperCase() + m.slice(1)}</button>`).join('')}
      </div>
    </div>

    <!-- Day Navigation -->
    <div style="display:flex;gap:8px;margin-bottom:20px;overflow-x:auto;padding-bottom:8px" id="plannerDayNav">
      ${days.map(d => `
        <button class="v2-planner-day-btn" data-date="${d.key}" style="flex:0 0 auto;padding:12px 14px;border-radius:14px;border:${d.isSelected ? '2px solid var(--primary)' : '1px solid var(--border-light)'};background:${d.isSelected ? 'var(--primary-50)' : 'white'};cursor:pointer;text-align:center;min-width:64px;transition:all 0.2s">
          <div style="font-size:10px;color:${d.isToday ? 'var(--primary)' : 'var(--text-tertiary)'};font-weight:600;margin-bottom:2px">${d.label}</div>
          <div style="font-size:20px;font-weight:800;color:${d.isSelected ? 'var(--primary)' : 'var(--text-primary)'}">${d.date}</div>
          <div style="font-size:9px;color:var(--text-tertiary)">${d.month}</div>
          ${d.slotsCount > 0 ? `<div style="display:flex;gap:2px;justify-content:center;margin-top:4px">${Array(Math.min(d.slotsCount, 5)).fill(0).map((_, i) => `<div style="width:4px;height:4px;border-radius:50%;background:${i < d.completedCount ? 'var(--success)' : 'var(--gray-300)'}"></div>`).join('')}</div>` : ''}
        </button>`).join('')}
    </div>

    <!-- Daily Progress Bar -->
    <div class="cw-card" style="padding:16px;margin-bottom:20px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
        <span style="font-size:13px;font-weight:600">Today's Progress</span>
        <span style="font-size:12px;color:var(--text-tertiary)">${completedCount}/${todaySlots.length} tasks · ${completedMinutes}/${totalMinutes} min</span>
      </div>
      <div style="height:8px;background:var(--gray-200);border-radius:4px;overflow:hidden">
        <div style="height:100%;width:${todaySlots.length > 0 ? (completedCount / todaySlots.length * 100) : 0}%;background:var(--gradient-success);border-radius:4px;transition:width 0.5s"></div>
      </div>
    </div>

    <!-- Time Slots -->
    <div style="display:flex;flex-direction:column;gap:8px" id="plannerSlots">
      ${todaySlots.length > 0 ? todaySlots.map(slot => {
        const cfg = TYPE_CONFIG[slot.type] || TYPE_CONFIG.notes;
        return `
        <div class="v2-planner-slot ${slot.completed ? 'completed' : ''}" data-slot-id="${slot.id}" style="${slot.completed ? 'opacity:0.7;' : ''}">
          <!-- Time -->
          <div style="font-size:12px;font-weight:700;color:var(--text-tertiary);width:48px;flex-shrink:0">${slot.time}</div>
          <!-- Type indicator -->
          <div style="width:4px;height:36px;border-radius:2px;background:${cfg.color};flex-shrink:0"></div>
          <!-- Content -->
          <div style="flex:1;min-width:0">
            <div style="display:flex;align-items:center;gap:6px">
              <span style="font-size:13px">${cfg.icon}</span>
              <strong style="font-size:13px;${slot.completed ? 'text-decoration:line-through;color:var(--text-tertiary)' : ''}">${slot.title}</strong>
              ${slot.priority === 'high' ? '<span style="font-size:9px;padding:1px 6px;border-radius:6px;background:var(--error-light);color:var(--error);font-weight:700">HIGH</span>' : ''}
            </div>
            <div style="font-size:11px;color:var(--text-tertiary);margin-top:2px">${slot.duration} min${slot.subject ? ' · ' + SUBJECTS[slot.subject]?.name : ''}</div>
          </div>
          <!-- Actions -->
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
            ${!slot.completed ? `<button class="v2-complete-slot-btn" data-slot-id="${slot.id}" style="width:28px;height:28px;border-radius:8px;border:2px solid var(--success);background:white;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:12px;transition:all 0.2s" title="Mark complete">○</button>` :
              `<div style="width:28px;height:28px;border-radius:8px;background:var(--success);display:flex;align-items:center;justify-content:center;font-size:12px;color:white">✓</div>`}
            ${slot.chapterId ? `<a href="#/mission/${slot.chapterId}" style="font-size:11px;color:var(--primary);font-weight:600;text-decoration:none">Go →</a>` : ''}
          </div>
        </div>`;
      }).join('') : `
        <div style="text-align:center;padding:40px">
          <div style="font-size:40px;margin-bottom:12px">📋</div>
          <p style="color:var(--text-tertiary)">No tasks planned for this day.</p>
        </div>`}
    </div>

    <!-- Weekly Goals Summary -->
    <div style="margin-top:28px">
      <h3 style="font-size:16px;font-weight:700;margin-bottom:16px">📊 Weekly Goals</h3>
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
        ${[
          { icon: '⏱️', label: 'Study Hours', current: 14, target: state.weeklyGoals.studyHoursTarget, unit: 'h', color: 'var(--primary)' },
          { icon: '❓', label: 'Questions', current: 67, target: state.weeklyGoals.questionsTarget, unit: '', color: '#3B82F6' },
          { icon: '📖', label: 'Chapters', current: 2, target: state.weeklyGoals.chaptersTarget, unit: '', color: '#10B981' },
          { icon: '📋', label: 'Mock Tests', current: 1, target: state.weeklyGoals.mockTestsTarget, unit: '', color: '#F59E0B' },
        ].map(g => {
          const pct = Math.min(100, (g.current / g.target) * 100);
          return `
          <div class="cw-card" style="padding:14px">
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:8px">
              <span>${g.icon}</span>
              <span style="font-size:11px;color:var(--text-tertiary)">${g.label}</span>
            </div>
            <div style="font-size:20px;font-weight:800;margin-bottom:6px">${g.current}${g.unit}<span style="font-size:12px;color:var(--text-tertiary);font-weight:400">/${g.target}${g.unit}</span></div>
            <div style="height:4px;background:var(--gray-200);border-radius:2px;overflow:hidden"><div style="height:100%;width:${pct}%;background:${g.color};border-radius:2px"></div></div>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

export function initPlanner() {
  // Phase D: AI Auto-Fill Logic
  const autoFillBtn = document.getElementById('aiAutoFillBtn');
  if (autoFillBtn) {
    autoFillBtn.addEventListener('click', () => {
      const state = getState();
      const pState = getPlannerState();
      
      const aiSlots = [];
      
      // 1. Revision Queue High Priority
      if (state.revisionQueue && state.revisionQueue.length > 0) {
        aiSlots.push({ id: 'ai1', type: 'revision', title: 'AI Suggested Revision', subject: 'physics', chapterId: state.revisionQueue[0].chapterId, duration: 45, completed: false, priority: 'high', time: '09:00' });
      }

      // 2. Weakness Topic
      if (state.onboarding?.weakSubjects?.[0]) {
        aiSlots.push({ id: 'ai2', type: 'practice', title: `Practice Weakness: ${state.onboarding.weakSubjects[0]}`, subject: 'physics', chapterId: null, duration: 60, completed: false, priority: 'high', time: '10:00' });
      }

      // 3. Mistake Review
      if (state.mistakes && state.mistakes.length > 0) {
        aiSlots.push({ id: 'ai3', type: 'notes', title: 'Review Past Mistakes', subject: null, chapterId: null, duration: 30, completed: false, priority: 'medium', time: '11:30' });
      }
      
      // Default fill if empty
      if (aiSlots.length === 0) {
         aiSlots.push({ id: 'ai4', type: 'mission', title: 'Continue Next Mission', subject: 'chemistry', chapterId: 'ch-phys-01', duration: 45, completed: false, priority: 'medium', time: '09:00' });
      }

      pState.dailySlots[selectedDate] = aiSlots;
      savePlanner();
      
      autoFillBtn.innerHTML = '✅ Filled!';
      setTimeout(() => {
        const r = window.location.hash;
        window.location.hash = '';
        setTimeout(() => window.location.hash = r, 10);
      }, 500);
    });
  }

  // Day navigation
  document.querySelectorAll('.v2-planner-day-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedDate = btn.getAttribute('data-date');
      // Re-render (simplified: just refresh page)
      const content = document.getElementById('pageContent');
      content.innerHTML = renderPlanner();
      initPlanner();
      if (window.lucide) window.lucide.createIcons();
    });
  });

  // View mode tabs
  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', () => {
      viewMode = btn.getAttribute('data-view');
      document.querySelectorAll('[data-view]').forEach(b => {
        const isActive = b.getAttribute('data-view') === viewMode;
        b.style.background = isActive ? 'var(--primary)' : 'white';
        b.style.color = isActive ? 'white' : 'var(--text-secondary)';
        b.style.borderColor = isActive ? 'var(--primary)' : 'var(--border-light)';
      });
    });
  });

  // Complete slot
  document.querySelectorAll('.v2-complete-slot-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const slotId = this.getAttribute('data-slot-id');
      const state = getPlannerState();
      const todaySlots = state.dailySlots[selectedDate] || [];
      const slot = todaySlots.find(s => s.id === slotId);
      if (slot) {
        slot.completed = true;
        savePlanner();
        // Animate
        const row = this.closest('.v2-planner-slot');
        row.style.background = 'var(--success-light)';
        row.style.borderColor = 'var(--success)';
        this.outerHTML = '<div style="width:28px;height:28px;border-radius:8px;background:var(--success);display:flex;align-items:center;justify-content:center;font-size:12px;color:white">✓</div>';
        const title = row.querySelector('strong');
        if (title) {
          title.style.textDecoration = 'line-through';
          title.style.color = 'var(--text-tertiary)';
        }
      }
    });
  });

  refreshIcons();
}
