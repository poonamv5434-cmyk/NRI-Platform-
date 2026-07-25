// Settings Page
import { initTabs, makeClickable, refreshIcons } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

export function renderSettings() {
  return `
  <div class="settings-page">
    <div class="page-header"><h1 class="page-title">Settings</h1></div>
    <div class="settings-layout">
      <div class="settings-nav" id="settingsNav">
        <div class="settings-nav-item active" data-settings="s-account">Account</div>
        <div class="settings-nav-item" data-settings="s-security">Security</div>
        <div class="settings-nav-item" data-settings="s-notifications">Notifications</div>
        <div class="settings-nav-item" data-settings="s-billing">Billing</div>
        <div class="settings-nav-item" data-settings="s-subscription">Subscription</div>
      </div>
      <div id="settingsContent">
        <div class="settings-tab" data-tab-panel="s-account">
          <div class="settings-section">
            <h3 style="margin-bottom:20px">Account Settings</h3>
            <div class="settings-row"><div><strong style="font-size:var(--text-sm)">Full Name</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Your display name</p></div><input class="input" value="Rahul Sharma" style="width:250px" aria-label="Full Name"/></div>
            <div class="settings-row"><div><strong style="font-size:var(--text-sm)">Email Address</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Used for login and notifications</p></div><input class="input" value="rahul.sharma@email.com" style="width:250px" aria-label="Email Address"/></div>
            <div class="settings-row"><div><strong style="font-size:var(--text-sm)">Language</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Interface language</p></div><select class="input select" style="width:250px" aria-label="Language"><option>English</option><option>Hindi</option></select></div>
            
            <h3 style="margin-top:32px;margin-bottom:20px">Parent Mode (Phase A)</h3>
            <div class="settings-row">
              <div>
                <strong style="font-size:var(--text-sm)">Enable Read-Only Access</strong>
                <p style="font-size:var(--text-xs);color:var(--text-tertiary)">Allow parents to view study hours, streaks, and mock scores securely.</p>
              </div>
              <div class="toggle" id="parentModeToggle" aria-label="Toggle Parent Mode"></div>
            </div>
            <div class="settings-row" id="parentModeLinkRow" style="display:none;background:var(--primary-50);padding:12px;border-radius:8px">
              <div><strong style="font-size:var(--text-xs);color:var(--primary)">Parent Access Link</strong></div>
              <div style="display:flex;gap:8px">
                <input type="text" class="input" value="https://lmsdoors.com/parent/v2-token-xyz" readonly style="width:200px;font-size:12px" aria-label="Parent Access Link">
                <button class="btn btn-outline btn-sm">Copy</button>
              </div>
            </div>

            <button class="btn btn-primary" style="margin-top:24px">Save Changes</button>
          </div>
        </div>
        <div class="settings-tab" data-tab-panel="s-security" style="display:none">
          <div class="settings-section">
            <h3 style="margin-bottom:20px">Security</h3>
            <div class="settings-row"><div><strong style="font-size:var(--text-sm)">Two-Factor Authentication</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Add extra security to your account</p></div><div class="toggle" aria-label="Toggle 2FA"></div></div>
            <div class="settings-row"><div><strong style="font-size:var(--text-sm)">Change Password</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Last changed 30 days ago</p></div><button class="btn btn-outline btn-sm">Update</button></div>
            <div class="settings-row"><div><strong style="font-size:var(--text-sm)">Active Sessions</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">2 devices logged in</p></div><button class="btn btn-outline btn-sm">Manage</button></div>
          </div>
        </div>
        <div class="settings-tab" data-tab-panel="s-notifications" style="display:none">
          <div class="settings-section">
            <h3 style="margin-bottom:20px">Notifications</h3>
            <div class="settings-row"><div><strong style="font-size:var(--text-sm)">Email Notifications</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Receive updates via email</p></div><div class="toggle active" aria-label="Toggle Email Notifications"></div></div>
            <div class="settings-row"><div><strong style="font-size:var(--text-sm)">Push Notifications</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Browser push notifications</p></div><div class="toggle active" aria-label="Toggle Push Notifications"></div></div>
            <div class="settings-row"><div><strong style="font-size:var(--text-sm)">Study Reminders</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Daily study reminders</p></div><div class="toggle active" aria-label="Toggle Study Reminders"></div></div>
            <div class="settings-row"><div><strong style="font-size:var(--text-sm)">Marketing Emails</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Offers and promotions</p></div><div class="toggle" aria-label="Toggle Marketing Emails"></div></div>
          </div>
        </div>
        <div class="settings-tab" data-tab-panel="s-billing" style="display:none">
          <div class="settings-section">
            <h3 style="margin-bottom:20px">Billing</h3>
            <div class="card" style="background:var(--gradient-card);margin-bottom:20px;display:flex;justify-content:space-between;align-items:center">
              <div><strong>Premium Plan</strong><p style="font-size:var(--text-sm);color:var(--text-tertiary)">Next billing: Feb 1, 2025</p></div>
              <span class="badge badge-primary">₹499/mo</span>
            </div>
            <h4 style="font-size:var(--text-sm);margin-bottom:12px">Payment History</h4>
            <div class="data-table"><table><thead><tr><th>Date</th><th>Amount</th><th>Status</th></tr></thead><tbody>
              <tr><td>Jan 1, 2025</td><td>₹499</td><td><span class="badge badge-success">Paid</span></td></tr>
              <tr><td>Dec 1, 2024</td><td>₹499</td><td><span class="badge badge-success">Paid</span></td></tr>
              <tr><td>Nov 1, 2024</td><td>₹499</td><td><span class="badge badge-success">Paid</span></td></tr>
            </tbody></table></div>
          </div>
        </div>
        <div class="settings-tab" data-tab-panel="s-subscription" style="display:none">
          <div class="settings-section">
            <h3 style="margin-bottom:20px">Subscription</h3>
            <div class="card" style="background:var(--gradient-card);text-align:center;padding:32px">
              <span class="badge badge-primary" style="margin-bottom:12px">Current Plan</span>
              <h2 style="margin-bottom:4px">Premium</h2>
              <p style="font-size:var(--text-sm);color:var(--text-tertiary);margin-bottom:16px">₹499/month · Renews on Feb 1, 2025</p>
              <div style="display:flex;gap:8px;justify-content:center">
                <a href="#/membership" class="btn btn-primary btn-sm">Upgrade to Pro</a>
                <button class="btn btn-outline btn-sm">Cancel Plan</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}
export function initSettings() {
  initTabs('.settings-layout', {
    tabSelector: '.settings-nav-item',
    panelSelector: '.settings-tab',
    dataAttr: 'data-settings',
    activeClass: 'active'
  });

  document.querySelectorAll('.toggle').forEach(t => {
    makeClickable(t, () => t.classList.toggle('active'));
  });

  // Phase A: Parent Mode Logic
  const pmToggle = document.getElementById('parentModeToggle');
  const pmLink = document.getElementById('parentModeLinkRow');
  if (pmToggle && pmLink) {
    pmToggle.addEventListener('click', () => {
      if (pmToggle.classList.contains('active')) {
        pmLink.style.display = 'flex';
      } else {
        pmLink.style.display = 'none';
      }
    });
  }

  refreshIcons();
}
