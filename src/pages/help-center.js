// ============================================
// LMSDoors — Help & Support Center (#/help)
// ============================================
import { getState } from '../gamification.js';
import { refreshIcons, makeClickable } from '../services/ui-utils.js';

export function renderHelpCenter() {
  const state = getState();
  const faqs = [
    { q: 'How does DASA/CIWG admission counseling work?', a: 'DASA (Direct Admission of Students Abroad) coordinates admissions to NITs, IIITs, and CFTIs for NRI students. CIWG is a sub-quota within DASA offering subsidized fees for children of Indian workers in Gulf countries. We provide cutoff lists, application guides, and predictors to help you fill your preferences.' },
    { q: 'Can I change my target exam target year later?', a: 'Yes! Navigate to Profile Settings (#/settings) or click on your profile avatar, choose the Academic tab, and update your target exam (JEE, NEET, SAT) and target year.' },
    { q: 'How is the AI Study Health score calculated?', a: 'Your Study Health rating is based on consistency (study hours logged), accuracy (ratio of correct answers in question banks/mock tests), and revision efficiency (completing topics in the Spaced Repetition queue).' }
  ];

  const faqHtml = faqs.map((f, i) => `
    <div class="cw-card faq-card-item" style="margin-bottom:12px;padding:16px;cursor:pointer" tabindex="0" role="button" aria-expanded="false">
      <div style="display:flex;justify-content:space-between;align-items:center" class="faq-question">
        <strong style="font-size:14px;color:var(--text-primary)">${f.q}</strong>
        <i data-lucide="chevron-down" width="16" height="16" style="transition:transform 0.2s"></i>
      </div>
      <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin-top:10px;display:none" class="faq-answer">${f.a}</p>
    </div>
  `).join('');

  return `<div style="max-width:800px;margin:0 auto;padding:20px">
    <!-- Header -->
    <div style="margin-bottom:28px">
      <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">💬 Help & Support Center</h2>
      <p style="color:var(--text-secondary);font-size:14px">Browse answers, read documentation, or request custom support sessions with experts.</p>
    </div>

    <!-- FAQ Section -->
    <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">Frequently Asked Questions</h3>
    <div style="margin-bottom:28px">${faqHtml}</div>

    <!-- Contact Form -->
    <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">Submit support request</h3>
    <div class="cw-card" style="padding:20px">
      <form id="bugReportForm">
        <div style="margin-bottom:16px">
          <label for="supportTopic" style="font-size:11px;font-weight:700;color:var(--text-secondary);text-transform:uppercase;display:block;margin-bottom:6px">Topic</label>
          <select id="supportTopic" class="form-control" style="width:100%;padding:12px;border:1.5px solid var(--border);border-radius:10px">
            <option value="admissions">DASA/CIWG Admissions help</option>
            <option value="billing">Subscription & Billing queries</option>
            <option value="technical">Technical platform issues</option>
            <option value="academic">Academic / AI Tutor doubts</option>
          </select>
        </div>
        <div style="margin-bottom:16px">
          <label for="supportDesc" style="font-size:11px;font-weight:700;color:var(--text-secondary);text-transform:uppercase;display:block;margin-bottom:6px">Message Description</label>
          <textarea id="supportDesc" class="form-control" rows="4" placeholder="Explain your request in detail..." style="width:100%;padding:12px;border:1.5px solid var(--border);border-radius:10px;font-family:inherit"></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Submit Ticket</button>
      </form>
    </div>
  </div>`;
}

export function initHelpCenter() {
  // Toggle FAQs Accordion
  document.querySelectorAll('.faq-card-item').forEach(item => {
    makeClickable(item, () => {
      const ans = item.querySelector('.faq-answer');
      const icon = item.querySelector('i');
      const isHidden = ans.style.display === 'none' || ans.style.display === '';
      ans.style.display = isHidden ? 'block' : 'none';
      item.setAttribute('aria-expanded', !isHidden);
      if (icon) icon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
    });
  });

  // Support form submission
  const form = document.getElementById('bugReportForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert("Ticket submitted successfully! Support team will email you within 24 hours.");
      form.reset();
    });
  }

  refreshIcons();
}
