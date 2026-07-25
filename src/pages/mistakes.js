import { getState } from '../gamification.js';
import { refreshIcons, showEmptyState } from '../services/ui-utils.js';

export function renderMistakes() {
  let mistakes = [];
  try {
    const state = getState();
    mistakes = state?.mistakes || [];
  } catch (err) {
    console.error("Failed to parse mistakes state:", err);
  }

  if (!mistakes || mistakes.length === 0) {
    return showEmptyState('🎯', 'No Mistakes Yet!', "You haven't made any mistakes in Boss Challenges yet. Keep up the great work!");
  }


  const list = mistakes.map(m => `
    <div class="cw-card" style="margin-bottom:16px;padding:20px;border-left:4px solid var(--error)">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px">
        <span style="font-size:11px;font-weight:700;color:var(--text-tertiary);text-transform:uppercase">${m.type} Mistake</span>
        <span style="font-size:11px;color:var(--text-tertiary)">${new Date(m.date).toLocaleDateString()}</span>
      </div>
      <p style="font-size:14px;font-weight:600;margin-bottom:16px">${m.questionText}</p>
      
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px">
        <div style="padding:12px;background:var(--success-light);border:1px solid var(--success);border-radius:8px">
          <span style="font-size:11px;color:var(--success-dark);font-weight:700;display:block;margin-bottom:4px">Correct Answer</span>
          <span style="font-size:13px;color:var(--success-dark)">${m.correctAns}</span>
        </div>
      </div>
      
      <div style="padding:16px;background:var(--primary-50);border-radius:8px">
        <strong style="font-size:12px;color:var(--primary);display:block;margin-bottom:6px">🧠 AI Explanation</strong>
        <p style="font-size:13px;color:var(--text-secondary);line-height:1.5">${m.explanation}</p>
      </div>
    </div>
  `).join('');

  return `<div style="max-width:800px;margin:0 auto">
    <div style="margin-bottom:32px">
      <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">Mistake Notebook</h2>
      <p style="font-size:14px;color:var(--text-secondary)">Review your previous errors. AI-generated explanations help you understand the core concepts so you never make the same mistake twice.</p>
    </div>
    ${list}
  </div>`;
}

export function initMistakes() {
  refreshIcons();
}
