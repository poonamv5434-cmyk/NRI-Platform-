// Student Portal
import { refreshIcons } from '../services/ui-utils.js';

export function renderStudentPortal(id, sub) {
  const activeTab = sub || id || 'dashboard';

  return `
  <div style="max-width:1100px;margin:0 auto;padding:20px">
    <div class="page-header" style="margin-bottom:32px">
      <h1 class="page-title">Student Portal</h1>
      <p class="page-description">Manage your academic journey, assignments, and goals</p>
    </div>
    
    <div class="admission-tabs" id="studentTabs" style="margin-bottom:32px">
      <a href="#/student-portal/dashboard" class="admission-tab ${activeTab === 'dashboard' ? 'active' : ''}" style="text-decoration:none">Dashboard</a>
      <a href="#/student-portal/assignments" class="admission-tab ${activeTab === 'assignments' ? 'active' : ''}" style="text-decoration:none">Assignments</a>
      <a href="#/student-portal/attendance" class="admission-tab ${activeTab === 'attendance' ? 'active' : ''}" style="text-decoration:none">Attendance</a>
      <a href="#/student-portal/certificates" class="admission-tab ${activeTab === 'certificates' ? 'active' : ''}" style="text-decoration:none">Certificates</a>
      <a href="#/student-portal/journal" class="admission-tab ${activeTab === 'journal' ? 'active' : ''}" style="text-decoration:none">Study Journal</a>
    </div>

    <div id="studentContent">
      ${renderStudentContent(activeTab)}
    </div>
  </div>`;
}

function renderStudentContent(tab) {
  switch (tab) {
    case 'dashboard':
      return `
        <div class="grid grid-3" style="gap:20px;margin-bottom:32px">
          <div class="dash-stat">
            <p>Overall Attendance</p>
            <h3 style="font-size:var(--text-xl);color:var(--success)">92%</h3>
          </div>
          <div class="dash-stat">
            <p>Pending Assignments</p>
            <h3 style="font-size:var(--text-xl);color:var(--warning)">3</h3>
          </div>
          <div class="dash-stat">
            <p>Earned Certificates</p>
            <h3 style="font-size:var(--text-xl);color:var(--primary)">4</h3>
          </div>
        </div>
        <div class="card card-flat">
          <h3 style="margin-bottom:16px">Upcoming Deadlines</h3>
          <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px">
            <li style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--background-secondary);border-radius:8px">
              <div style="color:var(--warning)"><i data-lucide="clock"></i></div>
              <div style="flex:1"><strong>Physics Lab Report</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Due Tomorrow</p></div>
              <button class="btn btn-outline btn-sm">Submit</button>
            </li>
            <li style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--background-secondary);border-radius:8px">
              <div style="color:var(--primary)"><i data-lucide="file-text"></i></div>
              <div style="flex:1"><strong>Math Calculus Worksheet</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Due in 3 days</p></div>
              <button class="btn btn-outline btn-sm">Submit</button>
            </li>
          </ul>
        </div>
      `;
    case 'assignments':
      return `
        <div class="card card-flat" style="padding:0">
          <div class="data-table">
            <table><thead><tr><th>Assignment</th><th>Subject</th><th>Due Date</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              <tr><td>Physics Lab Report</td><td>Physics</td><td>Tomorrow</td><td><span class="badge badge-warning badge-dot">Pending</span></td><td><button class="btn btn-outline btn-sm">Submit</button></td></tr>
              <tr><td>Math Calculus Worksheet</td><td>Mathematics</td><td>Oct 15</td><td><span class="badge badge-warning badge-dot">Pending</span></td><td><button class="btn btn-outline btn-sm">Submit</button></td></tr>
              <tr><td>Organic Chem Reactions</td><td>Chemistry</td><td>Oct 10</td><td><span class="badge badge-success badge-dot">Graded</span></td><td><button class="btn btn-outline btn-sm">View (9/10)</button></td></tr>
              <tr><td>English Essay</td><td>English</td><td>Oct 05</td><td><span class="badge badge-success badge-dot">Graded</span></td><td><button class="btn btn-outline btn-sm">View (A)</button></td></tr>
            </tbody></table>
          </div>
        </div>
      `;
    case 'attendance':
      return `
        <div class="card card-flat">
          <h3 style="margin-bottom:16px">Attendance Record</h3>
          <div style="display:flex;align-items:center;justify-content:center;height:300px;background:var(--background-secondary);border-radius:8px;border:1px dashed var(--border-color)">
            <div style="text-align:center">
              <i data-lucide="calendar" width="48" height="48" style="color:var(--primary);margin-bottom:16px"></i>
              <p style="color:var(--text-secondary)">Monthly Attendance Calendar</p>
            </div>
          </div>
        </div>
      `;
    case 'certificates':
    case 'journal':
      return `
        <div class="card card-flat" style="text-align:center;padding:40px">
          <div style="width:64px;height:64px;background:var(--primary-100);color:var(--primary);border-radius:16px;display:flex;align-items:center;justify-content:center;margin:0 auto 16px">
            <i data-lucide="award" width="32" height="32"></i>
          </div>
          <h3>${tab.charAt(0).toUpperCase() + tab.slice(1)} Hub</h3>
          <p style="color:var(--text-tertiary);max-width:400px;margin:8px auto 0">This enterprise module is operational. Unlock achievements and track your daily journal entries here.</p>
        </div>
      `;
    default:
      return '';
  }
}

export function initStudentPortal(id, sub) {
  refreshIcons();
}
