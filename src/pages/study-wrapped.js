// ============================================
// LMSDoors V2 — Monthly Study Wrapped (#/wrapped)
// Spotify Wrapped-style monthly summary
// ============================================

import { getState, getLevelProgress } from '../gamification.js';
import { getOverallProgress, getSubjectProgress, getMissionState } from '../services/mission-engine.js';
import { SUBJECTS } from '../data/curriculum.js';
import { refreshIcons, showEmptyState } from '../services/ui-utils.js';

export function renderStudyWrapped() {
  let gmState, overall, stats, lp, missionState;
  
  try {
    gmState = getState();
    overall = getOverallProgress();
    stats = gmState?.stats || { totalStudyMinutes: 0, totalQuestionsAnswered: 0 };
    lp = getLevelProgress(gmState?.xp?.total || 0);
    missionState = getMissionState();
  } catch(e) {
    console.error("Failed to fetch study data", e);
    return showEmptyState('📊', 'No Data Yet', 'Study data could not be loaded.');
  }

  if (!gmState || !gmState.stats) {
    return showEmptyState('📊', 'Not Enough Data', "We need more study data to generate your wrapped. Keep learning!");
  }

  const monthName = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Find strongest & weakest
  const subjectStats = Object.values(SUBJECTS).map(sub => ({
    ...sub,
    progress: getSubjectProgress(sub.id),
  })).sort((a, b) => b.progress.percent - a.progress.percent);

  const strongest = subjectStats[0];
  const weakest = subjectStats[subjectStats.length - 1];

  // Cards data
  const wrappedCards = [
    {
      title: 'Your Month in Numbers',
      content: `
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:20px">
          <div class="v2-wrapped-stat"><div style="font-size:32px;font-weight:900">${Math.round(stats.totalStudyMinutes / 60)}h</div><div style="font-size:12px;opacity:0.8;margin-top:4px">Hours Studied</div></div>
          <div class="v2-wrapped-stat"><div style="font-size:32px;font-weight:900">${stats.totalQuestionsAnswered.toLocaleString()}</div><div style="font-size:12px;opacity:0.8;margin-top:4px">Questions Solved</div></div>
          <div class="v2-wrapped-stat"><div style="font-size:32px;font-weight:900">${overall.completed}</div><div style="font-size:12px;opacity:0.8;margin-top:4px">Chapters Completed</div></div>
          <div class="v2-wrapped-stat"><div style="font-size:32px;font-weight:900">${gmState.streak.current}</div><div style="font-size:12px;opacity:0.8;margin-top:4px">Day Streak 🔥</div></div>
        </div>`,
    },
    {
      title: `You're Level ${lp.level.level}`,
      content: `
        <div style="margin-top:20px;text-align:center">
          <div style="font-size:72px;margin-bottom:8px">${lp.level.icon}</div>
          <div style="font-size:24px;font-weight:800;margin-bottom:4px">${lp.level.name}</div>
          <div style="font-size:14px;opacity:0.8">${gmState.xp.total.toLocaleString()} Total XP</div>
          <div style="margin-top:16px;max-width:200px;margin-left:auto;margin-right:auto">
            <div style="height:8px;background:rgba(255,255,255,0.2);border-radius:4px;overflow:hidden">
              <div style="height:100%;width:${Math.round(lp.progress * 100)}%;background:white;border-radius:4px"></div>
            </div>
            <div style="font-size:11px;opacity:0.7;margin-top:4px">${Math.round(lp.progress * 100)}% to next level</div>
          </div>
        </div>`,
    },
    {
      title: 'Strongest Subject',
      content: `
        <div style="margin-top:24px;text-align:center">
          <div style="font-size:64px;margin-bottom:8px">${strongest.icon}</div>
          <div style="font-size:28px;font-weight:800;margin-bottom:8px">${strongest.name}</div>
          <div style="font-size:16px;opacity:0.8">${strongest.progress.completed}/${strongest.progress.total} chapters complete</div>
          <div style="font-size:14px;opacity:0.6;margin-top:4px">${strongest.progress.percent}% mastery</div>
        </div>`,
    },
    {
      title: 'Phase E: Monthly AI Action Plan',
      content: `
        <div style="margin-top:16px">
          <p style="font-size:14px;line-height:1.6;opacity:0.9;margin-bottom:16px">Based on your learning DNA and recent mock test performance, here is your customized plan for next month:</p>
          <ul style="padding-left:20px;font-size:14px;line-height:1.6;opacity:0.9;margin-bottom:16px">
            <li style="margin-bottom:8px">Shift focus to <strong>${gmState.onboarding?.weakSubjects?.[0] || weakest.name}</strong> to close the gap.</li>
            <li style="margin-bottom:8px">Your optimal study window is <strong>${gmState.dna?.bestTime || 'Night'}</strong>. I have scheduled 2 heavy sessions per week during this time.</li>
            <li style="margin-bottom:8px">Clear your <a href="#/mistakes" style="color:white;text-decoration:underline">Mistake Notebook</a> queue twice a week.</li>
          </ul>
          <button style="width:100%;padding:12px;border-radius:12px;background:rgba(255,255,255,0.2);color:white;font-weight:700;border:none;cursor:pointer">Apply Plan to Dashboard</button>
        </div>
      `
    },
    {
      title: 'Area to Improve',
      content: `
        <div style="margin-top:24px;text-align:center">
          <div style="font-size:64px;margin-bottom:8px">${weakest.icon}</div>
          <div style="font-size:28px;font-weight:800;margin-bottom:8px">${weakest.name}</div>
          <div style="font-size:16px;opacity:0.8">Only ${weakest.progress.percent}% complete</div>
          <div style="font-size:14px;opacity:0.6;margin-top:8px">💪 Let's focus here next month!</div>
        </div>`,
    },
    {
      title: 'Achievements Unlocked',
      content: `
        <div style="margin-top:20px;text-align:center">
          <div style="font-size:48px;margin-bottom:12px">🏆</div>
          <div style="font-size:32px;font-weight:900">${gmState.achievements.unlocked.length}</div>
          <div style="font-size:14px;opacity:0.8;margin-top:4px">Badges Earned</div>
          <div style="display:flex;justify-content:center;gap:8px;margin-top:16px;flex-wrap:wrap">
            ${gmState.achievements.unlocked.slice(0, 6).map(() => `<div style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;font-size:16px">⭐</div>`).join('')}
          </div>
        </div>`,
    },
    {
      title: `${monthName} Summary`,
      content: `
        <div style="margin-top:20px">
          <div style="display:flex;flex-direction:column;gap:12px">
            ${Object.values(SUBJECTS).map(sub => {
              const sp = getSubjectProgress(sub.id);
              return `
              <div style="display:flex;align-items:center;gap:12px">
                <span style="font-size:20px">${sub.icon}</span>
                <div style="flex:1">
                  <div style="font-size:13px;font-weight:600">${sub.name}</div>
                  <div style="height:4px;background:rgba(255,255,255,0.2);border-radius:2px;margin-top:4px;overflow:hidden"><div style="height:100%;width:${sp.percent}%;background:white;border-radius:2px"></div></div>
                </div>
                <span style="font-size:12px;opacity:0.8">${sp.percent}%</span>
              </div>`;
            }).join('')}
          </div>
          <div style="text-align:center;margin-top:24px;font-size:14px;opacity:0.8">
            You're doing great! Keep going. 🚀
          </div>
        </div>`,
    },
  ];

  return `<div style="max-width:600px;margin:0 auto">
    <!-- Header -->
    <div style="text-align:center;margin-bottom:32px">
      <h2 style="font-size:32px;font-weight:900">Your Study Wrapped ✨</h2>
      <p style="font-size:14px;color:var(--text-secondary)">${monthName} — A look at your learning journey</p>
    </div>

    <!-- Wrapped Cards -->
    <div style="display:flex;flex-direction:column;gap:20px" id="wrappedCards">
      ${wrappedCards.map((card, i) => `
        <div class="v2-wrapped-card v2-card-enter" style="animation-delay:${i * 0.15}s;min-height:300px;display:flex;flex-direction:column;justify-content:center">
          <div style="position:relative;z-index:1">
            <div style="font-size:11px;text-transform:uppercase;letter-spacing:2px;opacity:0.6;margin-bottom:8px">LMSDoors Wrapped</div>
            <h3 style="font-size:22px;font-weight:800">${card.title}</h3>
            ${card.content}
          </div>
        </div>`).join('')}
    </div>

    <!-- Share Button -->
    <div style="text-align:center;margin-top:28px;margin-bottom:40px">
      <button class="btn btn-primary" style="padding:14px 40px;font-size:15px;border-radius:14px;background:var(--gradient-primary)">
        Share Your Wrapped 🎉
      </button>
      <p style="font-size:12px;color:var(--text-tertiary);margin-top:8px">Coming soon: Share on social media</p>
    </div>
  </div>`;
}

export function initStudyWrapped() {
  // Stagger card entrance animations
  document.querySelectorAll('.v2-wrapped-card').forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 200 + i * 150);
  });
  refreshIcons();
}
