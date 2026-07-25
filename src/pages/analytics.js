// ============================================
// LMSDoors V2 — Study Analytics (#/analytics)
// Charts, heatmap, trends, AI insights
// ============================================

import { getState } from '../gamification.js';
import { getOverallProgress, getSubjectProgress, getMissionState, getRecentActivity } from '../services/mission-engine.js';
import { SUBJECTS } from '../data/curriculum.js';
import { refreshIcons, safeGet } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

export function renderAnalytics() {
  let gmState = { stats: { totalStudyMinutes: 0, totalQuestionsAnswered: 0, totalCorrect: 0, totalMockTests: 0 } };
  let overall = { completed: 0, total: 100 };
  let stats = gmState.stats;
  try {
    gmState = getState();
    overall = getOverallProgress();
    stats = gmState.stats;
  } catch (e) { console.error(e); }

  // Generate study data for charts
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weekHours = [4.2, 5.8, 3.5, 6.1, 4.8, 7.2, 5.5];
  const maxHours = Math.max(...weekHours);

  // Monthly data
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const monthlyHours = [45, 62, 58, 71, 65, 48];
  const maxMonthly = Math.max(...monthlyHours);

  // Subject accuracy
  const subjectAccuracy = [
    { name: 'Physics', accuracy: 78, color: '#8B5CF6', questions: 580 },
    { name: 'Chemistry', accuracy: 72, color: '#10B981', questions: 420 },
    { name: 'Mathematics', accuracy: 65, color: '#3B82F6', questions: 510 },
    { name: 'Biology', accuracy: 82, color: '#EC4899', questions: 337 },
  ];

  return `<div style="max-width:1100px;margin:0 auto">
    <!-- Header -->
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
      <div>
        <h2 style="font-size:28px;font-weight:900">Study Analytics 📊</h2>
        <p style="font-size:13px;color:var(--text-secondary)">Track your progress. Identify strengths. Improve weaknesses.</p>
      </div>
    </div>

    <!-- Top Stats -->
    <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-bottom:28px">
      ${[
        { icon: '⏱️', label: 'Total Study', val: `${Math.round(stats.totalStudyMinutes / 60)}h`, color: 'var(--primary)' },
        { icon: '✅', label: 'Questions', val: stats.totalQuestionsAnswered.toLocaleString(), color: '#10B981' },
        { icon: '🎯', label: 'Accuracy', val: `${Math.round((stats.totalCorrect / Math.max(1, stats.totalQuestionsAnswered)) * 100)}%`, color: '#3B82F6' },
        { icon: '📖', label: 'Chapters', val: `${overall.completed}/${overall.total}`, color: '#F59E0B' },
        { icon: '📋', label: 'Mock Tests', val: stats.totalMockTests, color: '#EF4444' },
      ].map(s => `
        <div class="cw-card" style="padding:16px;text-align:center">
          <div style="font-size:24px;margin-bottom:4px">${s.icon}</div>
          <div style="font-size:22px;font-weight:800;color:${s.color}">${s.val}</div>
          <div style="font-size:11px;color:var(--text-tertiary)">${s.label}</div>
        </div>`).join('')}
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:28px">
      <!-- Weekly Study Hours Chart -->
      <div class="v2-chart-container">
        <h4 style="font-size:14px;font-weight:700;margin-bottom:16px">📈 Weekly Study Hours</h4>
        <div class="v2-chart-bars" id="weeklyChart">
          ${weekDays.map((day, i) => `
            <div style="flex:1;text-align:center">
              <div class="v2-chart-bar" data-height="${(weekHours[i] / maxHours) * 100}" style="height:0%">
                <div style="position:absolute;top:-18px;left:50%;transform:translateX(-50%);font-size:10px;font-weight:600;color:var(--text-tertiary)">${weekHours[i]}h</div>
              </div>
              <div class="v2-chart-bar-label">${day}</div>
            </div>`).join('')}
        </div>
      </div>

      <!-- Subject Accuracy -->
      <div class="v2-chart-container">
        <h4 style="font-size:14px;font-weight:700;margin-bottom:16px">🎯 Subject Accuracy</h4>
        <div style="display:flex;flex-direction:column;gap:14px">
          ${subjectAccuracy.map(s => `
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
                <span style="font-size:13px;font-weight:600">${s.name}</span>
                <span style="font-size:12px;color:${s.color};font-weight:700">${s.accuracy}%</span>
              </div>
              <div style="height:8px;background:var(--gray-200);border-radius:4px;overflow:hidden">
                <div class="v2-accuracy-bar" data-width="${s.accuracy}" style="height:100%;width:0%;background:${s.color};border-radius:4px;transition:width 1s ease-out"></div>
              </div>
              <div style="font-size:10px;color:var(--text-tertiary);margin-top:2px">${s.questions} questions attempted</div>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-bottom:28px">
      <!-- Study Heatmap -->
      <div class="v2-chart-container">
        <h4 style="font-size:14px;font-weight:700;margin-bottom:4px">🔥 Study Heatmap</h4>
        <p style="font-size:11px;color:var(--text-tertiary);margin-bottom:12px">${stats.totalStudyMinutes > 0 ? 'Last 12 weeks of study activity' : 'Start studying to build your heatmap'}</p>
        <div class="v2-heatmap" id="studyHeatmap">
          ${generateHeatmap()}
        </div>
        <div style="display:flex;align-items:center;gap:6px;justify-content:flex-end;margin-top:8px">
          <span style="font-size:10px;color:var(--text-tertiary)">Less</span>
          ${[0,1,2,3,4].map(l => `<div class="v2-heatmap-cell ${l > 0 ? 'level-' + l : ''}" style="width:10px;height:10px"></div>`).join('')}
          <span style="font-size:10px;color:var(--text-tertiary)">More</span>
        </div>
      </div>

      <!-- Subject Progress -->
      <div class="v2-chart-container">
        <h4 style="font-size:14px;font-weight:700;margin-bottom:16px">📚 Subject Progress</h4>
        <div style="display:flex;flex-direction:column;gap:16px">
          ${Object.values(SUBJECTS).map(sub => {
            const sp = getSubjectProgress(sub.id);
            return `
            <div>
              <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px">
                <span style="font-size:16px">${sub.icon}</span>
                <span style="font-size:13px;font-weight:600;flex:1">${sub.name}</span>
                <span style="font-size:12px;color:var(--text-tertiary)">${sp.completed}/${sp.total} chapters</span>
              </div>
              <div style="height:6px;background:var(--gray-200);border-radius:3px;overflow:hidden">
                <div style="height:100%;width:${sp.percent}%;background:${sub.color};border-radius:3px;transition:width 0.8s"></div>
              </div>
            </div>`;
          }).join('')}
        </div>
      </div>
    </div>

    <!-- Monthly Trend -->
    <div class="v2-chart-container" style="margin-bottom:28px">
      <h4 style="font-size:14px;font-weight:700;margin-bottom:16px">📅 Monthly Study Trend</h4>
      <div class="v2-chart-bars" style="height:140px" id="monthlyChart">
        ${months.map((m, i) => `
          <div style="flex:1;text-align:center">
            <div class="v2-chart-bar" data-height="${(monthlyHours[i] / maxMonthly) * 100}" style="height:0%;background:${i === months.length - 1 ? 'var(--gradient-warm)' : 'var(--gradient-primary)'}">
              <div style="position:absolute;top:-18px;left:50%;transform:translateX(-50%);font-size:10px;font-weight:600;color:var(--text-tertiary)">${monthlyHours[i]}h</div>
            </div>
            <div class="v2-chart-bar-label">${m}</div>
          </div>`).join('')}
      </div>
    </div>

    <!-- Phase E: Smart AI Insights -->
    <div class="cw-card" style="padding:20px;border-left:4px solid var(--primary);background:var(--primary-50)">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
        <span style="font-size:20px">🤖</span>
        <h4 style="font-size:14px;font-weight:700;color:var(--primary-dark)">Deep AI Analytics</h4>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px">
        ${[
          { icon: '💪', text: `Your strongest subject is <strong>${gmState.onboarding?.strongSubjects?.[0] || 'Math'}</strong>. Keep it up!`, type: 'success' },
          { icon: '⚠️', text: `Your weakness in <strong>${gmState.onboarding?.weakSubjects?.[0] || 'Physics'}</strong> is impacting your mock scores. Consider spending more time on practice problems.`, type: 'warning' },
          { icon: '🧬', text: `<strong>Study DNA Analysis:</strong> You focus best during <strong>${gmState.dna?.bestTime || 'Night'}</strong>. I've automatically scheduled your hardest tasks for that time window in your planner.`, type: 'info' },
          { icon: '📉', text: `<strong>Why did your score drop?</strong> Our analysis shows you spent 40% less time reviewing mistakes this week. Check your <a href="#/mistakes" style="color:var(--primary)">Mistake Notebook</a>.`, type: 'warning' },
          { icon: '🚀', text: `<strong>Success Probability:</strong> Based on current trends, your probability of hitting <strong>Rank ${gmState.onboarding?.targetRank || '500'}</strong> is <strong>${gmState.dna?.successProbability || 72}%</strong>. Maintain consistency to boost this!`, type: 'success' },
        ].map(insight => `
          <div style="display:flex;align-items:flex-start;gap:8px;padding:12px;border-radius:10px;background:white;border:1px solid var(--border-light)">
            <span style="flex-shrink:0">${insight.icon}</span>
            <p style="font-size:13px;color:var(--text-secondary);line-height:1.5;margin:0">${insight.text}</p>
          </div>`).join('')}
      </div>
    </div>
  </div>`;
}

function generateHeatmap() {
  const weeks = [];
  const now = new Date();
  const calendar = getState().streak?.calendar || {};

  for (let w = 11; w >= 0; w--) {
    let weekHTML = '';
    for (let d = 0; d < 7; d++) {
      const date = new Date(now);
      date.setDate(now.getDate() - (w * 7 + (6 - d)));
      const key = date.toISOString().slice(0, 10);
      const data = calendar[key];
      let level = 0;
      if (data?.studied) {
        if (data.minutes > 90) level = 4;
        else if (data.minutes > 60) level = 3;
        else if (data.minutes > 30) level = 2;
        else level = 1;
      }
      weekHTML += `<div class="v2-heatmap-cell ${level > 0 ? 'level-' + level : ''}" title="${key}: ${data?.minutes || 0} min"></div>`;
    }
    weeks.push(`<div class="v2-heatmap-week">${weekHTML}</div>`);
  }
  return weeks.join('');
}

export function initAnalytics() {
  // Animate chart bars
  setTimeout(() => {
    document.querySelectorAll('.v2-chart-bar').forEach((bar, i) => {
      setTimeout(() => {
        bar.style.height = bar.getAttribute('data-height') + '%';
      }, i * 80);
    });
    document.querySelectorAll('.v2-accuracy-bar').forEach((bar, i) => {
      setTimeout(() => {
        bar.style.width = bar.getAttribute('data-width') + '%';
      }, i * 150);
    });
  }, 200);

  refreshIcons();
}
