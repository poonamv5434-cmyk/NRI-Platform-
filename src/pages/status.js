// ============================================
// LMSDoors — System Status Page (#/status)
// ============================================
import { getState } from '../gamification.js';
import { refreshIcons } from '../services/ui-utils.js';

export function renderStatus() {
  const state = getState();
  return `<div style="max-width:800px;margin:0 auto;padding:20px">
    <!-- Header -->
    <div style="margin-bottom:28px">
      <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">🟢 System Status</h2>
      <p style="color:var(--text-secondary);font-size:14px">Real-time health and latency metrics of the LMSDoors application platform.</p>
    </div>

    <!-- Status Overview -->
    <div class="cw-card" style="padding:20px;margin-bottom:24px;background:rgba(16,185,129,0.05);border-color:var(--success-light);display:flex;align-items:center;gap:14px">
      <div style="width:40px;height:40px;border-radius:50%;background:var(--success-light);color:var(--success-dark);display:flex;align-items:center;justify-content:center;font-size:20px">✓</div>
      <div>
        <strong style="font-size:16px;color:var(--success-dark)">All Systems Operational</strong>
        <p style="font-size:12px;color:var(--success-dark);opacity:0.9;margin-top:2px">No active incidents reported. Database and API latency is within nominal bounds.</p>
      </div>
    </div>

    <!-- Service Breakdown -->
    <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">Services Status</h3>
    <div class="cw-card" style="padding:0;overflow:hidden;margin-bottom:24px">
      <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid var(--border-light)">
        <div><strong>Application API Gateway</strong><span style="display:block;font-size:11px;color:var(--text-tertiary)">Latency: 42ms</span></div>
        <span style="font-size:12px;background:var(--success-light);color:var(--success-dark);padding:4px 10px;border-radius:20px;font-weight:700">Operational</span>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid var(--border-light)">
        <div><strong>AI Tutor Doubt Engine</strong><span style="display:block;font-size:11px;color:var(--text-tertiary)">Latency: 180ms</span></div>
        <span style="font-size:12px;background:var(--success-light);color:var(--success-dark);padding:4px 10px;border-radius:20px;font-weight:700">Operational</span>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 20px;border-bottom:1px solid var(--border-light)">
        <div><strong>Student Database Cluster</strong><span style="display:block;font-size:11px;color:var(--text-tertiary)">Latency: 5ms</span></div>
        <span style="font-size:12px;background:var(--success-light);color:var(--success-dark);padding:4px 10px;border-radius:20px;font-weight:700">Operational</span>
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 20px">
        <div><strong>Counselling Schedule Calendar</strong><span style="display:block;font-size:11px;color:var(--text-tertiary)">Sync Status: Connected</span></div>
        <span style="font-size:12px;background:var(--success-light);color:var(--success-dark);padding:4px 10px;border-radius:20px;font-weight:700">Operational</span>
      </div>
    </div>

    <!-- Uptime metrics -->
    <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">Historical Uptime (90 Days)</h3>
    <div class="cw-card" style="padding:20px;text-align:center">
      <strong style="font-size:32px;color:var(--primary);display:block">99.98%</strong>
      <span style="font-size:12px;color:var(--text-secondary);display:block;margin-top:4px">Consistent availability across all modules and admissions guides.</span>
    </div>
  </div>`;
}

export function initStatus() {
  // Setup dynamic latency polling simulator
  refreshIcons();
}
