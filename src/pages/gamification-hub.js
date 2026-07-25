// ============================================
// LMSDoors — Gamification Hub (#/progress)
// ============================================
import {
  getState, getLevelProgress, getLevel, getNextLevel, LEVELS,
  getDailyMissions, completeMission, getWeeklyChallenges,
  getMonthlyChallenge, getStreakCalendarData, getAIBuddyMessage,
  getActiveEvents, getRevisionSuggestions, getStats, getProfile,
  addXP, XP_REWARDS, claimDailyReward, canClaimDailyReward,
  openWeeklyChest, isWeeklyChestAvailable, spinWheel, canSpin,
  shouldShowMoodCheck, recordMood, isSoundEnabled, toggleSound,
  ACHIEVEMENT_DEFS, isAchievementUnlocked, playSound,
} from '../gamification.js';
import {
  showXPPopup, showMoodCheck, showDailyReward, showSpinWheel,
  showWeeklyChest, showToast, fireConfetti, showAchievementPopup,
} from '../celebrations.js';
import { refreshIcons, safeGet, safeSet, makeClickable, showEmptyState, showErrorState } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

export function renderGamificationHub() {
  const state = getState();
  const lp = getLevelProgress(state.xp.total);
  const stats = getStats();
  const missions = getDailyMissions();
  const challenges = getWeeklyChallenges();
  const monthly = getMonthlyChallenge();
  const buddy = getAIBuddyMessage();
  const events = getActiveEvents();
  const calData = getStreakCalendarData(6);
  const revisions = getRevisionSuggestions();
  const profile = getProfile();

  return `<div class="gm-hub">
    <!-- Events Banner -->
    ${events.length ? `<div class="gm-event-banner">${events.map(e => `<span>${e.icon} ${e.label}</span>`).join(' · ')}</div>` : ''}

    <!-- Hero: Level + XP + Streak -->
    <div class="gm-hero-card">
      <div class="gm-hero-left">
        <div class="gm-level-ring">
          <svg viewBox="0 0 120 120" class="gm-ring-svg">
            <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="8"/>
            <circle cx="60" cy="60" r="52" fill="none" stroke="white" stroke-width="8"
              stroke-dasharray="${Math.round(lp.progress * 327)} 327"
              stroke-linecap="round" transform="rotate(-90 60 60)"/>
          </svg>
          <div class="gm-ring-content">
            <span class="gm-ring-icon">${lp.level.icon}</span>
            <span class="gm-ring-level">Lv.${lp.level.level}</span>
          </div>
        </div>
        <div class="gm-hero-info">
          <div class="gm-hero-name">${profile.name}</div>
          <div class="gm-hero-title">${lp.level.name}</div>
          <div class="gm-xp-bar"><div class="gm-xp-bar-fill" style="width:${Math.round(lp.progress*100)}%"></div></div>
          <div class="gm-xp-text">${lp.xpInLevel.toLocaleString()} / ${lp.xpNeeded.toLocaleString()} XP to Level ${lp.next?.level || 'MAX'}</div>
        </div>
      </div>
      <div class="gm-hero-right">
        <div class="gm-hero-stat"><div class="gm-streak-flame-sm">🔥</div><strong>${state.streak.current}</strong><span>Day Streak</span></div>
        <div class="gm-hero-stat"><strong>${state.xp.total.toLocaleString()}</strong><span>Total XP</span></div>
        <div class="gm-hero-stat"><strong>${state.achievements.unlocked.length}</strong><span>Badges</span></div>
        <div class="gm-hero-stat"><strong>${stats.totalQuestionsAnswered.toLocaleString()}</strong><span>Questions</span></div>
      </div>
    </div>

    <!-- Quick Actions Row -->
    <div class="gm-actions-row">
      ${canClaimDailyReward() ? `<button class="gm-action-btn gm-action-reward" id="claimDailyBtn">🎁 Claim Daily Reward</button>` : `<button class="gm-action-btn" disabled>✅ Daily Reward Claimed</button>`}
      ${canSpin() ? `<button class="gm-action-btn gm-action-spin" id="spinWheelBtn">🎰 Daily Spin</button>` : `<button class="gm-action-btn" disabled>✅ Already Spun</button>`}
      ${isWeeklyChestAvailable() ? `<button class="gm-action-btn gm-action-chest" id="weeklyChestBtn">🎁 Open Weekly Chest</button>` : `<button class="gm-action-btn" disabled>✅ Chest Opened</button>`}
      <button class="gm-action-btn" onclick="window.location.hash='#/games'">🎮 Play Games</button>
      <button class="gm-action-btn" id="soundToggleBtn">${isSoundEnabled() ? '🔊 Sound On' : '🔇 Sound Off'}</button>
    </div>

    <!-- Main Grid: Left + Right -->
    <div class="gm-main-grid">
      <div class="gm-main-left">
        <!-- AI Buddy -->
        <div class="gm-buddy-card">
          <div class="gm-buddy-icon">${buddy.icon}</div>
          <div class="gm-buddy-text">
            <strong>AI Study Buddy</strong>
            <p>${buddy.message}</p>
          </div>
        </div>

        <!-- Daily Missions -->
        <div class="cw-card" style="margin-bottom:20px">
          <div class="cw-card-header"><h3 class="cw-card-title">📋 Daily Missions</h3><span class="gm-mission-count">${missions.length > 0 ? missions.filter(m=>m.completed).length + '/' + missions.length : '0'}</span></div>
          <div class="gm-missions-list">
            ${missions.length > 0 ? missions.map(m => `
            <div class="gm-mission-card ${m.completed ? 'completed' : ''}" data-mission="${m.id}" tabindex="0" aria-label="Mission: ${m.label}">
              <div class="gm-mission-check ${m.completed ? 'completed' : ''}">${m.completed ? '✓' : ''}</div>
              <div class="gm-mission-info">
                <span class="gm-mission-icon">${m.icon}</span>
                <div>
                  <strong>${m.label}</strong>
                  <div class="gm-mission-progress-bar"><div style="width:${Math.round((m.progress/m.target)*100)}%"></div></div>
                </div>
              </div>
              <span class="gm-mission-xp">+${m.xp} XP</span>
            </div>`).join('') : showEmptyState('No missions available today.')}
          </div>
        </div>

        <!-- Weekly Challenges -->
        <div class="cw-card" style="margin-bottom:20px">
          <div class="cw-card-header"><h3 class="cw-card-title">🏆 Weekly Challenges</h3><span class="gm-mission-count">${challenges.length > 0 ? challenges.filter(c=>c.completed).length + '/' + challenges.length : '0'}</span></div>
          <div class="gm-missions-list">
            ${challenges.length > 0 ? challenges.map(c => `
            <div class="gm-challenge-card ${c.completed ? 'completed' : ''}" tabindex="0" aria-label="Weekly Challenge: ${c.label}">
              <span class="gm-mission-icon">${c.icon}</span>
              <div style="flex:1">
                <strong>${c.label}</strong>
                <div class="gm-challenge-progress">
                  <div class="gm-challenge-bar"><div style="width:${Math.round((c.progress/c.target)*100)}%"></div></div>
                  <span>${c.progress}/${c.target}</span>
                </div>
              </div>
              <span class="gm-mission-xp">+${c.xp} XP</span>
            </div>`).join('') : showEmptyState('No weekly challenges right now.')}
          </div>
        </div>

        <!-- Monthly Challenge -->
        <div class="cw-card" style="margin-bottom:20px">
          <div class="cw-card-header"><h3 class="cw-card-title">📅 Monthly Challenge</h3></div>
          <div style="display:flex;align-items:center;gap:16px">
            <div style="flex:1">
              <strong style="font-size:15px">${monthly.label}</strong>
              <div class="gm-challenge-progress" style="margin-top:8px">
                <div class="gm-challenge-bar"><div style="width:${Math.round((monthly.progress/monthly.target)*100)}%"></div></div>
                <span>${monthly.progress}/${monthly.target}</span>
              </div>
            </div>
            <div style="text-align:center"><strong style="font-size:24px;color:var(--primary)">${Math.round((monthly.progress/monthly.target)*100)}%</strong><div style="font-size:11px;color:var(--text-tertiary)">Complete</div></div>
          </div>
        </div>

        <!-- Study Calendar -->
        <div class="cw-card" style="margin-bottom:20px">
          <div class="cw-card-header"><h3 class="cw-card-title">📊 Study Calendar</h3><span style="font-size:12px;color:var(--text-tertiary)">Last 6 months</span></div>
          <div class="gm-calendar" id="studyCalendar">
            ${renderCalendar(calData)}
          </div>
          <div class="gm-cal-legend">
            <span>Less</span>
            <div class="gm-cal-cell level-0"></div>
            <div class="gm-cal-cell level-1"></div>
            <div class="gm-cal-cell level-2"></div>
            <div class="gm-cal-cell level-3"></div>
            <div class="gm-cal-cell level-4"></div>
            <span>More</span>
          </div>
        </div>
      </div>

      <div class="gm-main-right">
        <!-- Streak Card -->
        <div class="cw-card" style="margin-bottom:20px">
          <h3 class="cw-card-title" style="margin-bottom:12px">🔥 Study Streak</h3>
          <div class="gm-streak-display">
            <div class="gm-streak-flame-lg">🔥</div>
            <strong class="gm-streak-num">${state.streak.current}</strong>
            <span>Day Streak</span>
          </div>
          <div class="gm-streak-stats">
            <div><span>Longest</span><strong>${state.streak.longest} days</strong></div>
            <div><span>This Week</span><strong>${state.streak.weeklyCount}/7</strong></div>
            <div><span>This Month</span><strong>${state.streak.monthlyCount} days</strong></div>
            <div><span>Freezes</span><strong>${state.streak.freezesRemaining} left</strong></div>
          </div>
          <div class="gm-week-dots">
            ${['M','T','W','T','F','S','S'].map((d,i) => {
              const active = i < state.streak.weeklyCount;
              return `<div class="gm-week-dot ${active?'active':''}"><span>${d}</span><div>${active?'✓':'−'}</div></div>`;
            }).join('')}
          </div>
        </div>

        <!-- Level Progress -->
        <div class="cw-card" style="margin-bottom:20px">
          <h3 class="cw-card-title" style="margin-bottom:12px">🎖️ Level Progress</h3>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${LEVELS.slice(0, 8).map(l => {
              const unlocked = state.xp.total >= l.xpRequired;
              const isCurrent = lp.level.level === l.level;
              return `<div style="display:flex;align-items:center;gap:10px;padding:6px 0;${isCurrent?'font-weight:700;':''} opacity:${unlocked?1:0.4}">
                <span style="font-size:16px">${l.icon}</span>
                <span style="flex:1;font-size:12px">${l.name}</span>
                <span style="font-size:11px;color:var(--text-tertiary)">Lv.${l.level}</span>
                ${unlocked ? '<span style="color:var(--success);font-size:11px">✓</span>' : `<span style="font-size:10px;color:var(--text-tertiary)">${l.xpRequired.toLocaleString()} XP</span>`}
              </div>`;
            }).join('')}
            <a href="#/achievements" class="cw-link" style="text-align:center;margin-top:4px">View All Levels →</a>
          </div>
        </div>

        <!-- Recent Achievements -->
        <div class="cw-card" style="margin-bottom:20px">
          <div class="cw-card-header"><h3 class="cw-card-title">🏅 Recent Badges</h3><a href="#/achievements" class="cw-link">View All →</a></div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
            ${state.achievements.unlocked.slice(-6).map(id => {
              const def = ACHIEVEMENT_DEFS.find(a => a.id === id);
              return def ? `<div style="text-align:center;padding:8px;border-radius:12px;background:var(--primary-50)">
                <div style="font-size:24px">${def.icon}</div>
                <div style="font-size:10px;font-weight:600;margin-top:2px">${def.name}</div>
              </div>` : '';
            }).join('')}
          </div>
        </div>

        <!-- Study Stats -->
        <div class="cw-card" style="margin-bottom:20px">
          <h3 class="cw-card-title" style="margin-bottom:12px">📈 Study Stats</h3>
          <div style="display:flex;flex-direction:column;gap:8px;font-size:13px">
            ${[
              {l:'Study Hours',v:`${Math.round(stats.totalStudyMinutes/60)}h`,icon:'⏰'},
              {l:'Questions Solved',v:stats.totalQuestionsAnswered.toLocaleString(),icon:'❓'},
              {l:'Accuracy',v:`${stats.totalCorrect && stats.totalQuestionsAnswered ? Math.round(stats.totalCorrect/stats.totalQuestionsAnswered*100) : 0}%`,icon:'🎯'},
              {l:'Mock Tests',v:stats.totalMockTests,icon:'📝'},
              {l:'Chapters Done',v:stats.chaptersCompleted,icon:'📖'},
              {l:'Flashcards',v:stats.flashcardsReviewed,icon:'🃏'},
              {l:'Games Played',v:stats.gamesPlayed,icon:'🎮'},
              {l:'Certificates',v:stats.certificatesEarned,icon:'🏅'},
            ].map(s => `<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--border-light)"><span>${s.icon} ${s.l}</span><strong>${s.v}</strong></div>`).join('')}
          </div>
        </div>

        <!-- Smart Revision -->
        <div class="cw-card">
          <h3 class="cw-card-title" style="margin-bottom:12px">🧠 Smart Revision</h3>
          ${revisions.length > 0 ? revisions.map(r => `
          <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border-light)" tabindex="0" aria-label="Revise topic: ${r.topic}">
            <div style="width:6px;height:6px;border-radius:50%;background:${r.priority==='high'?'var(--error)':r.priority==='medium'?'var(--warning)':'var(--success)'}"></div>
            <div style="flex:1"><strong style="font-size:12px">${r.topic}</strong><div style="font-size:10px;color:var(--text-tertiary)">${r.subject} · ${r.reason}</div></div>
          </div>`).join('') : showEmptyState('You are all caught up on revisions!')}
        </div>
      </div>
    </div>
  </div>`;
}

function renderCalendar(data) {
  // GitHub-style grid
  const weeks = [];
  let week = [];
  for (const d of data) {
    if (d.day === 0 && week.length > 0) {
      weeks.push(week);
      week = [];
    }
    const level = !d.studied ? 0 : d.minutes < 30 ? 1 : d.minutes < 60 ? 2 : d.minutes < 90 ? 3 : 4;
    week.push(`<div class="gm-cal-cell level-${level}" title="${d.date}: ${d.minutes}min"></div>`);
  }
  if (week.length) weeks.push(week);
  
  return `<div class="gm-cal-grid">${weeks.map(w => `<div class="gm-cal-week">${w.join('')}</div>`).join('')}</div>`;
}

export function initGamificationHub() {
  try {
    const reactiveRender = () => {
      const content = document.getElementById('pageContent');
      if (content) {
        content.innerHTML = renderGamificationHub();
        initGamificationHub();
      }
    };

    // Daily reward
    document.getElementById('claimDailyBtn')?.addEventListener('click', () => {
      const reward = claimDailyReward();
      if (reward) {
        showDailyReward(reward);
        setTimeout(reactiveRender, 2000);
      }
    });
  
  // Spin wheel
  document.getElementById('spinWheelBtn')?.addEventListener('click', () => {
    const result = spinWheel();
    if (result) {
      showSpinWheel(result);
    }
  });
  
  // Weekly chest
  document.getElementById('weeklyChestBtn')?.addEventListener('click', () => {
    const reward = openWeeklyChest();
    if (reward) {
      showWeeklyChest(reward);
      setTimeout(reactiveRender, 2000);
    }
  });
  
  // Sound toggle
  document.getElementById('soundToggleBtn')?.addEventListener('click', function() {
    const enabled = toggleSound();
    this.textContent = enabled ? '🔊 Sound On' : '🔇 Sound Off';
    playSound('click');
  });
  
  // Mission click (simulate completion for demo)
  document.querySelectorAll('.gm-mission-card:not(.completed)').forEach(card => {
    card.style.cursor = 'pointer';
    makeClickable(card, () => {
      const id = card.getAttribute('data-mission');
      const mission = completeMission(id);
      if (mission) {
        const result = addXP(mission.xp, 'Daily Mission');
        showXPPopup(result.xpGained, mission.label);
        card.classList.add('completed');
        card.querySelector('.gm-mission-check').classList.add('completed');
        card.querySelector('.gm-mission-check').textContent = '✓';
        playSound('correct');
      }
    });
  });
  
  // Mood check
  if (shouldShowMoodCheck()) {
    setTimeout(() => {
      showMoodCheck((mood) => {
        const response = recordMood(mood);
        showToast(response.message, 'info', 4000);
      });
    }, 2000);
  }

  refreshIcons();
  } catch (err) {
    console.error("Gamification hub init failed:", err);
  }
}
