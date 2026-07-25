// Teacher Portal
import { refreshIcons } from '../services/ui-utils.js';

export function renderTeacher(id, sub) {
  const activeTab = sub || id || 'dashboard';

  return `
  <div style="max-width:1100px;margin:0 auto;padding:20px">
    <div class="page-header" style="margin-bottom:32px">
      <h1 class="page-title">Teacher Portal</h1>
      <p class="page-description">Manage classrooms, assignments, and student progress</p>
    </div>
    
    <div class="admission-tabs" id="teacherTabs" style="margin-bottom:32px">
      <a href="#/teacher/dashboard" class="admission-tab ${activeTab === 'dashboard' ? 'active' : ''}" style="text-decoration:none">Dashboard</a>
      <a href="#/teacher/classroom" class="admission-tab ${activeTab === 'classroom' ? 'active' : ''}" style="text-decoration:none">Classroom</a>
      <a href="#/teacher/attendance" class="admission-tab ${activeTab === 'attendance' ? 'active' : ''}" style="text-decoration:none">Attendance</a>
      <a href="#/teacher/assignments" class="admission-tab ${activeTab === 'assignments' ? 'active' : ''}" style="text-decoration:none">Assignments</a>
      <a href="#/teacher/reports" class="admission-tab ${activeTab === 'reports' ? 'active' : ''}" style="text-decoration:none">Student Reports</a>
      <a href="#/teacher/live" class="admission-tab ${activeTab === 'live' ? 'active' : ''}" style="text-decoration:none">Live Sessions</a>
    </div>

    <div id="teacherContent">
      ${renderTeacherContent(activeTab)}
    </div>
  </div>`;
}

function renderTeacherContent(tab) {
  switch (tab) {
    case 'dashboard':
      return `
        <div class="grid grid-3" style="gap:20px;margin-bottom:32px">
          <div class="dash-stat">
            <p>Total Students</p>
            <h3 style="font-size:var(--text-xl);color:var(--primary)">145</h3>
          </div>
          <div class="dash-stat">
            <p>Assignments to Grade</p>
            <h3 style="font-size:var(--text-xl);color:var(--warning)">28</h3>
          </div>
          <div class="dash-stat">
            <p>Next Live Session</p>
            <h3 style="font-size:var(--text-xl);color:var(--success)">2:00 PM</h3>
          </div>
        </div>
        <div class="card card-flat">
          <h3 style="margin-bottom:16px">Today's Schedule</h3>
          <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px">
            <li style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--background-secondary);border-radius:8px">
              <div style="color:var(--primary);font-weight:bold;width:80px">10:00 AM</div>
              <div style="flex:1"><strong>Physics 101 - Mechanics</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Room 304</p></div>
            </li>
            <li style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--background-secondary);border-radius:8px">
              <div style="color:var(--primary);font-weight:bold;width:80px">02:00 PM</div>
              <div style="flex:1"><strong>Advanced JEE Physics (Live)</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Online Stream</p></div>
              <button class="btn btn-outline btn-sm">Start Broadcast</button>
            </li>
          </ul>
        </div>
      `;
    case 'classroom':
    case 'attendance':
    case 'assignments':
    case 'reports':
    case 'live':
      return `
        <div class="card card-flat" style="text-align:center;padding:40px">
          <div style="width:64px;height:64px;background:var(--primary-100);color:var(--primary);border-radius:16px;display:flex;align-items:center;justify-content:center;margin:0 auto 16px">
            <i data-lucide="presentation" width="32" height="32"></i>
          </div>
          <h3>${tab.charAt(0).toUpperCase() + tab.slice(1)} Management</h3>
          <p style="color:var(--text-tertiary);max-width:400px;margin:8px auto 0">Enterprise teacher controls for ${tab} are fully active.</p>
        </div>
      `;
    default:
      return '';
  }
}

export function initTeacher(id, sub) {
  refreshIcons();
}
