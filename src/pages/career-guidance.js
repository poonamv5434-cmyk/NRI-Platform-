// ============================================
// LMSDoors — AI Career Guidance (#/career)
// ============================================
import { getState } from '../gamification.js';
import { refreshIcons } from '../services/ui-utils.js';

export function renderCareerGuidance() {
  const state = getState();
  return `<div style="max-width:1000px;margin:0 auto;padding:20px">
    <!-- Header -->
    <div style="margin-bottom:28px">
      <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">🚀 AI Career & Admissions Guidance</h2>
      <p style="color:var(--text-secondary);font-size:14px">Map your academic performance to branch selections, placement statistics, and salary insights.</p>
    </div>

    <!-- Main Grid -->
    <div class="layout-main-sidebar">
      <div>
        <!-- Recommended Roadmap -->
        <div class="cw-card" style="padding:20px;margin-bottom:24px">
          <span style="font-size:10px;font-weight:700;color:var(--primary);text-transform:uppercase;letter-spacing:1px">AI Custom Career Path</span>
          <h3 style="font-size:16px;font-weight:800;margin-top:4px;margin-bottom:14px">Software Engineering & AI Specialist (IIT / BITS)</h3>
          <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin-bottom:16px">
            Based on your strong inclination toward Mathematics (Calculus/Algebra) and practice accuracy metrics, you show high aptitude for Computer Science and Computational Engineering pathways.
          </p>
          <div style="display:flex;flex-direction:column;gap:12px">
            <div style="display:flex;gap:12px;padding:12px;background:var(--bg);border-radius:10px">
              <strong style="font-size:13px;color:var(--primary)">1. B.Tech Computer Science</strong>
              <span style="font-size:12px;color:var(--text-secondary)">Target colleges: IIT Bombay, IIT Delhi, IIIT Hyderabad</span>
            </div>
            <div style="display:flex;gap:12px;padding:12px;background:var(--bg);border-radius:10px">
              <strong style="font-size:13px;color:var(--success)">2. Specializations</strong>
              <span style="font-size:12px;color:var(--text-secondary)">Data Science, Machine Learning, Systems Architecture</span>
            </div>
          </div>
        </div>

        <!-- Branch Comparison -->
        <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">Branch Comparison & Placement Statistics</h3>
        <div class="cw-card" style="padding:0;margin-bottom:24px;overflow:hidden">
          <table class="table" style="font-size:13px">
            <thead>
              <tr style="background:var(--bg-secondary);border-bottom:1px solid var(--border-light)">
                <th style="padding:12px 16px;text-align:left">Branch</th>
                <th style="padding:12px 16px;text-align:left">Avg Package</th>
                <th style="padding:12px 16px;text-align:left">Placement Rate</th>
              </tr>
            </thead>
            <tbody>
              <tr style="border-bottom:1px solid var(--border-light)">
                <td style="padding:12px 16px;font-weight:600">Computer Science (CSE)</td>
                <td style="padding:12px 16px">₹24.5 LPA</td>
                <td style="padding:12px 16px;color:var(--success-dark)">98.2%</td>
              </tr>
              <tr style="border-bottom:1px solid var(--border-light)">
                <td style="padding:12px 16px;font-weight:600">Electronics & Comm (ECE)</td>
                <td style="padding:12px 16px">₹18.2 LPA</td>
                <td style="padding:12px 16px;color:var(--success-dark)">94.5%</td>
              </tr>
              <tr>
                <td style="padding:12px 16px;font-weight:600">Electrical Engineering (EE)</td>
                <td style="padding:12px 16px">₹14.8 LPA</td>
                <td style="padding:12px 16px;color:var(--success-dark)">89.0%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Admission Predictor Shortcut -->
      <div>
        <div class="cw-card" style="padding:20px;margin-bottom:20px">
          <h3 style="font-size:14px;font-weight:700;margin-bottom:12px">🎯 College Admissions</h3>
          <p style="font-size:12px;color:var(--text-secondary);line-height:1.5;margin-bottom:14px">
            Evaluate your mock percentiles against DASA/CIWG closing cutoff ranks instantly.
          </p>
          <a href="#/predictors" class="btn btn-outline btn-block" style="text-align:center">Open College Predictor</a>
        </div>

        <div class="cw-card" style="padding:20px;background:var(--primary);color:white;border:none">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:8px">AI Career Guidance</h4>
          <p style="font-size:11px;opacity:0.9;line-height:1.5">Syllabus analysis and test analytics help identify branch preferences. Connect with an expert admissions counsellor for 1:1 mentorship sessions anytime.</p>
        </div>
      </div>
    </div>
  </div>`;
}

export function initCareerGuidance() {
  // Navigation elements
  refreshIcons();
}
