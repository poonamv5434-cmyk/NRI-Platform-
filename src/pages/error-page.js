import { refreshIcons } from '../services/ui-utils.js';

// ============================================
// LMSDoors — 404 Error Page (#/404)
// ============================================
export function renderErrorPage() {
  return `<div style="max-width:600px;margin:80px auto;text-align:center;padding:20px">
    <div style="font-size:72px;margin-bottom:20px;animation:float 3s infinite">🧐</div>
    <h2 style="font-size:32px;font-weight:900;margin-bottom:12px;letter-spacing:-0.03em">Page Not Found</h2>
    <p style="color:var(--text-secondary);font-size:15px;line-height:1.6;margin-bottom:28px">
      The route you are trying to access does not exist or has been moved to a new section. Let's get you back on track!
    </p>
    <div style="display:flex;justify-content:center;gap:12px">
      <a href="#/dashboard" class="btn btn-primary" style="padding:12px 24px">Go to Dashboard</a>
      <a href="#/" class="btn btn-outline" style="padding:12px 24px">Go Home</a>
    </div>
  </div>`;
}

export function initErrorPage() {
  refreshIcons();
}
