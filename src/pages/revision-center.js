// ============================================
// LMSDoors — AI Revision Center (#/revision)
// ============================================
import { getState } from '../gamification.js';
import { refreshIcons } from '../services/ui-utils.js';

export function renderRevisionCenter() {
  const state = getState();
  const queue = state.revisionQueue || [
    { id: 1, subject: 'Physics', topic: 'Electromagnetic Induction', due: 'Today', urgency: 'high' },
    { id: 2, subject: 'Chemistry', topic: 'Chemical Kinetics', due: 'Tomorrow', urgency: 'medium' },
    { id: 3, subject: 'Math', topic: 'Definite Integrals', due: 'In 2 days', urgency: 'low' }
  ];

  const queueHtml = queue.map(item => `
    <div class="cw-card" style="margin-bottom:12px;padding:16px;display:flex;justify-content:space-between;align-items:center;border-left:4px solid ${item.urgency === 'high' ? 'var(--error)' : item.urgency === 'medium' ? 'var(--warning)' : 'var(--success)'}">
      <div>
        <span style="font-size:10px;font-weight:700;color:var(--text-tertiary);text-transform:uppercase">${item.subject}</span>
        <strong style="font-size:14px;display:block;margin-top:2px">${item.topic}</strong>
        <span style="font-size:11px;color:var(--text-secondary)">Status: Review is due ${item.due}</span>
      </div>
      <button class="btn btn-sm btn-outline btn-start-rev" data-topic="${item.topic}">Start Review</button>
    </div>
  `).join('');

  return `<div style="max-width:1000px;margin:0 auto;padding:20px">
    <!-- Header -->
    <div style="margin-bottom:28px">
      <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">🧠 AI Revision Center</h2>
      <p style="color:var(--text-secondary);font-size:14px">Utilize Spaced Repetition algorithms to review topics at the optimal moment, consolidating short-term study into long-term retention.</p>
    </div>

    <!-- Main Grid -->
    <div class="layout-main-sidebar">
      <div>
        <!-- Spaced Repetition Performance -->
        <div class="cw-card" style="padding:20px;margin-bottom:24px;background:linear-gradient(135deg, rgba(16,185,129,0.05), rgba(59,130,246,0.05));border-color:var(--success-light)">
          <h3 style="font-size:16px;font-weight:700;margin-bottom:16px">📊 Retention Health</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px">
            <div style="text-align:center">
              <span style="font-size:10px;color:var(--text-tertiary);text-transform:uppercase;display:block">Memory Strength</span>
              <strong style="font-size:24px;color:var(--success-dark);display:block;margin-top:4px">84%</strong>
            </div>
            <div style="text-align:center;border-left:1px solid var(--border-light)">
              <span style="font-size:10px;color:var(--text-tertiary);text-transform:uppercase;display:block">Review Mastery</span>
              <strong style="font-size:24px;color:var(--primary);display:block;margin-top:4px">18 Topics</strong>
            </div>
            <div style="text-align:center;border-left:1px solid var(--border-light)">
              <span style="font-size:10px;color:var(--text-tertiary);text-transform:uppercase;display:block">Next Scheduled</span>
              <strong style="font-size:14px;color:var(--text-primary);display:block;margin-top:12px">Tomorrow, 09:00</strong>
            </div>
          </div>
        </div>

        <!-- Today's Revision Queue -->
        <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">Active Revision Queue</h3>
        <div style="margin-bottom:28px">${queueHtml}</div>
      </div>

      <!-- Revision Calendar & Sidebar -->
      <div>
        <div class="cw-card" style="padding:20px;margin-bottom:20px">
          <h3 style="font-size:14px;font-weight:700;margin-bottom:14px">📅 Spaced Schedule</h3>
          <div style="display:flex;flex-direction:column;gap:12px">
            <div style="display:flex;justify-content:space-between;font-size:12px;border-bottom:1px solid var(--border-light);padding-bottom:8px">
              <span style="color:var(--text-secondary)">Wave Optics</span>
              <strong style="color:var(--error-dark)">Due Now</strong>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:12px;border-bottom:1px solid var(--border-light);padding-bottom:8px">
              <span style="color:var(--text-secondary)">Atomic Structure</span>
              <strong style="color:var(--warning-dark)">In 24h</strong>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:12px">
              <span style="color:var(--text-secondary)">Integration Formula</span>
              <span style="color:var(--text-tertiary)">In 3 days</span>
            </div>
          </div>
        </div>

        <div class="cw-card" style="padding:20px;background:var(--primary);color:white;border:none">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:8px">AI Spaced Retention</h4>
          <p style="font-size:11px;opacity:0.9;line-height:1.5">Our smart algorithm tracks your mock responses and mistakes to build a revision calendar dynamically. Reviews are suggested just as you're about to forget.</p>
        </div>
      </div>
    </div>
  </div>`;
}

export function initRevisionCenter() {
  document.querySelectorAll('.btn-start-rev').forEach(btn => {
    btn.addEventListener('click', () => {
      const topic = btn.getAttribute('data-topic');
      alert(`Simulating Revision mode for ${topic}: Launching interactive review questions.`);
    });
  });

  refreshIcons();
}
