// ============================================
// LMSDoors — Product Changelog (#/changelog)
// ============================================
import { getState } from '../gamification.js';
import { refreshIcons } from '../services/ui-utils.js';

export function renderChangelog() {
  const state = getState();
  return `<div style="max-width:800px;margin:0 auto;padding:20px">
    <!-- Header -->
    <div style="margin-bottom:28px">
      <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">🆕 What's New — Changelog</h2>
      <p style="color:var(--text-secondary);font-size:14px">Track the latest feature releases, performance upgrades, and curriculum updates on LMSDoors.</p>
    </div>

    <!-- Timeline of Updates -->
    <div style="position:relative;padding-left:32px;border-left:2px solid var(--border-light)">
      
      <!-- Update 1 -->
      <div style="position:relative;margin-bottom:36px">
        <div style="position:absolute;left:-41px;top:4px;width:16px;height:16px;border-radius:50%;background:var(--primary);border:4px solid white"></div>
        <span style="font-size:11px;font-weight:700;color:var(--primary);text-transform:uppercase;letter-spacing:1px">July 2026 · v2.1.0</span>
        <h3 style="font-size:18px;font-weight:800;margin-top:4px;margin-bottom:10px">3D AI Health Sphere & Premium Transitions</h3>
        <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin-bottom:12px">
          We have updated the student dashboard with a fully interactive 3D WebGL progress sphere reflecting study consistency, accuracy, and revision status. Page loads now use GSAP spring transitions for a silky-smooth navigation experience.
        </p>
        <ul style="list-style-type:disc;padding-left:20px;font-size:12px;color:var(--text-secondary);line-height:1.6">
          <li>Added 3D golden trophy rendering on achievements.</li>
          <li>Added voice visualizer effects inside the AI Tutor module.</li>
          <li>Optimized local caching on web resources.</li>
        </ul>
      </div>

      <!-- Update 2 -->
      <div style="position:relative;margin-bottom:36px">
        <div style="position:absolute;left:-41px;top:4px;width:16px;height:16px;border-radius:50%;background:var(--gray-300);border:4px solid white"></div>
        <span style="font-size:11px;font-weight:700;color:var(--text-tertiary);text-transform:uppercase;letter-spacing:1px">June 2026 · v2.0.0</span>
        <h3 style="font-size:18px;font-weight:800;margin-top:4px;margin-bottom:10px">Grand V2 Personalization Release</h3>
        <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin-bottom:12px">
          The official rollout of the personalized smart homepage, adaptive study countdown metrics, parent monitoring dashboards, and the direct Lesson Player modules.
        </p>
      </div>

    </div>
  </div>`;
}

export function initChangelog() {
  // Navigation scripts
  refreshIcons();
}
