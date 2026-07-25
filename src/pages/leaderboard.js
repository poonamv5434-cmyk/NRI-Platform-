// ============================================
// LMSDoors — Leaderboard Page (#/leaderboard)
// ============================================
import {
  getState, getLeaderboard, getLevel, getLevelProgress, getProfile, playSound,
} from '../gamification.js';
import { refreshIcons, safeGet, safeSet, makeClickable, showEmptyState, showErrorState } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

let timeScope = 'weekly';
let socialScope = 'all';

export function renderLeaderboard() {
  const state = getState();
  const profile = getProfile();
  const lp = getLevelProgress(state.xp.total);
  const students = getLeaderboard(timeScope);
  const me = students.find(s => s.isMe);
  const top3 = students.slice(0, 3);

  return `<div class="gm-hub">
    <!-- Header -->
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px">
      <div><h2 style="font-size:24px;font-weight:800">🏆 Leaderboard</h2><p style="font-size:13px;color:var(--text-tertiary)">Compete with students across the platform.</p></div>
      <label style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-secondary);cursor:pointer">
        <input type="checkbox" id="hideProfileToggle" ${profile.hideFromLeaderboard ? 'checked' : ''} style="accent-color:var(--primary)">
        Hide my profile
      </label>
    </div>

    <!-- Time Scope Tabs -->
    <div class="gm-filter-tabs" id="lbTimeTabs" style="margin-bottom:12px">
      ${['daily','weekly','monthly','all'].map(s => `<button class="${timeScope===s?'active':''}" data-scope="${s}">${s.charAt(0).toUpperCase()+s.slice(1)}</button>`).join('')}
    </div>

    <!-- Social Scope -->
    <div class="gm-filter-tabs gm-filter-secondary" id="lbSocialTabs" style="margin-bottom:24px">
      ${[{id:'all',label:'Everyone'},{id:'friends',label:'Friends'},{id:'city',label:'City'},{id:'school',label:'School'},{id:'country',label:'Country'}].map(s => `<button class="${socialScope===s.id?'active':''}" data-scope="${s.id}">${s.label}</button>`).join('')}
    </div>

    <!-- Podium (Top 3) -->
    <div class="gm-lb-podium">
      ${top3.length >= 3 ? `
      <!-- 2nd Place -->
      <div class="gm-lb-podium-item gm-lb-second">
        <div class="gm-lb-avatar-ring silver"><span>${top3[1].avatar}</span></div>
        <strong>${top3[1].name.split(' ')[0]}</strong>
        <span class="gm-lb-xp">${top3[1].xp.toLocaleString()} XP</span>
        <div class="gm-lb-podium-bar">2</div>
      </div>
      <!-- 1st Place -->
      <div class="gm-lb-podium-item gm-lb-first">
        <div class="gm-lb-crown">👑</div>
        <div class="gm-lb-avatar-ring gold"><span>${top3[0].avatar}</span></div>
        <strong>${top3[0].name.split(' ')[0]}</strong>
        <span class="gm-lb-xp">${top3[0].xp.toLocaleString()} XP</span>
        <div class="gm-lb-podium-bar">1</div>
      </div>
      <!-- 3rd Place -->
      <div class="gm-lb-podium-item gm-lb-third">
        <div class="gm-lb-avatar-ring bronze"><span>${top3[2].avatar}</span></div>
        <strong>${top3[2].name.split(' ')[0]}</strong>
        <span class="gm-lb-xp">${top3[2].xp.toLocaleString()} XP</span>
        <div class="gm-lb-podium-bar">3</div>
      </div>
      ` : ''}
    </div>

    <!-- Full Table -->
    <div class="cw-card" style="margin-top:24px;padding:0">
      <table class="gm-lb-table">
        <thead><tr><th>Rank</th><th>Student</th><th>Level</th><th>XP</th><th>Streak</th></tr></thead>
        <tbody>
          ${students.map((s, i) => {
            const lvl = getLevel(s.xp * (timeScope === 'all' ? 1 : 10)); // Scale for display
            return `<tr class="gm-lb-row ${s.isMe ? 'me' : ''}">
              <td class="gm-lb-rank">
                ${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${s.rank}`}
              </td>
              <td>
                <div style="display:flex;align-items:center;gap:10px">
                  <div class="gm-lb-avatar">${s.avatar}</div>
                  <div>
                    <strong style="font-size:13px">${s.name}</strong>
                    ${s.isMe ? '<span style="font-size:10px;color:var(--primary);font-weight:600;margin-left:6px">You</span>' : ''}
                  </div>
                </div>
              </td>
              <td><span class="gm-lb-level">${lvl.icon} Lv.${lvl.level}</span></td>
              <td><strong style="color:var(--primary)">${s.xp.toLocaleString()}</strong></td>
              <td><span style="color:var(--warning)">🔥 ${s.streak}</span></td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>

    <!-- Your Position (Sticky) -->
    ${me ? `
    <div class="gm-lb-my-position">
      <div style="display:flex;align-items:center;gap:12px">
        <div class="gm-lb-rank-badge">#${me.rank}</div>
        <div><strong>${me.name}</strong><span style="font-size:11px;color:var(--text-tertiary);margin-left:8px">${lp.level.name}</span></div>
      </div>
      <div style="display:flex;align-items:center;gap:16px">
        <div style="text-align:center"><strong style="color:var(--primary)">${me.xp.toLocaleString()}</strong><div style="font-size:10px;color:var(--text-tertiary)">XP</div></div>
        <div style="text-align:center"><strong style="color:var(--warning)">🔥 ${state.streak.current}</strong><div style="font-size:10px;color:var(--text-tertiary)">Streak</div></div>
      </div>
    </div>` : ''}
  </div>`;
}

export function initLeaderboard() {
  try {
    // Time scope tabs
  document.querySelectorAll('#lbTimeTabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      timeScope = btn.getAttribute('data-scope');
      playSound('click');
      // Re-render
      const content = document.getElementById('pageContent');
      if (content) {
        content.innerHTML = renderLeaderboard();
        refreshIcons();
        initLeaderboard();
      }
    });
  });

  // Social scope tabs
  document.querySelectorAll('#lbSocialTabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      socialScope = btn.getAttribute('data-scope');
      playSound('click');
      const content = document.getElementById('pageContent');
      if (content) {
        content.innerHTML = renderLeaderboard();
        refreshIcons();
        initLeaderboard();
      }
    });
  });

  // Privacy toggle
  document.getElementById('hideProfileToggle')?.addEventListener('change', function() {
    const state = getState();
    state.profile.hideFromLeaderboard = this.checked;
  });

  refreshIcons();
  } catch(err) {
    console.error("Leaderboard init error:", err);
  }
}
