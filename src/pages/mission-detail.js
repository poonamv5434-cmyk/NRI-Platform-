// ============================================
// LMSDoors V2 — Mission Detail (#/mission/:id)
// Story → Notes → Quiz → Boss → Complete
// ============================================

import { getChapter, getSubjectForChapter } from '../data/curriculum.js';
import { getStory } from '../data/stories.js';
import {
  getChapterProgress, startMission, markStoryRead,
  updateNotesProgress, updateQuizScore, damageBoss,
  defeatBoss, markFormulaSheetViewed, getMissionCompletionPercent,
  isBookmarked, toggleBookmark, CHAPTER_STATUS,
} from '../services/mission-engine.js';
import { addXP, playSound, logMistake } from '../gamification.js';
import { showXPPopup, fireConfetti, showMissionComplete } from '../celebrations.js';
import { refreshIcons, safeGet, safeSet, makeClickable, showEmptyState, showErrorState } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';


let activeTab = 'overview';

export function renderMissionDetail(chapterId) {
  try {
    const chapter = getChapter(chapterId);
    if (!chapter) return showEmptyState('Mission not found', '<a href="#/missions" class="btn btn-primary">Back to Missions</a>');

  const subject = chapter.subject;
  const story = getStory(chapterId);
  const progress = getChapterProgress(chapterId);
  const completion = getMissionCompletionPercent(chapterId);
  const bookmarked = isBookmarked(chapterId);

  // Auto-start if available
  if (progress.status === CHAPTER_STATUS.AVAILABLE) {
    startMission(chapterId);
  }

  const tabs = [
    { id: 'overview', icon: '📋', label: 'Overview' },
    { id: 'story', icon: '📖', label: 'Story', done: progress.storyRead },
    { id: 'notes', icon: '📝', label: 'Notes', done: progress.notesProgress >= 80 },
    { id: 'formulas', icon: '📐', label: 'Formulas', done: progress.formulaSheetViewed },
    { id: 'quiz', icon: '❓', label: 'Quiz', done: progress.quizAttempted && progress.quizScore >= progress.quizTotal * 0.6 },
    { id: 'practice', icon: '🎯', label: 'Practice', done: progress.mcqsAttempted >= 5 },
    { id: 'boss', icon: '👾', label: 'Boss', done: progress.bossDefeated },
  ];

  const overlayHTML = !progress.storyRead ? `
    <div class="v2-story-overlay" id="storyModeOverlay">
      <div class="v2-story-card">
        <div style="text-align:center;margin-bottom:24px">
          <div style="font-size:56px;margin-bottom:12px">${story.icon}</div>
          <div style="font-size:12px;color:var(--primary);font-weight:700;text-transform:uppercase;letter-spacing:1px">${story.org}</div>
          <h2 style="font-size:26px;font-weight:900;margin-top:4px">${story.title}</h2>
        </div>
        <p style="font-size:15px;line-height:1.7;color:var(--text-secondary);margin-bottom:24px">${story.scenario}</p>
        
        <div style="padding:16px;border-radius:12px;background:var(--primary-50);border-left:4px solid var(--primary);margin-bottom:24px">
          <strong style="font-size:13px;color:var(--primary);display:block;margin-bottom:4px">💡 Learning Objective</strong>
          <p style="font-size:14px;color:var(--text-secondary);line-height:1.6;margin:0">${story.learning}</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px;margin-top:32px">
          <button class="btn btn-primary" id="startMissionStoryBtn" style="padding:16px;font-size:15px;border-radius:12px;font-weight:700">
            Accept Mission · +10 XP
          </button>
          <button class="btn" id="skipStoryBtn" style="padding:12px;font-size:13px;color:var(--text-tertiary);background:transparent;border:none">
            Skip for now
          </button>
        </div>
      </div>
    </div>` : '';

  return `
    ${overlayHTML}
    <div style="max-width:900px;margin:0 auto">
    <!-- Breadcrumb -->
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:20px;font-size:12px;color:var(--text-tertiary)">
      <a href="#/missions" style="color:var(--primary);text-decoration:none;font-weight:600">Missions</a>
      <span>›</span>
      <span>${subject.name}</span>
      <span>›</span>
      <span style="color:var(--text-primary);font-weight:500">${chapter.name}</span>
    </div>

    <!-- Mission Header -->
    <div class="cw-card" style="padding:24px;margin-bottom:20px;position:relative;overflow:hidden">
      <div style="position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,${subject.color},${subject.color}80)"></div>
      <div style="display:flex;align-items:center;gap:20px">
        <div style="width:56px;height:56px;border-radius:16px;background:${subject.bg};display:flex;align-items:center;justify-content:center;font-size:28px;flex-shrink:0">${subject.icon}</div>
        <div style="flex:1">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
            <h2 style="font-size:22px;font-weight:800">${chapter.name}</h2>
            <span style="font-size:10px;padding:3px 10px;border-radius:10px;background:${chapter.difficulty === 'Hard' ? 'var(--error-light)' : chapter.difficulty === 'Medium' ? 'var(--warning-light)' : 'var(--success-light)'};color:${chapter.difficulty === 'Hard' ? 'var(--error)' : chapter.difficulty === 'Medium' ? 'var(--warning-dark)' : 'var(--success-dark)'};font-weight:700">${chapter.difficulty}</span>
          </div>
          <div style="font-size:13px;color:var(--text-secondary)">${chapter.topics.length} topics · ${chapter.estimatedMinutes} min estimated · ${story.org}</div>
          <div style="display:flex;align-items:center;gap:12px;margin-top:12px">
            <div style="flex:1;max-width:300px;height:8px;background:var(--gray-200);border-radius:4px;overflow:hidden">
              <div style="height:100%;width:${completion}%;background:${completion >= 100 ? 'var(--success)' : 'var(--primary)'};border-radius:4px;transition:width 0.5s"></div>
            </div>
            <span style="font-size:13px;font-weight:700;color:${completion >= 100 ? 'var(--success)' : 'var(--primary)'}">${completion}%</span>
          </div>
        </div>
        <button class="v2-bookmark-btn" id="missionBookmarkBtn" style="width:36px;height:36px;border-radius:10px;border:1px solid var(--border-light);display:flex;align-items:center;justify-content:center;font-size:18px;background:${bookmarked ? 'var(--warning-light)' : 'white'};cursor:pointer">${bookmarked ? '⭐' : '☆'}</button>
      </div>
    </div>

    <!-- Mission Tabs -->
    <div style="display:flex;gap:4px;margin-bottom:20px;overflow-x:auto;padding-bottom:8px" id="missionTabs">
      ${tabs.map(t => `
        <button class="v2-tab ${t.id === activeTab ? 'active' : ''}" data-tab="${t.id}" style="display:flex;align-items:center;gap:6px;padding:10px 14px;border-radius:10px;border:1px solid ${t.id === activeTab ? 'var(--primary)' : 'var(--border-light)'};background:${t.id === activeTab ? 'var(--primary)' : 'white'};color:${t.id === activeTab ? 'white' : 'var(--text-secondary)'};font-size:12px;font-weight:600;white-space:nowrap;cursor:pointer;transition:all 0.2s;position:relative">
          <span>${t.icon}</span> ${t.label}
          ${t.done ? '<span style="position:absolute;top:-4px;right:-4px;width:14px;height:14px;background:var(--success);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:8px;color:white;border:2px solid white">✓</span>' : ''}
        </button>`).join('')}
    </div>

    <!-- Tab Content -->
    <div id="missionTabContent">
      ${renderTabContent(activeTab, chapterId)}
    </div>
  </div>`;
  } catch (err) {
    console.error(err);
    return showErrorState('Error loading mission details.');
  }
}

function renderTabContent(tab, chapterId) {
  switch (tab) {
    case 'overview': return renderOverview(chapterId);
    case 'story': return renderStory(chapterId);
    case 'notes': return renderNotes(chapterId);
    case 'formulas': return renderFormulas(chapterId);
    case 'quiz': return renderQuiz(chapterId);
    case 'practice': return renderPractice(chapterId);
    case 'boss': return renderBoss(chapterId);
    default: return renderOverview(chapterId);
  }
}

function renderOverview(chapterId) {
  const ch = getChapter(chapterId);
  const story = getStory(chapterId);
  const p = getChapterProgress(chapterId);
  const completion = getMissionCompletionPercent(chapterId);

  const objectives = [
    { label: 'Read the Story', icon: '📖', done: p.storyRead, xp: 10 },
    { label: 'Complete Notes (80%+)', icon: '📝', done: p.notesProgress >= 80, xp: 25 },
    { label: 'View Formula Sheet', icon: '📐', done: p.formulaSheetViewed, xp: 5 },
    { label: 'Pass the Quiz (60%+)', icon: '❓', done: p.quizAttempted && p.quizScore >= p.quizTotal * 0.6, xp: 30 },
    { label: 'Solve 5+ MCQs', icon: '🎯', done: p.mcqsAttempted >= 5, xp: 10 },
    { label: 'Defeat the Boss', icon: '👾', done: p.bossDefeated, xp: 50 },
  ];

  return `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px">
      <!-- Left: Objectives -->
      <div class="cw-card" style="padding:20px">
        <h3 style="font-size:16px;font-weight:700;margin-bottom:16px">🎯 Mission Objectives</h3>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${objectives.map(obj => `
            <div style="display:flex;align-items:center;gap:10px;padding:10px;border-radius:10px;background:${obj.done ? 'var(--success-light)' : 'var(--bg)'};border:1px solid ${obj.done ? 'var(--success)20' : 'var(--border-light)'}">
              <div style="width:24px;height:24px;border-radius:50%;border:2px solid ${obj.done ? 'var(--success)' : 'var(--border)'};background:${obj.done ? 'var(--success)' : 'white'};display:flex;align-items:center;justify-content:center;font-size:10px;color:${obj.done ? 'white' : 'transparent'};flex-shrink:0">${obj.done ? '✓' : ''}</div>
              <span style="flex:1;font-size:13px;font-weight:500;${obj.done ? 'text-decoration:line-through;color:var(--text-tertiary)' : ''}">${obj.icon} ${obj.label}</span>
              <span style="font-size:10px;color:var(--primary);font-weight:700;background:var(--primary-50);padding:2px 8px;border-radius:10px">+${obj.xp} XP</span>
            </div>`).join('')}
        </div>
        ${completion >= 100 ? `<div style="margin-top:16px;padding:12px;border-radius:10px;background:var(--success-light);text-align:center;font-weight:700;color:var(--success-dark)">🎉 Mission Complete! +100 XP bonus</div>` : ''}
      </div>

      <!-- Right: Chapter Info -->
      <div style="display:flex;flex-direction:column;gap:16px">
        <!-- Story Preview -->
        <div class="cw-card" style="padding:20px">
          <h3 style="font-size:16px;font-weight:700;margin-bottom:8px">${story.icon} ${story.title}</h3>
          <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin-bottom:12px">${story.scenario.substring(0, 150)}...</p>
          <button class="btn btn-outline" style="font-size:12px;padding:8px 14px" data-tab-switch="story">Read Full Story →</button>
        </div>

        <!-- Topics List -->
        <div class="cw-card" style="padding:20px">
          <h3 style="font-size:16px;font-weight:700;margin-bottom:12px">📚 Topics Covered</h3>
          ${ch.topics.map(t => `
            <div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-light)">
              <div style="width:6px;height:6px;border-radius:50%;background:${t.type === 'concept' ? 'var(--primary)' : 'var(--warning)'};flex-shrink:0"></div>
              <span style="font-size:13px">${t.name}</span>
              <span style="font-size:10px;color:var(--text-tertiary);margin-left:auto;text-transform:capitalize">${t.type}</span>
            </div>`).join('')}
        </div>

        <!-- XP Summary -->
        <div class="cw-card" style="padding:16px;background:var(--primary-50);border-color:var(--primary-200)">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span style="font-size:13px;font-weight:600;color:var(--primary)">Total XP Available</span>
            <strong style="font-size:20px;color:var(--primary)">+130 XP</strong>
          </div>
        </div>
      </div>
    </div>`;
}

function renderStory(chapterId) {
  const story = getStory(chapterId);
  const ch = getChapter(chapterId);
  const p = getChapterProgress(chapterId);

  return `
    <div class="cw-card" style="padding:32px;max-width:700px;margin:0 auto">
      <div style="text-align:center;margin-bottom:24px">
        <div style="font-size:48px;margin-bottom:12px">${story.icon}</div>
        <div style="font-size:11px;color:var(--primary);font-weight:700;text-transform:uppercase;letter-spacing:1px">${story.org}</div>
        <h2 style="font-size:24px;font-weight:800;margin-top:4px">${story.title}</h2>
      </div>
      <p style="font-size:15px;line-height:1.8;color:var(--text-secondary);margin-bottom:24px">${story.scenario}</p>
      <div style="padding:16px;border-radius:12px;background:var(--primary-50);border-left:4px solid var(--primary);margin-bottom:24px">
        <strong style="font-size:12px;color:var(--primary);display:block;margin-bottom:4px">💡 Why This Matters</strong>
        <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin:0">${story.learning}</p>
      </div>
      <div style="padding:16px;border-radius:12px;background:var(--warning-light);margin-bottom:24px">
        <strong style="font-size:12px;color:var(--warning-dark);display:block;margin-bottom:4px">🤔 Think About This</strong>
        <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin:0">${story.question}</p>
      </div>
      <div style="text-align:center">
        ${p.storyRead ? '<div style="color:var(--success);font-weight:600;font-size:13px">✅ Story Read · +10 XP earned</div>' :
          `<button class="btn btn-primary" id="markStoryReadBtn" style="padding:12px 32px">Mark as Read · +10 XP</button>`}
      </div>
    </div>`;
}

function renderNotes(chapterId) {
  const ch = getChapter(chapterId);
  const p = getChapterProgress(chapterId);

  return `
    <div class="cw-card" style="padding:0;overflow:hidden">
      <!-- Notes Header (Sticky) -->
      <div style="position:sticky;top:0;background:rgba(255,255,255,0.9);backdrop-filter:blur(8px);border-bottom:1px solid var(--border-light);padding:16px 24px;z-index:10;display:flex;align-items:center;justify-content:space-between">
        <div>
          <h3 style="font-size:18px;font-weight:800">📝 Chapter Notes</h3>
          <div style="font-size:12px;color:var(--text-tertiary);margin-top:2px">⏱️ Est. reading time: ${Math.round(ch.estimatedMinutes * 0.4)} mins</div>
        </div>
        <div style="display:flex;align-items:center;gap:12px">
          <div style="display:flex;align-items:center;gap:8px;background:var(--bg);padding:6px 12px;border-radius:20px;border:1px solid var(--border-light)">
            <div style="width:100px;height:6px;background:var(--gray-200);border-radius:3px;overflow:hidden">
              <div id="notesProgressBar" style="height:100%;width:${p.notesProgress}%;background:var(--primary);border-radius:3px;transition:width 0.3s"></div>
            </div>
            <span id="notesProgressText" style="font-size:11px;color:var(--primary);font-weight:700">${p.notesProgress}%</span>
          </div>
          <button class="btn btn-outline" style="padding:6px 12px;font-size:12px;border-radius:8px;display:flex;align-items:center;gap:6px" title="Ask AI for help">
            <span style="font-size:14px">🤖</span> Ask AI
          </button>
        </div>
      </div>

      <div style="padding:24px" id="notesContentArea">
        ${ch.topics.map((t, i) => `
          <div class="v2-note-section" style="margin-bottom:28px;padding:24px;border-radius:16px;border:1px solid var(--border-light);background:var(--bg);position:relative">
            <!-- Bookmark -->
            <button class="v2-note-bookmark" style="position:absolute;top:20px;right:20px;background:white;border:1px solid var(--border-light);border-radius:8px;width:32px;height:32px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--text-tertiary);transition:all 0.2s" title="Bookmark topic">
              🔖
            </button>
            
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
              <span style="font-size:14px;font-weight:900;color:var(--primary);background:var(--primary-100);width:28px;height:28px;display:flex;align-items:center;justify-content:center;border-radius:8px">${i + 1}</span>
              <h4 style="font-size:18px;font-weight:800">${t.name}</h4>
              <span style="font-size:10px;padding:3px 10px;border-radius:10px;background:${t.type === 'concept' ? 'var(--info-light)' : 'var(--warning-light)'};color:${t.type === 'concept' ? 'var(--info-dark)' : 'var(--warning-dark)'};text-transform:uppercase;font-weight:800;letter-spacing:0.5px">${t.type}</span>
            </div>
            
            <div style="font-size:15px;color:var(--text-secondary);line-height:1.8;margin-bottom:20px">
              <p>This section covers the fundamental aspects of <strong>${t.name}</strong>. Here you will learn the core principles, important definitions, and how to apply them to solve complex problems.</p>
              
              <!-- Inline Formula Card (Demo) -->
              ${i % 2 === 0 ? `
              <div style="margin:16px 0;padding:16px;border-radius:12px;background:white;border:1px solid var(--primary-200);border-left:4px solid var(--primary)">
                <div style="font-size:11px;color:var(--primary);font-weight:700;text-transform:uppercase;margin-bottom:8px">Key Formula</div>
                <div style="font-family:'Courier New',monospace;font-size:18px;font-weight:700;text-align:center;padding:10px 0">F = m × a</div>
              </div>` : ''}
              
              <!-- Inline Flashcard (Demo) -->
              ${i % 2 !== 0 ? `
              <div class="v2-inline-flashcard" style="margin:16px 0;padding:20px;border-radius:12px;background:var(--warning-light);border:1px solid #FDE68A;text-align:center;cursor:pointer;transition:transform 0.3s">
                <div style="font-size:11px;color:var(--warning-dark);font-weight:700;text-transform:uppercase;margin-bottom:12px">Quick Recall (Click to flip)</div>
                <div class="v2-fc-front" style="font-size:16px;font-weight:600">What is the SI unit for ${t.name}?</div>
                <div class="v2-fc-back" style="display:none;font-size:16px;font-weight:700;color:var(--primary);margin-top:12px">Standard Unit (e.g. Joules/Newtons)</div>
              </div>` : ''}
              
              <!-- Expandable Example -->
              <details style="margin:16px 0;background:white;border:1px solid var(--border-light);border-radius:12px;overflow:hidden">
                <summary style="padding:14px 16px;font-weight:600;cursor:pointer;background:var(--gray-50);user-select:none">View Worked Example</summary>
                <div style="padding:16px;border-top:1px solid var(--border-light)">
                  <p style="margin-top:0">If a 5kg mass accelerates at 2m/s², what is the net force?</p>
                  <div style="padding:12px;background:var(--gray-50);border-radius:8px;font-family:monospace;font-size:13px">
                    F = m × a<br>
                    F = 5kg × 2m/s²<br>
                    F = 10 Newtons
                  </div>
                </div>
              </details>
            </div>
            
            <div style="display:flex;gap:12px;margin-top:20px;padding-top:16px;border-top:1px dashed var(--border-light)">
              <button class="btn btn-outline" style="font-size:12px;padding:8px 16px;border-radius:8px;flex:1"><span style="margin-right:6px">🧠</span> Practice MCQs</button>
              <button class="btn btn-outline" style="font-size:12px;padding:8px 16px;border-radius:8px;flex:1" onclick="window.open('#/ai-tutor', '_self')"><span style="margin-right:6px">🤖</span> Explain to me</button>
            </div>
          </div>`).join('')}
        
        <div style="text-align:center;margin-top:32px;padding:32px;background:var(--primary-50);border-radius:16px;border:1px dashed var(--primary-200)">
          <div style="font-size:40px;margin-bottom:16px">🎓</div>
          <h4 style="font-size:18px;font-weight:800;margin-bottom:8px">Ready to lock it in?</h4>
          <p style="font-size:14px;color:var(--text-secondary);margin-bottom:20px">Marking these notes as complete will award you 25 XP and update your progress.</p>
          <button class="btn btn-primary" id="markNotesCompleteBtn" style="padding:14px 40px;font-size:15px;border-radius:12px;font-weight:700;box-shadow:var(--shadow-md)" ${p.notesProgress >= 100 ? 'disabled' : ''}>
            ${p.notesProgress >= 100 ? '✅ Notes Completed' : 'Mark Notes as Read · +25 XP'}
          </button>
        </div>
      </div>
    </div>`;
}

function renderFormulas(chapterId) {
  const ch = getChapter(chapterId);
  const p = getChapterProgress(chapterId);

  if (!ch.formulas || ch.formulas.length === 0) {
    return `<div class="cw-card" style="padding:40px;text-align:center"><p style="color:var(--text-tertiary)">No formulas for this chapter.</p></div>`;
  }

  return `
    <div class="cw-card" style="padding:24px">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
        <h3 style="font-size:18px;font-weight:700">📐 Formula Sheet</h3>
        ${p.formulaSheetViewed ? '<span style="font-size:12px;color:var(--success);font-weight:600">✅ Viewed</span>' : ''}
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px">
        ${ch.formulas.map((f, i) => `
          <div style="padding:20px;border-radius:14px;background:var(--bg);border:1px solid var(--border-light);text-align:center">
            <div style="font-size:20px;font-weight:700;font-family:'Courier New',monospace;color:var(--text-primary);margin-bottom:4px">${f}</div>
          </div>`).join('')}
      </div>
      ${!p.formulaSheetViewed ? `<div style="text-align:center;margin-top:20px"><button class="btn btn-primary" id="markFormulasViewedBtn" style="padding:10px 24px;font-size:13px">Mark as Viewed · +5 XP</button></div>` : ''}
    </div>`;
}

function renderQuiz(chapterId) {
  const ch = getChapter(chapterId);
  const p = getChapterProgress(chapterId);

  // Generate quiz questions from chapter topics
  const questions = ch.topics.slice(0, 5).map((t, i) => ({
    q: `Which of the following best describes ${t.name}?`,
    opts: [
      `A fundamental ${t.type} in ${ch.name}`,
      `An unrelated topic`,
      `A formula from another chapter`,
      `None of the above`,
    ],
    answer: 0,
  }));

  return `
    <div class="cw-card" style="padding:24px">
      <h3 style="font-size:18px;font-weight:700;margin-bottom:4px">❓ Chapter Quiz</h3>
      <p style="font-size:13px;color:var(--text-secondary);margin-bottom:20px">Test your understanding. Score 60%+ to complete this objective.</p>
      ${p.quizAttempted ? `
        <div style="text-align:center;padding:32px">
          <div style="font-size:48px;margin-bottom:12px">${p.quizScore >= p.quizTotal * 0.6 ? '🎉' : '😔'}</div>
          <h3 style="margin-bottom:8px">Score: ${p.quizScore}/${p.quizTotal}</h3>
          <p style="color:var(--text-secondary);margin-bottom:20px">${p.quizScore >= p.quizTotal * 0.6 ? 'Great job! Objective completed.' : 'Keep studying and try again!'}</p>
          <button class="btn btn-outline" id="retakeQuizBtn">Retake Quiz</button>
        </div>` : `
        <div id="quizContainer">
          ${questions.map((q, i) => `
            <div class="v2-quiz-question" data-q="${i}" style="margin-bottom:16px;padding:16px;border-radius:12px;border:1px solid var(--border-light)">
              <div style="font-size:13px;font-weight:600;margin-bottom:10px"><span style="color:var(--primary)">Q${i + 1}.</span> ${q.q}</div>
              ${q.opts.map((opt, j) => `
                <label style="display:flex;align-items:center;gap:8px;padding:8px;border-radius:8px;cursor:pointer;margin-bottom:4px;transition:background 0.2s" class="v2-quiz-option">
                  <input type="radio" name="q${i}" value="${j}" style="accent-color:var(--primary)">
                  <span style="font-size:13px">${opt}</span>
                </label>`).join('')}
            </div>`).join('')}
          <button class="btn btn-primary" id="submitQuizBtn" style="padding:12px 32px">Submit Quiz</button>
        </div>`}
    </div>`;
}

function renderPractice(chapterId) {
  const ch = getChapter(chapterId);
  const p = getChapterProgress(chapterId);

  return `
    <div class="cw-card" style="padding:24px">
      <h3 style="font-size:18px;font-weight:700;margin-bottom:4px">🎯 Practice MCQs</h3>
      <p style="font-size:13px;color:var(--text-secondary);margin-bottom:8px">Solve at least 5 MCQs to complete this objective.</p>
      <div style="font-size:12px;color:var(--primary);font-weight:600;margin-bottom:20px">Progress: ${p.mcqsCorrect}/${p.mcqsAttempted} correct (${p.mcqsAttempted} attempted)</div>
      <div id="practiceArea">
        <div style="padding:16px;border-radius:12px;border:1px solid var(--border-light);margin-bottom:12px">
          <div style="font-size:13px;font-weight:600;margin-bottom:10px"><span style="color:var(--primary)">MCQ.</span> A fundamental concept in ${ch.name} involves which principle?</div>
          ${['The primary concept studied in this chapter', 'An unrelated formula', 'A different subject entirely', 'None of the above'].map((opt, j) => `
            <button class="gm-option-btn v2-mcq-option" data-correct="${j === 0 ? 'true' : 'false'}" style="margin-bottom:6px">${opt}</button>`).join('')}
        </div>
      </div>
    </div>`;
}

function renderBoss(chapterId) {
  const ch = getChapter(chapterId);
  const p = getChapterProgress(chapterId);
  const subject = getSubjectForChapter(chapterId);
  const bossName = `The ${ch.name} Guardian`;

  if (p.bossDefeated) {
    return `
      <div class="cw-card" style="padding:40px;text-align:center">
        <div style="font-size:64px;margin-bottom:12px;opacity:0.5;filter:grayscale(1)">👹</div>
        <h3 style="margin-bottom:8px;color:var(--success)">Boss Defeated! 🎉</h3>
        <p style="color:var(--text-secondary)">You've conquered ${bossName}. +50 XP earned!</p>
      </div>`;
  }

  return `
    <div class="cw-card" style="padding:32px;text-align:center">
      <div style="font-size:80px;margin-bottom:8px" id="bossSprite">👹</div>
      <h3 style="margin-bottom:4px">${bossName}</h3>
      <p style="font-size:13px;color:var(--text-secondary);margin-bottom:20px">Answer correctly to deal damage. Wrong answers heal the boss!</p>
      <div style="max-width:300px;margin:0 auto 24px">
        <div class="gm-hp-bar"><div class="gm-hp-fill" id="bossHPBar" style="width:${p.bossHP}%"></div><div class="gm-hp-text" id="bossHPText">${p.bossHP}/100 HP</div></div>
      </div>
      <div id="bossQuestionArea" style="max-width:500px;margin:0 auto">
        <div style="font-size:14px;font-weight:600;margin-bottom:16px" id="bossQuestion">What is the core principle of ${ch.name}?</div>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${['The fundamental concepts covered in this chapter', 'An unrelated topic from biology', 'A cooking recipe', 'Random text with no meaning'].map((opt, j) => `
            <button class="gm-option-btn v2-boss-option" data-correct="${j === 0 ? 'true' : 'false'}">${opt}</button>`).join('')}
        </div>
      </div>
    </div>`;
}

// ============================================
// INIT — Event Handlers
// ============================================
export function initMissionDetail(chapterId) {
  if (!chapterId) return;

  try {
    // Tab switching
  document.querySelectorAll('#missionTabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      activeTab = btn.getAttribute('data-tab');
      document.querySelectorAll('#missionTabs button').forEach(b => {
        const isActive = b.getAttribute('data-tab') === activeTab;
        b.style.background = isActive ? 'var(--primary)' : 'white';
        b.style.color = isActive ? 'white' : 'var(--text-secondary)';
        b.style.borderColor = isActive ? 'var(--primary)' : 'var(--border-light)';
      });
      document.getElementById('missionTabContent').innerHTML = renderTabContent(activeTab, chapterId);
      bindTabEvents(chapterId);
    });
  });

  // Tab switch from overview
  document.querySelectorAll('[data-tab-switch]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tab = btn.getAttribute('data-tab-switch');
      document.querySelector(`[data-tab="${tab}"]`)?.click();
    });
  });

  // Bookmark
  document.getElementById('missionBookmarkBtn')?.addEventListener('click', function() {
    const isNow = toggleBookmark(chapterId);
    this.textContent = isNow ? '⭐' : '☆';
    this.style.background = isNow ? 'var(--warning-light)' : 'white';
  });

  bindTabEvents(chapterId);
  refreshIcons();
  } catch(err) {
    console.error("Mission detail init error:", err);
  }
}

function bindTabEvents(chapterId) {
  // Story read button (from Story Tab)
  document.getElementById('markStoryReadBtn')?.addEventListener('click', function() {
    markStoryRead(chapterId);
    playSound('correct');
    showXPPopup(10, 'Story Read');
    this.textContent = '✅ Story Read · +10 XP earned';
    this.disabled = true;
  });

  // Story overlay accept button
  document.getElementById('startMissionStoryBtn')?.addEventListener('click', () => {
    markStoryRead(chapterId);
    playSound('correct');
    showXPPopup(10, 'Story Read');
    const overlay = document.getElementById('storyModeOverlay');
    if (overlay) {
      overlay.style.opacity = '0';
      setTimeout(() => overlay.remove(), 300);
    }
    // Also update the story tab button if it exists
    const storyTabBtn = document.getElementById('markStoryReadBtn');
    if (storyTabBtn) {
      storyTabBtn.textContent = '✅ Story Read · +10 XP earned';
      storyTabBtn.disabled = true;
    }
  });

  // Story overlay skip button
  document.getElementById('skipStoryBtn')?.addEventListener('click', () => {
    const overlay = document.getElementById('storyModeOverlay');
    if (overlay) {
      overlay.style.opacity = '0';
      setTimeout(() => overlay.remove(), 300);
    }
  });

  // Notes complete
  document.getElementById('markNotesCompleteBtn')?.addEventListener('click', function() {
    updateNotesProgress(chapterId, 100);
    playSound('correct');
    showXPPopup(25, 'Notes Completed');
    this.textContent = '✅ Notes Completed';
    this.disabled = true;
    
    // Update progress bar
    const bar = document.getElementById('notesProgressBar');
    const text = document.getElementById('notesProgressText');
    if (bar) bar.style.width = '100%';
    if (text) text.textContent = '100%';
  });

  // Inline Flashcard Flip
  document.querySelectorAll('.v2-inline-flashcard').forEach(fc => {
    fc.addEventListener('click', function() {
      const front = this.querySelector('.v2-fc-front');
      const back = this.querySelector('.v2-fc-back');
      if (back.style.display === 'none') {
        front.style.display = 'none';
        back.style.display = 'block';
        this.style.background = 'var(--success-light)';
        this.style.borderColor = 'var(--success)';
      } else {
        front.style.display = 'block';
        back.style.display = 'none';
        this.style.background = 'var(--warning-light)';
        this.style.borderColor = '#FDE68A';
      }
    });
  });

  // Scroll tracking for Notes progress
  const contentArea = document.getElementById('notesContentArea');
  if (contentArea && getChapterProgress(chapterId).notesProgress < 100) {
    // A simple intersection observer or scroll listener could go here
    // For this prototype, we'll increment progress slightly on clicks within notes
    contentArea.addEventListener('click', () => {
      let p = getChapterProgress(chapterId).notesProgress;
      if (p < 80) {
        p = Math.min(80, p + 10);
        updateNotesProgress(chapterId, p);
        const bar = document.getElementById('notesProgressBar');
        const text = document.getElementById('notesProgressText');
        if (bar) bar.style.width = p + '%';
        if (text) text.textContent = p + '%';
      }
    });
  }

  // Formulas viewed
  document.getElementById('markFormulasViewedBtn')?.addEventListener('click', function() {
    markFormulaSheetViewed(chapterId);
    playSound('correct');
    showXPPopup(5, 'Formula Sheet');
    this.textContent = '✅ Viewed';
    this.disabled = true;
  });

  // Quiz submit
  document.getElementById('submitQuizBtn')?.addEventListener('click', () => {
    const questions = document.querySelectorAll('.v2-quiz-question');
    let correct = 0;
    questions.forEach((q, i) => {
      const selected = q.querySelector('input:checked');
      if (selected && parseInt(selected.value) === 0) correct++;
    });
    updateQuizScore(chapterId, correct, questions.length);
    playSound(correct >= questions.length * 0.6 ? 'correct' : 'wrong');
    showXPPopup(Math.round((correct / questions.length) * 30), 'Quiz Complete');
    document.getElementById('missionTabContent').innerHTML = renderQuiz(chapterId);
    bindTabEvents(chapterId);
  });

  // Retake quiz
  document.getElementById('retakeQuizBtn')?.addEventListener('click', () => {
    const p = getChapterProgress(chapterId);
    p.quizAttempted = false;
    document.getElementById('missionTabContent').innerHTML = renderQuiz(chapterId);
    bindTabEvents(chapterId);
  });

  // MCQ options
  document.querySelectorAll('.v2-mcq-option').forEach(btn => {
    btn.addEventListener('click', function() {
      const isCorrect = this.getAttribute('data-correct') === 'true';
      this.classList.add(isCorrect ? 'correct' : 'wrong');
      playSound(isCorrect ? 'correct' : 'wrong');
      const { updateMCQProgress } = { updateMCQProgress: () => {} }; // Import already at top
      if (isCorrect) {
        const p = getChapterProgress(chapterId);
        p.mcqsCorrect++;
        p.mcqsAttempted++;
        showXPPopup(2, 'MCQ Correct');
      } else {
        const p = getChapterProgress(chapterId);
        p.mcqsAttempted++;
      }
      document.querySelectorAll('.v2-mcq-option').forEach(b => b.disabled = true);
    });
  });

  // Boss options
  document.querySelectorAll('.v2-boss-option').forEach(btn => {
    btn.addEventListener('click', function() {
      const isCorrect = this.getAttribute('data-correct') === 'true';
      this.classList.add(isCorrect ? 'correct' : 'wrong');
      playSound(isCorrect ? 'correct' : 'wrong');
      document.querySelectorAll('.v2-boss-option').forEach(b => b.disabled = true);

      if (isCorrect) {
        const remainingHP = damageBoss(chapterId, 35);
        document.getElementById('bossHPBar').style.width = remainingHP + '%';
        document.getElementById('bossHPText').textContent = `${remainingHP}/100 HP`;
        const sprite = document.getElementById('bossSprite');
        sprite.style.transform = 'scale(0.8) rotate(10deg)';
        setTimeout(() => sprite.style.transform = '', 300);

        if (remainingHP <= 0) {
          fireConfetti(3000);
          showXPPopup(50, 'Boss Defeated!');
          
          // Phase 9: Mission Complete Check
          setTimeout(() => {
            const completionPercent = getMissionCompletionPercent(chapterId);
            if (completionPercent >= 100) {
              showMissionComplete(chapter.name);
            }
          }, 1000);
          
          setTimeout(() => {
            document.getElementById('missionTabContent').innerHTML = renderBoss(chapterId);
          }, 1500);
        }
      } else {
        const p = getChapterProgress(chapterId);
        p.bossHP = Math.min(100, p.bossHP + 10);
        document.getElementById('bossHPBar').style.width = p.bossHP + '%';
        document.getElementById('bossHPText').textContent = `${p.bossHP}/100 HP`;

        // Phase C: Adaptive Difficulty Recommendation
        if (p.bossHP >= 120) {
          showXPPopup(0, 'Recommendation: Review Notes first!');
        }

        // Phase D: Log mistake
        const qText = document.getElementById('bossQuestion')?.innerText || 'Boss question';
        const myAns = this.innerText;
        const corrEl = Array.from(this.parentElement.children).find(el => el.getAttribute('data-correct') === 'true');
        logMistake(chapterId, 'boss', qText, corrEl ? corrEl.innerText : '', 'Review the fundamental principle of this topic in the notes.');
      }

      // Load next question after delay
      setTimeout(() => {
        document.querySelectorAll('.v2-boss-option').forEach(b => {
          b.disabled = false;
          b.classList.remove('correct', 'wrong');
        });
      }, 1200);
    });
  });
}
