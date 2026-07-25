// ============================================
// LMSDoors — AI Admissions Portal (#/ai-admissions)
// ============================================
import { getState } from '../gamification.js';
import { refreshIcons, makeClickable } from '../services/ui-utils.js';

export function renderAIAdmissions() {
  const state = getState();
  return `<div style="max-width:1000px;margin:0 auto;padding:20px">
    <!-- Header -->
    <div style="margin-bottom:28px">
      <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">🤖 AI Admissions & Choice Filling Portal</h2>
      <p style="color:var(--text-secondary);font-size:14px">Upload documents for real-time validation, compare branch choices, and evaluate seat possibilities.</p>
    </div>

    <!-- Main Grid -->
    <div class="layout-main-sidebar">
      <div>
        <!-- AI Document Verification -->
        <div class="cw-card" style="padding:20px;margin-bottom:24px">
          <h3 style="font-size:16px;font-weight:700;margin-bottom:14px">📄 AI Document Checker</h3>
          <p style="font-size:13px;color:var(--text-secondary);line-height:1.5;margin-bottom:16px">
            Upload your Class 12 marksheet, passport pages, or category certifications to run verification checks matching official DASA requirements.
          </p>
          <div style="border:2px dashed var(--primary-200);background:var(--primary-50);padding:32px;text-align:center;border-radius:14px;cursor:pointer;margin-bottom:16px" id="dragDropDocs" tabindex="0" aria-label="Upload documents" role="button">
            <span style="font-size:32px;display:block;margin-bottom:8px">📤</span>
            <strong style="color:var(--primary)">Click to upload DASA Documents</strong>
            <p style="font-size:11px;color:var(--text-tertiary);margin-top:4px">Supports PDF, PNG, JPG up to 10MB</p>
          </div>
          <div style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--success-light);border:1.5px solid var(--success);border-radius:10px;display:none" id="docUploadSuccess">
            <span style="color:var(--success-dark);font-weight:700">✓ Marksheet verified successfully! AI detected CBSE Board, passing score matches guidelines.</span>
          </div>
        </div>

        <!-- AI Branch Selector -->
        <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">🧠 AI Branch & Choice Optimizer</h3>
        <div class="cw-card" style="padding:20px">
          <div style="display:flex;flex-direction:column;gap:16px">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
                <strong>Computer Science (IIT/NIT)</strong>
                <span style="color:var(--success);font-weight:700">92% Aptitude match</span>
              </div>
              <div style="height:6px;background:var(--gray-200);border-radius:3px;overflow:hidden">
                <div style="height:100%;width:92%;background:var(--success);border-radius:3px"></div>
              </div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px">
                <strong>Data Science & AI Specializations</strong>
                <span style="color:var(--primary);font-weight:700">86% Aptitude match</span>
              </div>
              <div style="height:6px;background:var(--gray-200);border-radius:3px;overflow:hidden">
                <div style="height:100%;width:86%;background:var(--primary);border-radius:3px"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- AI Assistant Sidebar -->
      <div>
        <div class="cw-card" style="padding:20px;margin-bottom:20px">
          <h3 style="font-size:14px;font-weight:700;margin-bottom:12px">🤖 AI Choice Recommender</h3>
          <p style="font-size:12px;color:var(--text-secondary);line-height:1.5;margin-bottom:14px">
            Generate your optimized preference checklist dynamically according to previous cutoff ranks.
          </p>
          <button class="btn btn-outline btn-block" onclick="alert('Generating optimized preference checklist... DASA choice filling simulated!')">Optimize Preferences</button>
        </div>

        <div class="cw-card" style="padding:20px;background:var(--primary);color:white;border:none">
          <h4 style="font-size:14px;font-weight:700;margin-bottom:8px">AI Admissions</h4>
          <p style="font-size:11px;opacity:0.9;line-height:1.5">Verify category proofs, calculate eligibility thresholds, and choose preference filling loops securely.</p>
        </div>
      </div>
    </div>
  </div>`;
}

export function initAIAdmissions() {
  const dragDrop = document.getElementById('dragDropDocs');
  const successBox = document.getElementById('docUploadSuccess');
  if (dragDrop && successBox) {
    makeClickable(dragDrop, () => {
      dragDrop.style.display = 'none';
      successBox.style.display = 'flex';
    });
  }
  refreshIcons();
}
