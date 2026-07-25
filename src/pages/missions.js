// ============================================
// LMSDoors V2 — Missions Hub (#/missions)
// Campaign-style view of all subjects & chapters
// ============================================

import { SUBJECTS } from '../data/curriculum.js';
import { getStory } from '../data/stories.js';
import {
  getMissionState, getChapterProgress, getSubjectProgress,
  getOverallProgress, getActiveMission, getNextAvailableMissions,
  startMission, isBookmarked, toggleBookmark, CHAPTER_STATUS,
  getMissionCompletionPercent,
} from '../services/mission-engine.js';
import { getState, getLevelProgress } from '../gamification.js';
import { refreshIcons, safeGet, safeSet, makeClickable, showEmptyState, showErrorState } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

let activeSubject = 'physics';

export function renderMissions() {
  const overall = getOverallProgress();
  const active = getActiveMission();
  const gmState = getState();
  const lp = getLevelProgress(gmState.xp.total);

  return `<div style="max-width:1200px;margin:0 auto">
    <!-- Header -->
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
      <div>
        <h2 style="font-size:28px;font-weight:900">Mission Control 🎯</h2>
        <p style="font-size:13px;color:var(--text-secondary)">Complete chapters as missions. Learn → Practice → Defeat the Boss → Level Up.</p>
      </div>
      <div style="display:flex;align-items:center;gap:16px">
        <div style="text-align:right">
          <div style="font-size:11px;color:var(--text-tertiary)">Overall Progress</div>
          <strong style="font-size:18px">${overall.percent}%</strong>
        </div>
        <div style="width:48px;height:48px;border-radius:50%;background:conic-gradient(var(--primary) ${overall.percent * 3.6}deg, var(--gray-200) 0deg);display:flex;align-items:center;justify-content:center">
          <div style="width:38px;height:38px;border-radius:50%;background:var(--bg);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800">${overall.completed}</div>
        </div>
      </div>
    </div>

    ${active ? `
    <!-- Active Mission Banner -->
    <a href="#/mission/${active.chapter.id}" style="display:flex;align-items:center;gap:20px;padding:20px;border-radius:16px;background:linear-gradient(135deg,var(--primary-50),white);border:1px solid var(--primary-200);margin-bottom:24px;text-decoration:none;transition:all 0.2s" class="v2-hover-lift">
      <div style="width:48px;height:48px;border-radius:14px;background:var(--primary);color:white;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">${active.chapter.subject?.icon || '📚'}</div>
      <div style="flex:1">
        <div style="font-size:11px;color:var(--primary);font-weight:700;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:2px">Continue Mission</div>
        <strong style="font-size:16px;display:block">${active.chapter.name}</strong>
        <div style="display:flex;align-items:center;gap:12px;margin-top:8px">
          <div style="flex:1;max-width:200px;height:6px;background:var(--gray-200);border-radius:3px;overflow:hidden"><div style="height:100%;width:${active.completionPercent}%;background:var(--primary);border-radius:3px"></div></div>
          <span style="font-size:11px;color:var(--text-tertiary);font-weight:600">${active.completionPercent}%</span>
        </div>
      </div>
      <div style="font-size:13px;color:var(--primary);font-weight:600;white-space:nowrap">Continue →</div>
    </a>` : ''}

    <!-- Subject Tabs -->
    <div style="display:flex;gap:8px;margin-bottom:24px;overflow-x:auto;padding-bottom:8px" id="missionSubjectTabs" role="tablist">
      ${Object.values(SUBJECTS).map(sub => {
        const sp = getSubjectProgress(sub.id);
        return `<button class="v2-tab ${sub.id === activeSubject ? 'active' : ''}" data-subject="${sub.id}" role="tab" aria-selected="${sub.id === activeSubject}" tabindex="0" style="display:flex;align-items:center;gap:8px;padding:10px 16px;border-radius:12px;border:1px solid ${sub.id === activeSubject ? 'var(--primary)' : 'var(--border-light)'};background:${sub.id === activeSubject ? 'var(--primary)' : 'white'};color:${sub.id === activeSubject ? 'white' : 'var(--text-primary)'};font-weight:600;font-size:13px;white-space:nowrap;cursor:pointer;transition:all 0.2s">
          <span>${sub.icon}</span>
          <span>${sub.name}</span>
          <span style="font-size:10px;opacity:0.7">${sp.completed}/${sp.total}</span>
        </button>`;
      }).join('')}
    </div>

    <!-- Stats Row -->
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:24px" id="missionStats">
      ${renderSubjectStats(activeSubject)}
    </div>

    <!-- Chapter Grid -->
    <div id="missionChapterGrid">
      ${renderChapterGrid(activeSubject)}
    </div>
  </div>`;
}

function renderSubjectStats(subjectId) {
  const sub = SUBJECTS[subjectId];
  const sp = getSubjectProgress(subjectId);
  const totalTopics = sub.chapters.reduce((s, ch) => s + ch.topics.length, 0);
  const totalMinutes = sub.chapters.reduce((s, ch) => s + ch.estimatedMinutes, 0);
  const avgDiff = sub.chapters.reduce((s, ch) => s + (ch.difficulty === 'Hard' ? 3 : ch.difficulty === 'Medium' ? 2 : 1), 0) / sub.chapters.length;

  return [
    { icon: '📖', label: 'Chapters', val: `${sp.completed}/${sp.total}`, color: sub.color },
    { icon: '🧩', label: 'Topics', val: totalTopics, color: '#3B82F6' },
    { icon: '⏱️', label: 'Est. Time', val: `${Math.round(totalMinutes / 60)}h`, color: '#F59E0B' },
    { icon: '📊', label: 'Progress', val: `${sp.percent}%`, color: '#10B981' },
  ].map(s => `
    <div class="cw-card" style="padding:16px;display:flex;align-items:center;gap:12px">
      <div style="width:36px;height:36px;border-radius:10px;background:${s.color}15;color:${s.color};display:flex;align-items:center;justify-content:center;font-size:16px">${s.icon}</div>
      <div><div style="font-size:11px;color:var(--text-tertiary)">${s.label}</div><strong style="font-size:18px">${s.val}</strong></div>
    </div>`).join('');
}

function renderChapterGrid(subjectId) {
  try {
    const sub = SUBJECTS[subjectId];
    if (!sub || !sub.chapters || sub.chapters.length === 0) return showEmptyState('No chapters available for this subject.');

    return `<div style="display:flex;flex-direction:column;gap:12px">
      ${sub.chapters.map((ch, idx) => {
        const p = getChapterProgress(ch.id);
        const story = getStory(ch.id) || { org: 'Unknown', title: 'Mission', scenario: 'Complete this chapter.' };
        const completion = getMissionCompletionPercent(ch.id);
        const isLocked = p.status === CHAPTER_STATUS.LOCKED;
        const isCompleted = p.status === CHAPTER_STATUS.COMPLETED;
        const isActive = p.status === CHAPTER_STATUS.IN_PROGRESS;
        const bookmarked = isBookmarked(ch.id);

        const statusIcon = isCompleted ? '✅' : isActive ? '🔵' : isLocked ? '🔒' : '⭕';
        const statusColor = isCompleted ? 'var(--success)' : isActive ? 'var(--primary)' : isLocked ? 'var(--gray-400)' : 'var(--text-secondary)';
        const diffColor = ch.difficulty === 'Hard' ? 'var(--error)' : ch.difficulty === 'Medium' ? 'var(--warning)' : 'var(--success)';

        return `
        <div class="cw-card v2-mission-card ${isLocked ? 'v2-locked' : ''} ${isActive ? 'v2-active-mission' : ''}" style="padding:0;overflow:hidden;opacity:${isLocked ? '0.6' : '1'};transition:all 0.3s" data-chapter="${ch.id}" tabindex="0" aria-label="Chapter ${idx + 1}: ${ch.name}">
          <div style="display:flex;align-items:stretch">
            <!-- Left: Status line -->
            <div style="width:4px;background:${statusColor};flex-shrink:0"></div>

            <!-- Main content -->
            <div style="flex:1;padding:16px 20px;display:flex;align-items:center;gap:16px">
              <!-- Number -->
              <div style="width:36px;height:36px;border-radius:10px;background:${isCompleted ? 'var(--success)' : isActive ? 'var(--primary)' : 'var(--gray-200)'};color:${isCompleted || isActive ? 'white' : 'var(--text-tertiary)'};display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:800;flex-shrink:0">
                ${isCompleted ? '✓' : (idx + 1)}
              </div>

              <!-- Info -->
              <div style="flex:1;min-width:0">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
                  <strong style="font-size:14px;${isLocked ? 'color:var(--text-tertiary)' : ''}">${ch.name}</strong>
                  <span style="font-size:10px;padding:2px 8px;border-radius:10px;background:${diffColor}15;color:${diffColor};font-weight:600">${ch.difficulty}</span>
                </div>
                <div style="font-size:12px;color:var(--text-tertiary)">
                  ${ch.topics ? ch.topics.length : 0} topics · ${ch.estimatedMinutes} min · ${story.org}
                </div>
                ${isActive ? `<div style="display:flex;align-items:center;gap:8px;margin-top:8px"><div style="flex:1;max-width:160px;height:4px;background:var(--gray-200);border-radius:2px;overflow:hidden"><div style="height:100%;width:${completion}%;background:var(--primary);border-radius:2px"></div></div><span style="font-size:10px;color:var(--primary);font-weight:600">${completion}%</span></div>` : ''}
                ${isCompleted ? `<div style="font-size:11px;color:var(--success);font-weight:600;margin-top:4px">✓ Completed · ${p.quizScore}/${p.quizTotal} quiz</div>` : ''}
              </div>

              <!-- Actions -->
              <div style="display:flex;align-items:center;gap:8px;flex-shrink:0">
                ${!isLocked ? `<button class="v2-bookmark-btn" data-chapter="${ch.id}" aria-label="${bookmarked ? 'Remove Bookmark' : 'Bookmark'}" style="width:32px;height:32px;border-radius:8px;border:1px solid var(--border-light);display:flex;align-items:center;justify-content:center;font-size:14px;background:${bookmarked ? 'var(--warning-light)' : 'white'};cursor:pointer">${bookmarked ? '⭐' : '☆'}</button>` : ''}
                ${isLocked ? `<span style="font-size:20px" aria-label="Locked">🔒</span>` :
                  isCompleted ? `<a href="#/mission/${ch.id}" class="v2-mission-action" style="font-size:12px;color:var(--primary);font-weight:600;text-decoration:none">Review →</a>` :
                  isActive ? `<a href="#/mission/${ch.id}" class="btn btn-primary v2-mission-action" style="padding:8px 16px;font-size:12px;border-radius:10px;text-decoration:none">Continue →</a>` :
                  `<a href="#/mission/${ch.id}" class="btn btn-outline v2-mission-action" style="padding:8px 16px;font-size:12px;border-radius:10px;text-decoration:none" data-start="${ch.id}">Start →</a>`
                }
              </div>
            </div>
          </div>
        </div>`;
      }).join('')}
    </div>`;
  } catch (err) {
    console.error(err);
    return showErrorState('Error loading chapter grid.');
  }
}

export function initMissions() {
  try {
    // Subject tab switching
    document.querySelectorAll('#missionSubjectTabs button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeSubject = btn.getAttribute('data-subject');
        // Re-render tabs
        document.querySelectorAll('#missionSubjectTabs button').forEach(b => {
          const isCurrent = b.getAttribute('data-subject') === activeSubject;
          b.style.background = isCurrent ? 'var(--primary)' : 'white';
          b.style.color = isCurrent ? 'white' : 'var(--text-primary)';
          b.style.borderColor = isCurrent ? 'var(--primary)' : 'var(--border-light)';
          b.setAttribute('aria-selected', isCurrent);
        });
        // Re-render stats and grid
        document.getElementById('missionStats').innerHTML = renderSubjectStats(activeSubject);
        document.getElementById('missionChapterGrid').innerHTML = renderChapterGrid(activeSubject);
        // Re-bind events
        bindChapterEvents();
      });
    });

    bindChapterEvents();
    refreshIcons();
  } catch(err) {
    console.error("Missions init error", err);
  }
}

function bindChapterEvents() {
  // Start mission buttons
  document.querySelectorAll('[data-start]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const chId = btn.getAttribute('data-start');
      startMission(chId);
    });
  });

  // Bookmark toggles
  document.querySelectorAll('.v2-bookmark-btn').forEach(btn => {
    makeClickable(btn, (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      const chId = btn.getAttribute('data-chapter');
      const isNowBookmarked = toggleBookmark(chId);
      btn.textContent = isNowBookmarked ? '⭐' : '☆';
      btn.style.background = isNowBookmarked ? 'var(--warning-light)' : 'white';
      btn.setAttribute('aria-label', isNowBookmarked ? 'Remove Bookmark' : 'Bookmark');
    });
  });
}
