// ============================================
// LMSDoors — Student Dashboard (Premium)
// ============================================
import {
  getState, getLevelProgress, getDailyMissions,
  addXP, completeMission, canClaimDailyReward, claimDailyReward,
  canSpin, playSound,
} from '../gamification.js';
import { showXPPopup, showDailyReward } from '../celebrations.js';
import { getActiveMission, getRecentActivity, getOverallProgress } from '../services/mission-engine.js';
import { refreshIcons, safeGet, safeSet, makeClickable, showEmptyState } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

export function renderDashboard() {
  const state = getState();
  const lp = getLevelProgress(state.xp.total);
  const missions = getDailyMissions();
  const buddy = intelligentAIBuddy(state); // Phase 4: Smart AI Buddy

  return `<div style="max-width:1200px;margin:0 auto">
    <!-- Welcome -->
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
      <div><h2 style="font-size:24px;font-weight:800">Welcome back, ${(state.profile?.name || 'Rahul').split(' ')[0]}! 👋</h2><p style="font-size:13px;color:var(--text-tertiary);margin-top:2px">Here's what's happening with your ${state.onboarding?.exam?.toUpperCase() || 'JEE'} preparation today.</p></div>
      <div style="font-size:13px;color:var(--text-tertiary)">${new Date().toLocaleDateString('en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div>
    </div>

    <!-- XP Progress Bar -->
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:24px;padding:12px 18px;background:white;border-radius:14px;border:1px solid var(--border-light)">
      <div style="display:flex;align-items:center;gap:8px"><span style="font-size:18px">${lp.level.icon}</span><strong style="font-size:13px">Lv.${lp.level.level} ${lp.level.name}</strong></div>
      <div style="flex:1;height:8px;background:var(--gray-200);border-radius:4px;overflow:hidden"><div class="gm-xp-bar-fill" style="height:100%;width:${Math.round(lp.progress*100)}%;border-radius:4px"></div></div>
      <span style="font-size:11px;color:var(--text-tertiary);white-space:nowrap">${state.xp.total.toLocaleString()} XP</span>
      <div style="display:flex;align-items:center;gap:6px;padding:4px 12px;background:var(--warning-light);border-radius:20px"><span style="font-size:14px">🔥</span><strong style="font-size:13px;color:var(--warning-dark)">${state.streak.current}</strong></div>
      <a href="#/progress" style="font-size:12px;color:var(--primary);font-weight:600;text-decoration:none;white-space:nowrap">View Progress →</a>
    </div>

    <!-- Stats Row -->
    <div class="grid-responsive-5" style="gap:14px;margin-bottom:28px">
      ${[
        {icon:'clock',label:'Study Hours',val:'47.5h',sub:'+12% this week',bg:'#E4E0FF',color:'var(--primary)'},
        {icon:'file-check',label:'Mock Tests',val:'23',sub:'85% avg score',bg:'#D1FAE5',color:'#10B981'},
        {icon:'building-2',label:'Saved Colleges',val:'12',sub:'3 new matches',bg:'#DBEAFE',color:'#3B82F6'},
        {icon:'layers',label:'Flashcards',val:'340',sub:'78% mastered',bg:'#FEF3C7',color:'#F59E0B'},
        {icon:'check-circle',label:'Questions Solved',val:'1,847',sub:'+156 this week',bg:'#FCE7F3',color:'#EC4899'},
      ].map(s=>`
      <div class="cw-card" style="padding:18px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
          <div style="width:36px;height:36px;border-radius:10px;background:${s.bg};color:${s.color};display:flex;align-items:center;justify-content:center"><i data-lucide="${s.icon}" width="16" height="16"></i></div>
          <span style="font-size:12px;color:var(--text-tertiary)">${s.label}</span>
        </div>
        <strong style="font-size:24px;font-weight:800;display:block">${s.val}</strong>
        <span style="font-size:11px;color:${s.color};font-weight:600">${s.sub}</span>
      </div>`).join('')}
    </div>

    <!-- Main Grid: Content + Sidebar -->
    <div class="layout-main-sidebar">
      <div>
        <!-- AI Daily Brief -->
        <div class="cw-card" style="padding:20px;margin-bottom:24px;background:linear-gradient(135deg, rgba(91,76,255,0.05), rgba(124,107,255,0.05));border-color:var(--primary-200);position:relative;overflow:hidden">
          <div style="position:absolute;right:-20px;top:-20px;width:120px;height:120px;background:radial-gradient(circle, rgba(91,76,255,0.1) 0%, transparent 70%);pointer-events:none"></div>
          <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:12px">
            <div>
              <span style="font-size:11px;font-weight:700;color:var(--primary);text-transform:uppercase;letter-spacing:1px">✨ AI Daily Brief & Insights</span>
              <h3 style="font-size:16px;font-weight:800;margin-top:4px">Good morning, ${state.profile?.name?.split(' ')[0] || 'Rahul'}! Today's Study Roadmap is ready.</h3>
            </div>
            <div style="font-size:11px;background:var(--primary-100);color:var(--primary);padding:4px 10px;border-radius:12px;font-weight:700">Recommended</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:12px;background:var(--bg-sidebar);padding:12px;border-radius:10px;border:1px solid var(--border-light)">
            <div>
              <span style="font-size:10px;color:var(--text-tertiary);display:block">Target Focus Area</span>
              <strong style="font-size:13px;color:var(--text-primary)">Wave Optics (Physics)</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--text-tertiary);display:block">Estimated Prep Time</span>
              <strong style="font-size:13px;color:var(--text-primary)">2.5 Hours</strong>
            </div>
            <div>
              <span style="font-size:10px;color:var(--text-tertiary);display:block">Potential Marks Gain</span>
              <strong style="font-size:13px;color:var(--success-dark)">+12 Marks</strong>
            </div>
          </div>
          <p style="font-size:12px;color:var(--text-secondary);line-height:1.5">
            💡 <strong>AI Tip:</strong> Reviewing the Wave Optics formula cheat-sheet before attempting the MCQs will speed up your solving rate by 15% and reduce silly sign-convention errors.
          </p>
        </div>

        <!-- Phase B: Continue Learning -->
        ${state.lastActivity ? `
        <div class="cw-card" style="padding:18px;margin-bottom:24px;background:var(--primary);color:white;border:none">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div>
              <span style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:1px;opacity:0.8;display:block;margin-bottom:4px">Pick up where you left off</span>
              <strong style="font-size:20px;display:block;margin-bottom:8px">${state.lastActivity.title}</strong>
              <span style="font-size:12px;opacity:0.9">Last active: ${new Date(state.lastActivity.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
            </div>
            <button onclick="window.location.hash='${state.lastActivity.path}'" style="padding:12px 24px;border-radius:12px;background:white;color:var(--primary);font-weight:700;border:none;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.1)">Continue Now →</button>
          </div>
        </div>
        ` : ''}

        ${renderActiveMissionWidget()}
        
        <!-- Admission & Document Tracker (V7.0) -->
        <div class="cw-card" style="padding:20px;margin-bottom:24px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
            <h3 style="font-size:16px;font-weight:800;display:flex;align-items:center;gap:8px">
              <i data-lucide="globe" width="18" height="18" style="color:var(--primary)"></i> Admission & Document Tracker
            </h3>
            <a href="#/admission-assistant" class="cw-link">Assistant Hub →</a>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px">
            <div style="padding:14px;background:var(--background-secondary);border-radius:10px">
              <span style="font-size:11px;color:var(--text-tertiary);display:block">Current Admission Stage</span>
              <strong style="font-size:14px;color:var(--primary);display:block;margin:4px 0">DASA/CIWG Registration</strong>
              <span class="badge badge-warning" style="font-size:10px">Deadline in 24 Days</span>
            </div>
            <div style="padding:14px;background:var(--background-secondary);border-radius:10px">
              <span style="font-size:11px;color:var(--text-tertiary);display:block">Document Vault Status</span>
              <strong style="font-size:14px;color:var(--text-primary);display:block;margin:4px 0">70% Uploaded (7/10)</strong>
              <a href="#/documents" style="font-size:11px;color:var(--primary);font-weight:600">Upload Remaining →</a>
            </div>
          </div>
        </div>
        <!-- Phase B: Target Tracker & Health Score -->
        <div class="grid-responsive-2" style="gap:24px;margin-bottom:28px">
          <div class="cw-card" style="position:relative;overflow:hidden">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
              <h3 style="font-size:14px;font-weight:700">🎯 AI Success Probability & Rank</h3>
              <span style="font-size:11px;background:var(--primary-50);color:var(--primary);padding:2px 8px;border-radius:10px;font-weight:700">87% Confidence</span>
            </div>
            <div style="display:flex;align-items:center;gap:20px;margin-bottom:16px">
              <div>
                <span style="font-size:10px;color:var(--text-tertiary);display:block">Predicted Rank</span>
                <strong style="font-size:28px;color:var(--primary-dark)">12,500</strong>
              </div>
              <div style="border-left:1px solid var(--border-light);padding-left:20px">
                <span style="font-size:10px;color:var(--text-tertiary);display:block">Target Goal</span>
                <strong style="font-size:28px;color:var(--error-dark)">${state.onboarding?.targetRank || '500'}</strong>
              </div>
            </div>
            <div style="height:6px;background:var(--gray-200);border-radius:4px;margin-bottom:8px">
              <div style="height:100%;width:78%;background:linear-gradient(90deg, var(--primary), var(--primary-light));border-radius:4px"></div>
            </div>
            <span style="font-size:11px;color:var(--text-secondary)">Weekly improvement: <strong style="color:var(--success-dark)">+4.2%</strong>. Focus on Physics to bridge the 45-mark gap.</span>
          </div>

          <div class="cw-card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
              <h3 style="font-size:14px;font-weight:700">❤️ Study Health</h3>
              <span style="font-size:11px;background:var(--success-light);color:var(--success-dark);padding:2px 8px;border-radius:10px;font-weight:700">Excellent</span>
            </div>
            <div style="display:flex;align-items:center;gap:16px">
              <div style="position:relative;width:60px;height:60px;display:flex;align-items:center;justify-content:center;background:rgba(16,185,129,0.05);border-radius:50%;overflow:hidden">
                <canvas id="health3dCanvas" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas>
                <span style="font-size:16px;font-weight:800;color:var(--success-dark);position:relative;z-index:1">${state.dna?.healthScore || 85}</span>
              </div>
              <div style="flex:1">
                <div style="font-size:12px;margin-bottom:6px"><strong style="color:var(--text-primary)">Consistency:</strong> High</div>
                <div style="font-size:12px;margin-bottom:6px"><strong style="color:var(--text-primary)">Accuracy:</strong> Improving</div>
                <div style="font-size:12px"><strong style="color:var(--text-primary)">Weakness:</strong> ${state.onboarding?.weakSubjects?.[0] || 'Physics'}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Activity -->
        <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">Recent Activity</h3>
        <div class="cw-card" style="padding:0;margin-bottom:28px">
          ${[
            {dot:'#10B981',text:'Completed Chapter: Mechanics PYQs',time:'2h ago'},
            {dot:'#3B82F6',text:'Mock Test: JEE Full Test #5 — Score 234/300',time:'5h ago'},
            {dot:'var(--primary)',text:'Flashcards: Reviewed Organic Chemistry deck',time:'Yesterday'},
            {dot:'#F59E0B',text:'Notes: Bookmarked Thermodynamics formulas',time:'2 days ago'},
          ].map(a=>`
          <div style="display:flex;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid var(--border-light)">
            <div style="width:8px;height:8px;border-radius:50%;background:${a.dot};flex-shrink:0"></div>
            <span style="flex:1;font-size:13px">${a.text}</span>
            <span style="font-size:11px;color:var(--text-tertiary);white-space:nowrap">${a.time}</span>
          </div>`).join('')}
        </div>

        <!-- Study Hours Chart -->
        <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">Study Hours This Week</h3>
        <div class="cw-card" style="margin-bottom:28px">
          <div style="display:flex;align-items:flex-end;justify-content:space-around;height:160px;padding:10px 0">
            ${[{d:'Mon',h:4},{d:'Tue',h:6},{d:'Wed',h:5},{d:'Thu',h:7},{d:'Fri',h:3},{d:'Sat',h:8},{d:'Sun',h:6}].map(b=>`
            <div style="display:flex;flex-direction:column;align-items:center;gap:4px">
              <span style="font-size:11px;font-weight:700">${b.h}h</span>
              <div class="dash-bar" style="width:36px;height:0;background:var(--primary);border-radius:6px 6px 0 0;transition:height .6s cubic-bezier(.4,0,.2,1)" data-h="${b.h*18}"></div>
              <span style="font-size:11px;color:var(--text-tertiary)">${b.d}</span>
            </div>`).join('')}
          </div>
        </div>

        <!-- DASA Tracker -->
        <div class="cw-card" style="display:flex;align-items:center;gap:16px;margin-bottom:28px">
          <div style="width:44px;height:44px;border-radius:12px;background:var(--primary-100);color:var(--primary);display:flex;align-items:center;justify-content:center"><i data-lucide="file-badge" width="20" height="20"></i></div>
          <div style="flex:1"><strong style="font-size:14px">DASA Application Tracker</strong><div style="font-size:12px;color:var(--text-tertiary);margin-top:2px">Documents Uploaded: 3/6</div>
            <div style="height:4px;background:var(--gray-200);border-radius:4px;margin-top:6px"><div style="height:100%;width:50%;background:var(--primary);border-radius:4px"></div></div>
          </div>
          <a href="#/dasa" class="cw-link">View Details →</a>
        </div>
      </div>

      <!-- Right Sidebar -->
      <div style="display:flex;flex-direction:column;gap:20px">
        <!-- Upcoming Schedule -->
        <div class="cw-card">
          <h3 class="cw-card-title" style="margin-bottom:12px"><i data-lucide="calendar" width="16" height="16"></i> Today's Schedule</h3>
          ${[
            {time:'09:00',ev:'Physics Mock Test',color:'var(--primary)'},
            {time:'11:00',ev:'Chemistry Revision',color:'#10B981'},
            {time:'14:00',ev:'DASA Counselling Call',color:'#3B82F6'},
            {time:'16:00',ev:'Math Practice Session',color:'#F59E0B'},
          ].map(s=>`
          <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border-light)">
            <div style="width:3px;height:24px;border-radius:2px;background:${s.color}"></div>
            <span style="font-size:12px;color:var(--text-tertiary);width:40px">${s.time}</span>
            <span style="font-size:13px;font-weight:500">${s.ev}</span>
          </div>`).join('')}
        </div>

        <!-- Recommended Resources -->
        <div class="cw-card">
          <h3 class="cw-card-title" style="margin-bottom:12px">Recommended</h3>
          ${[
            {icon:'book-open',label:'Organic Chemistry Notes',desc:'Complete revision guide'},
            {icon:'file-check',label:'JEE Mock Test #13',desc:'New test available'},
            {icon:'layers',label:'Physics Flashcards',desc:'75 cards to review'},
            {icon:'bar-chart-3',label:'Update Rank Prediction',desc:'Based on latest test'},
          ].map(r=>`
          <div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border-light)">
            <div style="width:32px;height:32px;border-radius:8px;background:var(--primary-100);color:var(--primary);display:flex;align-items:center;justify-content:center;flex-shrink:0"><i data-lucide="${r.icon}" width="14" height="14"></i></div>
            <div><strong style="font-size:12px;display:block">${r.label}</strong><span style="font-size:10px;color:var(--text-tertiary)">${r.desc}</span></div>
          </div>`).join('')}
        </div>

        <!-- Streak Widget -->
        <div class="cw-card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
            <h3 class="cw-card-title">🔥 Study Streak</h3>
            <strong style="font-size:20px;color:var(--primary)">${state.streak.current} days</strong>
          </div>
          <div style="display:flex;gap:4px;justify-content:space-between;margin-bottom:8px">
            ${['M','T','W','T','F','S','S'].map((d,i) => `
            <div style="text-align:center"><span style="font-size:10px;color:var(--text-tertiary)">${d}</span>
              <div style="width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin-top:2px;${i<state.streak.weeklyCount?'background:var(--primary);color:white':'background:var(--gray-200);color:var(--text-tertiary)'};font-size:9px">${i<state.streak.weeklyCount?'✓':'−'}</div>
            </div>`).join('')}
          </div>
          <a href="#/progress" style="font-size:11px;color:var(--primary);font-weight:600;text-decoration:none;display:block;text-align:center">View Full Calendar →</a>
        </div>

        <!-- Daily Missions (Compact) -->
        <div class="cw-card">
          <div class="cw-card-header"><h3 class="cw-card-title">📋 Daily Missions</h3><span style="font-size:11px;color:var(--primary);font-weight:600">${missions && missions.length ? missions.filter(m=>m.completed).length + '/' + missions.length : '0/0'}</span></div>
          ${missions && missions.length ? missions.slice(0,3).map(m => `
          <div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border-light);font-size:12px" class="dash-mission" data-mission="${m.id}" tabindex="0" role="button" aria-label="Complete mission ${m.label}">
            <div style="width:18px;height:18px;border-radius:50%;border:2px solid ${m.completed?'var(--success)':'var(--border)'};display:flex;align-items:center;justify-content:center;font-size:9px;color:${m.completed?'var(--success)':'transparent'};flex-shrink:0;${m.completed?'background:var(--success-light)':''}">${m.completed?'✓':''}</div>
            <span style="flex:1;${m.completed?'text-decoration:line-through;color:var(--text-tertiary)':''}">${m.label}</span>
            <span style="font-size:10px;color:var(--primary);font-weight:600">+${m.xp}</span>
          </div>`).join('') : showEmptyState('No missions', 'Check back tomorrow')}
          <a href="#/progress" style="font-size:11px;color:var(--primary);font-weight:600;text-decoration:none;display:block;text-align:center;margin-top:8px">View All Missions →</a>
        </div>

        <!-- AI Buddy (Phase 4 Upgrade) -->
        <div style="padding:16px;border-radius:16px;background:linear-gradient(145deg, var(--primary-50), white);border:1px solid var(--primary-200);box-shadow:0 4px 12px rgba(91,76,255,0.05)">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
            <div style="display:flex;align-items:center;gap:8px">
              <span style="font-size:20px">${buddy.icon}</span>
              <strong style="font-size:13px;color:var(--primary-700)">AI Study Buddy</strong>
            </div>
            <span style="font-size:10px;background:var(--primary-100);color:var(--primary);padding:2px 6px;border-radius:10px;font-weight:700">V2.0</span>
          </div>
          <strong style="font-size:14px;display:block;margin-bottom:6px">${buddy.greeting}</strong>
          <p style="font-size:12px;color:var(--text-secondary);margin:0;line-height:1.6">${buddy.message}</p>
          ${buddy.action ? `<a href="${buddy.actionLink}" style="display:inline-block;margin-top:10px;font-size:11px;font-weight:700;color:var(--primary);text-decoration:none;background:var(--primary-100);padding:4px 10px;border-radius:8px">${buddy.action} →</a>` : ''}
        </div>

        <!-- Quick Actions -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <a href="#/games" style="display:flex;align-items:center;justify-content:center;gap:6px;padding:10px;border-radius:12px;border:1px solid var(--border-light);font-size:12px;font-weight:600;color:var(--text-primary);text-decoration:none">🎮 Games</a>
          <a href="#/leaderboard" style="display:flex;align-items:center;justify-content:center;gap:6px;padding:10px;border-radius:12px;border:1px solid var(--border-light);font-size:12px;font-weight:600;color:var(--text-primary);text-decoration:none">🏆 Leaderboard</a>
          <a href="#/achievements" style="display:flex;align-items:center;justify-content:center;gap:6px;padding:10px;border-radius:12px;border:1px solid var(--border-light);font-size:12px;font-weight:600;color:var(--text-primary);text-decoration:none">🏅 Badges</a>
          ${canSpin() ? `<a href="#/progress" style="display:flex;align-items:center;justify-content:center;gap:6px;padding:10px;border-radius:12px;border:1px solid var(--primary-200);background:var(--primary-50);font-size:12px;font-weight:600;color:var(--primary);text-decoration:none">🎰 Daily Spin</a>` : `<span style="display:flex;align-items:center;justify-content:center;gap:6px;padding:10px;border-radius:12px;border:1px solid var(--border-light);font-size:12px;color:var(--text-tertiary)">✅ Spun</span>`}
        </div>

        <!-- Premium Card -->
        <div style="background:var(--gradient-hero);border-radius:20px;padding:20px;color:white;text-align:center">
          <div style="font-size:20px;margin-bottom:8px">👑</div>
          <strong style="font-size:16px;display:block;margin-bottom:4px">Upgrade to Premium</strong>
          <p style="font-size:12px;opacity:.8;margin-bottom:14px">Unlock all features, unlimited mock tests, and AI tutoring.</p>
          <a href="#/membership" style="display:block;padding:10px;background:white;color:var(--primary);border-radius:var(--radius-full);font-size:13px;font-weight:700;text-decoration:none">Upgrade Now →</a>
        </div>
      </div>
    </div>
  </div>`;
}

// Phase 4: Intelligent AI Buddy logic
function intelligentAIBuddy(state) {
  const activeMission = getActiveMission();
  const overall = getOverallProgress();
  const streak = state.streak.current;
  const hour = new Date().getHours();
  
  // Greeting based on time of day
  let greeting = 'Good evening!';
  if (hour < 12) greeting = 'Good morning! ☀️';
  else if (hour < 17) greeting = 'Good afternoon! ☕';

  // 1. Returning after a break
  if (state.streak.lastActiveDate) {
    const daysSince = Math.floor((new Date() - new Date(state.streak.lastActiveDate)) / (1000 * 3600 * 24));
    if (daysSince > 3) {
      return {
        icon: '👋',
        greeting,
        message: "Welcome back! We missed you. Don't worry about the break, let's just start with one small topic today to rebuild momentum.",
        action: 'View Study Planner',
        actionLink: '#/planner'
      };
    }
  }

  // 2. High Streak Motivation
  if (streak > 0 && streak % 7 === 0) {
    return {
      icon: '🔥',
      greeting: `Incredible! A ${streak}-day streak!`,
      message: "You are building serious momentum. Your consistency is going to pay off huge on exam day. Keep this fire burning!",
      action: 'Claim Streak Bonus',
      actionLink: '#/progress'
    };
  }

  // 3. Weak Topic Detection (Simulated via stats accuracy)
  const accuracy = (state.stats.totalCorrect / Math.max(1, state.stats.totalQuestionsAnswered)) * 100;
  if (state.stats.totalQuestionsAnswered > 20 && accuracy < 60) {
    return {
      icon: '🧠',
      greeting,
      message: "I noticed your recent MCQ accuracy is a bit lower than usual. It might be helpful to review the core formulas before diving into more questions.",
      action: 'Revise Formulas',
      actionLink: '#/mission/' + (activeMission ? activeMission.chapter.id : '')
    };
  }

  // 4. Progress Summary / Revision Suggestion
  if (activeMission && activeMission.completionPercent > 80) {
    return {
      icon: '🎯',
      greeting,
      message: `You are incredibly close to finishing <strong>${activeMission.chapter.name}</strong>! Just a little more push to defeat the boss and claim your XP.`,
      action: 'Finish Mission',
      actionLink: `#/mission/${activeMission.chapter.id}`
    };
  }

  // Phase B: AI Mentor Contextual History
  const weakSubj = state.onboarding?.weakSubjects?.[0];
  if (weakSubj) {
    return {
      icon: '🧠',
      greeting,
      message: `I remember you mentioned <strong>${weakSubj}</strong> was a weak spot. Let's tackle a quick 15-minute revision session on it before jumping into new topics today!`,
      action: 'Start Revision',
      actionLink: '#/revision'
    };
  }

  if (activeMission) {
    return {
      icon: '📚',
      greeting,
      message: `You're currently working on <strong>${activeMission.chapter.name}</strong>. If you're stuck, remember you can always use the 'Ask AI' button in the notes section!`,
      action: 'Continue Reading',
      actionLink: `#/mission/${activeMission.chapter.id}`
    };
  }

  // 5. Default generic motivation
  return {
    icon: '✨',
    greeting,
    message: `You've completed ${overall.completed} chapters so far. Ready to start your next mission?`,
    action: 'View Missions',
    actionLink: '#/missions'
  };
}

function renderActiveMissionWidget() {
  const active = getActiveMission();
  if (!active) return `
    <a href="#/missions" style="display:flex;align-items:center;gap:16px;padding:16px;border-radius:14px;border:1px dashed var(--primary-200);background:var(--primary-50);margin-bottom:20px;text-decoration:none;transition:all 0.2s" class="v2-hover-lift">
      <div style="width:40px;height:40px;border-radius:12px;background:var(--primary);color:white;display:flex;align-items:center;justify-content:center;font-size:18px">🎯</div>
      <div style="flex:1"><strong style="font-size:14px">Start Your First Mission</strong><div style="font-size:12px;color:var(--text-tertiary)">Complete chapters as missions to earn XP and level up.</div></div>
      <span style="font-size:12px;color:var(--primary);font-weight:600">Start →</span>
    </a>`;

  return `
    <a href="#/mission/${active.chapter.id}" style="display:flex;align-items:center;gap:16px;padding:16px;border-radius:14px;background:linear-gradient(135deg,var(--primary-50),white);border:1px solid var(--primary-200);margin-bottom:20px;text-decoration:none;transition:all 0.2s" class="v2-hover-lift">
      <div style="width:44px;height:44px;border-radius:14px;background:var(--primary);color:white;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0">${active.chapter.subject?.icon || '📚'}</div>
      <div style="flex:1">
        <div style="font-size:10px;color:var(--primary);font-weight:700;text-transform:uppercase;letter-spacing:0.5px">Active Mission</div>
        <strong style="font-size:14px;display:block;margin-top:2px">${active.chapter.name}</strong>
        <div style="display:flex;align-items:center;gap:8px;margin-top:6px">
          <div style="flex:1;max-width:180px;height:5px;background:var(--gray-200);border-radius:3px;overflow:hidden"><div style="height:100%;width:${active.completionPercent}%;background:var(--primary);border-radius:3px"></div></div>
          <span style="font-size:10px;color:var(--primary);font-weight:600">${active.completionPercent}%</span>
        </div>
      </div>
      <span style="font-size:12px;color:var(--primary);font-weight:600;white-space:nowrap">Continue →</span>
    </a>`;
}

export function initDashboard() {
  // Animate chart bars
  setTimeout(() => {
    document.querySelectorAll('.dash-bar').forEach((bar, i) => {
      setTimeout(() => {
        bar.style.height = bar.getAttribute('data-h') + 'px';
      }, i * 80);
    });
  }, 200);

  // Phase E: Personalized Notification
  const state = getState();
  if (state.revisionQueue && state.revisionQueue.length > 0) {
    setTimeout(() => {
      showXPPopup(0, 'Revision Due: ' + state.revisionQueue.length + ' topic(s)');
    }, 1500);
  } else if (state.mistakes && state.mistakes.length > 0) {
    setTimeout(() => {
      showXPPopup(0, 'You have unresolved mistakes to review!');
    }, 1500);
  }

  // Daily mission completion clicks
  document.querySelectorAll('.dash-mission').forEach(el => {
    makeClickable(el, () => {
      const missionId = el.getAttribute('data-mission');
      if (missionId && !el.querySelector('div').style.background?.includes('success')) {
        try {
          completeMission(missionId);
          playSound('correct');
          const dot = el.querySelector('div');
          dot.style.borderColor = 'var(--success)';
          dot.style.background = 'var(--success-light)';
          dot.style.color = 'var(--success)';
          dot.textContent = '✓';
          el.querySelector('span').style.textDecoration = 'line-through';
          el.querySelector('span').style.color = 'var(--text-tertiary)';
          showXPPopup(parseInt(el.querySelector('span:last-child')?.textContent?.replace('+', '') || '0'), 'Mission');
        } catch (e) {
          console.error(e);
        }
      }
    });
  });

  // Render 3D Study Health Sphere (Three.js)
  const canvas = document.getElementById('health3dCanvas');
  if (canvas && typeof THREE !== 'undefined' && window.innerWidth > 768) {
    let animationFrameId;

    const scene = new THREE.Scene();
    const width = 60;
    const height = 60;
    
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Light
    const pointLight = new THREE.PointLight(0xffffff, 1.2);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    // Geometry - Wireframe/glassmorphic grid sphere
    const geometry = new THREE.SphereGeometry(1.6, 16, 16);
    const material = new THREE.MeshPhongMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
      shininess: 80
    });
    
    // Core glowing sphere
    const coreGeo = new THREE.SphereGeometry(1.0, 16, 16);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.1
    });

    const sphere = new THREE.Mesh(geometry, material);
    const coreSphere = new THREE.Mesh(coreGeo, coreMat);
    
    scene.add(sphere);
    scene.add(coreSphere);

    // Animation loop
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      sphere.rotation.y += 0.015;
      sphere.rotation.x += 0.006;
      
      // Dynamic breathing scale pulse
      const time = Date.now() * 0.0025;
      const scale = 1.0 + Math.sin(time) * 0.08;
      coreSphere.scale.set(scale, scale, scale);
      
      renderer.render(scene, camera);
    };
    animate();

    const cleanUp = () => {
      cancelAnimationFrame(animationFrameId);
      geometry.dispose();
      material.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      renderer.dispose();
      window.removeEventListener('hashchange', cleanUp);
    };
    window.addEventListener('hashchange', cleanUp);
  }
  
  refreshIcons();
}
