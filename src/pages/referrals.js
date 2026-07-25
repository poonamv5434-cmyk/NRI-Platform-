// ============================================
// LMSDoors — Referrals & Rewards (#/referrals)
// ============================================
import { getState } from '../gamification.js';
import { refreshIcons } from '../services/ui-utils.js';

export function renderReferrals() {
  const state = getState();
  return `<div style="max-width:800px;margin:0 auto;padding:20px">
    <!-- Header -->
    <div style="margin-bottom:28px">
      <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">🎁 Referrals & Rewards</h2>
      <p style="color:var(--text-secondary);font-size:14px">Share LMSDoors with fellow NRI/JEE/NEET aspirants. Earn free premium months and study points.</p>
    </div>

    <!-- Referral Stats -->
    <div class="cw-card" style="padding:24px;margin-bottom:24px;background:linear-gradient(135deg, rgba(91,76,255,0.05), rgba(124,107,255,0.05));border-color:var(--primary-200)">
      <h3 style="font-size:16px;font-weight:700;margin-bottom:16px">Your Referrals Summary</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;text-align:center">
        <div>
          <span style="font-size:10px;color:var(--text-tertiary);text-transform:uppercase;display:block">Total Invites</span>
          <strong style="font-size:28px;color:var(--primary);display:block;margin-top:4px">4</strong>
        </div>
        <div style="border-left:1px solid var(--border-light)">
          <span style="font-size:10px;color:var(--text-tertiary);text-transform:uppercase;display:block">Earnings</span>
          <strong style="font-size:28px;color:var(--success-dark);display:block;margin-top:4px">₹1,500</strong>
        </div>
        <div style="border-left:1px solid var(--border-light)">
          <span style="font-size:10px;color:var(--text-tertiary);text-transform:uppercase;display:block">Free Pro Months</span>
          <strong style="font-size:28px;color:var(--text-primary);display:block;margin-top:4px">2 Months</strong>
        </div>
      </div>
    </div>

    <!-- Referral Link -->
    <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">Your Unique Invite Link</h3>
    <div class="cw-card" style="padding:20px;margin-bottom:24px;display:flex;gap:12px;align-items:center">
      <input type="text" id="referralLinkInput" readonly value="https://lmsdoors.com/invite/rahul581" style="flex:1;padding:12px;border:1.5px solid var(--border);border-radius:10px;font-size:13px;background:var(--bg)" />
      <button class="btn btn-primary" id="btnCopyReferral">Copy Link</button>
    </div>

    <!-- Referral History -->
    <h3 style="font-size:18px;font-weight:700;margin-bottom:14px">Referred Friends</h3>
    <div class="cw-card" style="padding:0;overflow:hidden">
      <table class="table" style="font-size:13px">
        <thead>
          <tr style="background:var(--bg-secondary);border-bottom:1px solid var(--border-light)">
            <th style="padding:12px 16px;text-align:left">Friend</th>
            <th style="padding:12px 16px;text-align:left">Status</th>
            <th style="padding:12px 16px;text-align:left">Your Reward</th>
          </tr>
        </thead>
        <tbody>
          <tr style="border-bottom:1px solid var(--border-light)">
            <td style="padding:12px 16px;font-weight:600">Arjun Mehta (JEE Aspirant)</td>
            <td style="padding:12px 16px;color:var(--success-dark)">Registered & Subscribed</td>
            <td style="padding:12px 16px;font-weight:600">1 Free Month Pro</td>
          </tr>
          <tr style="border-bottom:1px solid var(--border-light)">
            <td style="padding:12px 16px;font-weight:600">Siddharth Rao (NEET Aspirant)</td>
            <td style="padding:12px 16px;color:var(--success-dark)">Registered & Subscribed</td>
            <td style="padding:12px 16px;font-weight:600">₹500 Discount</td>
          </tr>
          <tr>
            <td style="padding:12px 16px;font-weight:600">Priya K. (SAT Aspirant)</td>
            <td style="padding:12px 16px;color:var(--text-tertiary)">Pending Onboarding</td>
            <td style="padding:12px 16px;color:var(--text-tertiary)">Points Pending</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>`;
}

export function initReferrals() {
  const btnCopy = document.getElementById('btnCopyReferral');
  if (btnCopy) {
    btnCopy.addEventListener('click', () => {
      const link = document.getElementById('referralLinkInput');
      if (link) {
        link.select();
        document.execCommand('copy');
        alert("Referral link copied to clipboard!");
      }
    });
  }
  refreshIcons();
}
