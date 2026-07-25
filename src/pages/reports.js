// ============================================
// LMSDoors — AI Reports Dashboard (#/reports)
// ============================================
import { getState } from '../gamification.js';
import { refreshIcons } from '../services/ui-utils.js';

export function renderReports() {
  const state = getState();
  return `<div style="max-width:1000px;margin:0 auto;padding:20px">
    <!-- Header -->
    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:28px" class="section-header">
      <div>
        <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">📊 Weekly & Monthly Reports</h2>
        <p style="color:var(--text-secondary);font-size:14px">Performance summaries and recommendations generated for you and your parents.</p>
      </div>
      <button class="btn btn-primary" id="btnExportPDF" style="display:flex;align-items:center;gap:8px">
        <i data-lucide="download" width="16" height="16"></i>
        Export PDF Report
      </button>
    </div>

    <!-- Main Grid -->
    <div class="layout-main-sidebar">
      <div>
        <!-- Executive Summary -->
        <div class="cw-card" style="padding:20px;margin-bottom:24px">
          <span style="font-size:10px;font-weight:700;color:var(--primary);text-transform:uppercase;letter-spacing:1px">AI Executive Summary</span>
          <h3 style="font-size:16px;font-weight:800;margin-top:4px;margin-bottom:12px">Weekly Performance Summary (July 14 - July 20)</h3>
          <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin-bottom:16px">
            During the past 7 days, your study consistency remained highly resilient with an average of 6.2 hours per day. Math was your strongest area with an accuracy of 82% in calculus mock questions. However, Physics concepts related to magnetism showed a slight accuracy dip (52%), which is currently in your revision queue.
          </p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div style="padding:12px;background:var(--success-light);border:1px solid var(--success);border-radius:8px">
              <span style="font-size:11px;color:var(--success-dark);font-weight:700">Primary Strength</span>
              <span style="font-size:13px;color:var(--success-dark);display:block;margin-top:2px">Calculus & Limits (Math)</span>
            </div>
            <div style="padding:12px;background:var(--error-light);border:1px solid var(--error);border-radius:8px">
              <span style="font-size:11px;color:var(--error-dark);font-weight:700">Primary Action Item</span>
              <span style="font-size:13px;color:var(--error-dark);display:block;margin-top:2px">Magnetism Formulas (Physics)</span>
            </div>
          </div>
        </div>

        <!-- Subject Breakdown -->
        <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">Accuracy by Subject</h3>
        <div class="cw-card" style="padding:20px;margin-bottom:24px">
          <div style="display:flex;flex-direction:column;gap:16px">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
                <strong>Mathematics</strong>
                <span style="color:var(--primary);font-weight:700">82% Accuracy</span>
              </div>
              <div style="height:6px;background:var(--gray-200);border-radius:3px;overflow:hidden">
                <div style="height:100%;width:82%;background:var(--primary);border-radius:3px"></div>
              </div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
                <strong>Chemistry</strong>
                <span style="color:var(--success);font-weight:700">76% Accuracy</span>
              </div>
              <div style="height:6px;background:var(--gray-200);border-radius:3px;overflow:hidden">
                <div style="height:100%;width:76%;background:var(--success);border-radius:3px"></div>
              </div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
                <strong>Physics</strong>
                <span style="color:var(--warning-dark);font-weight:700">62% Accuracy</span>
              </div>
              <div style="height:6px;background:var(--gray-200);border-radius:3px;overflow:hidden">
                <div style="height:100%;width:62%;background:var(--warning);border-radius:3px"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Parent Summary Sidebar -->
      <div>
        <div class="cw-card" style="padding:20px;margin-bottom:20px">
          <h3 style="font-size:14px;font-weight:700;margin-bottom:12px">👪 Parent Portal Report</h3>
          <p style="font-size:12px;color:var(--text-secondary);line-height:1.5;margin-bottom:14px">
            Your parents have a read-only portal view enabled. Here is the summary sent in their weekly email alert:
          </p>
          <div style="background:var(--bg);padding:12px;border-radius:10px;border:1px solid var(--border-light);font-size:11px;color:var(--text-secondary)">
            <strong style="color:var(--text-primary);display:block;margin-bottom:4px">Email Status: Delivered</strong>
            Weekly Study Time: 43.4 Hours (100% of target)<br>
            Mock tests completed: 2/2<br>
            Parent feedback rating: "Very consistent"
          </div>
        </div>

        <div class="cw-card" style="padding:20px;background:linear-gradient(135deg, var(--primary), var(--primary-light));color:white;border:none">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:8px">Next Report Release</h4>
          <p style="font-size:12px;opacity:0.9">Monthly summary report for July will be compiled automatically in 6 days.</p>
        </div>
      </div>
    </div>
  </div>`;
}

export function initReports() {
  const btnPDF = document.getElementById('btnExportPDF');
  if (btnPDF) {
    btnPDF.addEventListener('click', () => {
      alert("Simulating PDF Generator: Compiling detailed study data, charts, and recommendations. Downloading report-july.pdf...");
    });
  }
  refreshIcons();
}
