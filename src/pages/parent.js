// Parent Portal
import { refreshIcons } from '../services/ui-utils.js';

export function renderParent(id, sub) {
  const activeTab = sub || id || 'dashboard';

  return `
  <div style="max-width:1100px;margin:0 auto;padding:20px">
    <div class="page-header" style="margin-bottom:32px">
      <h1 class="page-title">Parent Portal</h1>
      <p class="page-description">Monitor your child's progress, attendance, and performance</p>
    </div>
    
    <div class="admission-tabs" id="parentTabs" style="margin-bottom:32px">
      <a href="#/parent/dashboard" class="admission-tab ${activeTab === 'dashboard' ? 'active' : ''}" style="text-decoration:none">Dashboard</a>
      <a href="#/parent/progress" class="admission-tab ${activeTab === 'progress' ? 'active' : ''}" style="text-decoration:none">Student Progress</a>
      <a href="#/parent/attendance" class="admission-tab ${activeTab === 'attendance' ? 'active' : ''}" style="text-decoration:none">Attendance</a>
      <a href="#/parent/fees" class="admission-tab ${activeTab === 'fees' ? 'active' : ''}" style="text-decoration:none">Fee Status</a>
      <a href="#/parent/trends" class="admission-tab ${activeTab === 'trends' ? 'active' : ''}" style="text-decoration:none">Performance Trends</a>
    </div>

    <div id="parentContent">
      ${renderParentContent(activeTab)}
    </div>
  </div>`;
}

function renderParentContent(tab) {
  switch (tab) {
    case 'dashboard':
      return `
        <div class="card card-flat" style="margin-bottom:32px;display:flex;align-items:center;gap:16px;background:var(--primary-50);border:1px solid var(--primary-100)">
          <div class="user-avatar" style="width:56px;height:56px;background:var(--gradient-primary)">KM</div>
          <div>
            <h3 style="color:var(--primary-dark);margin-bottom:4px">Viewing: Karan Mehta</h3>
            <p style="font-size:var(--text-sm);color:var(--text-secondary)">Grade 12 (JEE Main & Advanced Batch)</p>
          </div>
        </div>
        <div class="grid grid-3" style="gap:20px;margin-bottom:32px">
          <div class="dash-stat">
            <p>Recent Test Score</p>
            <h3 style="font-size:var(--text-xl);color:var(--success)">85%</h3>
          </div>
          <div class="dash-stat">
            <p>Attendance</p>
            <h3 style="font-size:var(--text-xl);color:var(--primary)">92%</h3>
          </div>
          <div class="dash-stat">
            <p>Teacher Remarks</p>
            <h3 style="font-size:var(--text-xl);color:var(--warning)">Good</h3>
          </div>
        </div>
      `;
    case 'progress':
    case 'attendance':
    case 'fees':
    case 'trends':
      return `
        <div class="card card-flat" style="text-align:center;padding:40px">
          <div style="width:64px;height:64px;background:var(--primary-100);color:var(--primary);border-radius:16px;display:flex;align-items:center;justify-content:center;margin:0 auto 16px">
            <i data-lucide="users-2" width="32" height="32"></i>
          </div>
          <h3>${tab.charAt(0).toUpperCase() + tab.slice(1)} Tracker</h3>
          <p style="color:var(--text-tertiary);max-width:400px;margin:8px auto 0">Enterprise monitoring module for parent overview is active.</p>
        </div>
      `;
    default:
      return '';
  }
}

export function initParent(id, sub) {
  refreshIcons();
}
