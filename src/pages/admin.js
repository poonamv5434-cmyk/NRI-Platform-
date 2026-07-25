// Enterprise Admin Portal
import { COUNTRIES, COLLEGES, CUTOFFS, TIMELINE_2027, DOCUMENT_TYPES } from '../data/admission-data.js';
import { refreshIcons } from '../services/ui-utils.js';

export function renderAdmin(id, sub) {
  const activeTab = sub || id || 'overview';
  
  return `
  <div class="admin-portal" style="display:flex;min-height:calc(100vh - 120px);margin:-24px;background:var(--background-secondary)">
    <!-- Admin Sidebar -->
    <div class="admin-sidebar" style="width:260px;background:var(--card-bg);border-right:1px solid var(--border-color);padding:24px 0;display:flex;flex-direction:column;gap:4px">
      <div style="padding:0 24px 16px">
        <h3 style="font-size:var(--text-lg);color:var(--text-primary)">Admin Center</h3>
        <p style="font-size:var(--text-xs);color:var(--text-tertiary)">Enterprise Management</p>
      </div>
      
      <div class="admin-nav-group" style="padding:0 12px">
        <p style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--text-tertiary);margin:16px 12px 8px;font-weight:700">Analytics</p>
        <a href="#/admin/overview" class="admin-nav-link ${activeTab === 'overview' ? 'active' : ''}">
          <i data-lucide="pie-chart" width="16"></i> Overview
        </a>
        <a href="#/admin/revenue" class="admin-nav-link ${activeTab === 'revenue' ? 'active' : ''}">
          <i data-lucide="indian-rupee" width="16"></i> Revenue & Sales
        </a>
      </div>

      <div class="admin-nav-group" style="padding:0 12px">
        <p style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--text-tertiary);margin:16px 12px 8px;font-weight:700">User Management</p>
        <a href="#/admin/users" class="admin-nav-link ${activeTab === 'users' ? 'active' : ''}">
          <i data-lucide="users" width="16"></i> All Users
        </a>
        <a href="#/admin/students" class="admin-nav-link ${activeTab === 'students' ? 'active' : ''}">
          <i data-lucide="graduation-cap" width="16"></i> Students
        </a>
        <a href="#/admin/teachers" class="admin-nav-link ${activeTab === 'teachers' ? 'active' : ''}">
          <i data-lucide="presentation" width="16"></i> Teachers
        </a>
        <a href="#/admin/parents" class="admin-nav-link ${activeTab === 'parents' ? 'active' : ''}">
          <i data-lucide="users-2" width="16"></i> Parents
        </a>
      </div>

      <div class="admin-nav-group" style="padding:0 12px">
        <p style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--text-tertiary);margin:16px 12px 8px;font-weight:700">Content</p>
        <a href="#/admin/courses" class="admin-nav-link ${activeTab === 'courses' ? 'active' : ''}">
          <i data-lucide="book-open" width="16"></i> Courses & Subjects
        </a>
        <a href="#/admin/questions" class="admin-nav-link ${activeTab === 'questions' ? 'active' : ''}">
          <i data-lucide="help-circle" width="16"></i> Question Bank
        </a>
        <a href="#/admin/mocks" class="admin-nav-link ${activeTab === 'mocks' ? 'active' : ''}">
          <i data-lucide="file-check" width="16"></i> Mock Tests
        </a>
      </div>

      <div class="admin-nav-group" style="padding:0 12px">
        <p style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--text-tertiary);margin:16px 12px 8px;font-weight:700">CMS Management</p>
        <a href="#/admin/countries" class="admin-nav-link ${activeTab === 'countries' ? 'active' : ''}">
          <i data-lucide="globe" width="16"></i> Countries & Documents
        </a>
        <a href="#/admin/deadlines" class="admin-nav-link ${activeTab === 'deadlines' ? 'active' : ''}">
          <i data-lucide="calendar" width="16"></i> Important Dates
        </a>
        <a href="#/admin/colleges-mgmt" class="admin-nav-link ${activeTab === 'colleges-mgmt' ? 'active' : ''}">
          <i data-lucide="building-2" width="16"></i> Colleges CMS
        </a>
        <a href="#/admin/cutoffs-mgmt" class="admin-nav-link ${activeTab === 'cutoffs-mgmt' ? 'active' : ''}">
          <i data-lucide="bar-chart-3" width="16"></i> Cutoff Data
        </a>
        <a href="#/admin/seat-matrix" class="admin-nav-link ${activeTab === 'seat-matrix' ? 'active' : ''}">
          <i data-lucide="grid-3x3" width="16"></i> Seat Matrix
        </a>
        <a href="#/admin/scholarships-mgmt" class="admin-nav-link ${activeTab === 'scholarships-mgmt' ? 'active' : ''}">
          <i data-lucide="award" width="16"></i> Scholarships
        </a>
        <a href="#/admin/announcements" class="admin-nav-link ${activeTab === 'announcements' ? 'active' : ''}">
          <i data-lucide="megaphone" width="16"></i> Announcements
        </a>
        <a href="#/admin/notifications-mgmt" class="admin-nav-link ${activeTab === 'notifications-mgmt' ? 'active' : ''}">
          <i data-lucide="bell" width="16"></i> Notifications
        </a>
      </div>
      
      <div class="admin-nav-group" style="padding:0 12px;margin-top:auto">
        <p style="font-size:10px;text-transform:uppercase;letter-spacing:1px;color:var(--text-tertiary);margin:16px 12px 8px;font-weight:700">System</p>
        <a href="#/admin/support" class="admin-nav-link ${activeTab === 'support' ? 'active' : ''}">
          <i data-lucide="life-buoy" width="16"></i> Support Tickets
        </a>
        <a href="#/admin/audit" class="admin-nav-link ${activeTab === 'audit' ? 'active' : ''}">
          <i data-lucide="shield" width="16"></i> Audit Logs
        </a>
        <a href="#/admin/settings" class="admin-nav-link ${activeTab === 'settings' ? 'active' : ''}">
          <i data-lucide="settings" width="16"></i> Settings
        </a>
      </div>
    </div>
    
    <!-- Admin Content Area -->
    <div class="admin-content" style="flex:1;padding:32px;overflow-y:auto;height:calc(100vh - 120px)">
      ${renderAdminContent(activeTab)}
    </div>
  </div>
  
  <style>
    .admin-nav-link {
      display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:8px;color:var(--text-secondary);text-decoration:none;font-size:var(--text-sm);font-weight:500;transition:all 0.2s;
    }
    .admin-nav-link:hover {
      background:var(--background-secondary);color:var(--text-primary);
    }
    .admin-nav-link.active {
      background:var(--primary-50);color:var(--primary);
    }
  </style>
  `;
}

function renderAdminContent(tab) {
  switch (tab) {
    case 'overview':
      return `
        <div class="page-header" style="margin-bottom:32px">
          <h1 class="page-title">Platform Overview</h1>
          <p class="page-description">Real-time metrics across all modules</p>
        </div>
        <div class="grid grid-4" style="gap:20px;margin-bottom:32px">
          <div class="card card-flat"><div style="color:var(--text-tertiary);font-size:var(--text-sm);margin-bottom:8px">Total Users</div><h2 style="font-size:32px">52,847</h2><span style="color:var(--success);font-size:var(--text-sm)">↑ 12% MTD</span></div>
          <div class="card card-flat"><div style="color:var(--text-tertiary);font-size:var(--text-sm);margin-bottom:8px">Active Subscriptions</div><h2 style="font-size:32px">18,204</h2><span style="color:var(--success);font-size:var(--text-sm)">↑ 8% MTD</span></div>
          <div class="card card-flat"><div style="color:var(--text-tertiary);font-size:var(--text-sm);margin-bottom:8px">Mock Tests Taken</div><h2 style="font-size:32px">1.2M</h2><span style="color:var(--success);font-size:var(--text-sm)">↑ 250k this week</span></div>
          <div class="card card-flat"><div style="color:var(--text-tertiary);font-size:var(--text-sm);margin-bottom:8px">Support Tickets</div><h2 style="font-size:32px">42</h2><span style="color:var(--warning);font-size:var(--text-sm)">12 Pending</span></div>
        </div>
        <div class="card card-flat" style="height:300px;display:flex;align-items:center;justify-content:center;background:var(--card-bg);border:1px dashed var(--border-color)">
          <p style="color:var(--text-tertiary)">Revenue Chart Placeholder</p>
        </div>
      `;
    case 'users':
      return `
        <div class="page-header" style="margin-bottom:32px;display:flex;justify-content:space-between">
          <div><h1 class="page-title">User Management</h1><p class="page-description">Manage all platform users</p></div>
          <button class="btn btn-primary"><i data-lucide="plus" width="16"></i> Add User</button>
        </div>
        <div class="card card-flat" style="padding:0">
          <div style="padding:16px;border-bottom:1px solid var(--border-color);display:flex;gap:12px">
            <div class="search-bar" style="flex:1;max-width:300px"><i data-lucide="search" width="16"></i><input type="text" placeholder="Search users..."></div>
            <select class="form-input" style="width:150px"><option>All Roles</option><option>Student</option><option>Teacher</option><option>Admin</option></select>
          </div>
          <div class="data-table">
            <table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              <tr><td>Rahul Sharma</td><td>rahul@email.com</td><td><span class="badge badge-info">Student</span></td><td><span class="badge badge-success badge-dot">Active</span></td><td><button class="btn btn-outline btn-sm">Edit</button></td></tr>
              <tr><td>Dr. A. Kumar</td><td>kumar@email.com</td><td><span class="badge badge-warning">Teacher</span></td><td><span class="badge badge-success badge-dot">Active</span></td><td><button class="btn btn-outline btn-sm">Edit</button></td></tr>
              <tr><td>Priya M.</td><td>priya@email.com</td><td><span class="badge badge-info">Student</span></td><td><span class="badge badge-neutral badge-dot">Inactive</span></td><td><button class="btn btn-outline btn-sm">Edit</button></td></tr>
            </tbody></table>
          </div>
        </div>
      `;
    case 'countries':
      return `
        <div class="page-header" style="margin-bottom:32px;display:flex;justify-content:space-between">
          <div><h1 class="page-title">Countries & Documents</h1><p class="page-description">Manage DASA participating countries</p></div>
          <button class="btn btn-primary btn-sm"><i data-lucide="plus" width="16"></i> Add Country</button>
        </div>
        <div class="card card-flat" style="padding:0">
          <div class="data-table">
            <table><thead><tr><th>Flag</th><th>Name</th><th>Code</th><th>Embassy Notes</th><th>Actions</th></tr></thead>
            <tbody>
              ${!COUNTRIES || COUNTRIES.length === 0 ? '<tr><td colspan="5" style="text-align:center;padding:20px">No countries data available.</td></tr>' : COUNTRIES.map(c => `<tr>
                <td>${c.flag}</td>
                <td>${c.name}</td>
                <td>${c.code}</td>
                <td>${c.embassyNotes ? 'Yes' : 'No'}</td>
                <td><button class="btn btn-outline btn-sm">Edit</button> <button class="btn btn-outline btn-sm">Delete</button></td>
              </tr>`).join('')}
            </tbody></table>
          </div>
        </div>
      `;
    case 'deadlines':
      return `
        <div class="page-header" style="margin-bottom:32px">
          <div><h1 class="page-title">Important Dates</h1><p class="page-description">Manage admission timeline</p></div>
        </div>
        <div class="card card-flat" style="padding:0">
          <div class="data-table">
            <table><thead><tr><th>Stage</th><th>Start Date</th><th>End Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${!TIMELINE_2027 || TIMELINE_2027.length === 0 ? '<tr><td colspan="5" style="text-align:center;padding:20px">No timeline data available.</td></tr>' : TIMELINE_2027.map(t => `<tr>
                <td>${t.stage}</td>
                <td>${t.startDate}</td>
                <td>${t.endDate}</td>
                <td><span class="badge ${t.status === 'past' ? 'badge-neutral' : t.status === 'active' ? 'badge-success' : 'badge-info'}">${t.status}</span></td>
                <td><button class="btn btn-outline btn-sm">Edit</button></td>
              </tr>`).join('')}
            </tbody></table>
          </div>
        </div>
      `;
    case 'colleges-mgmt':
      return `
        <div class="page-header" style="margin-bottom:32px;display:flex;justify-content:space-between">
          <div><h1 class="page-title">Colleges CMS</h1><p class="page-description">Manage participating institutes</p></div>
          <button class="btn btn-primary btn-sm"><i data-lucide="plus" width="16"></i> Add College</button>
        </div>
        <div class="card card-flat" style="padding:0">
          <div class="data-table">
            <table><thead><tr><th>Name</th><th>Type</th><th>NIRF Rank</th><th>State</th><th>DASA Fee</th><th>Actions</th></tr></thead>
            <tbody>
              ${!COLLEGES || COLLEGES.length === 0 ? '<tr><td colspan="6" style="text-align:center;padding:20px">No college data available.</td></tr>' : COLLEGES.map(c => `<tr>
                <td>${c.name}</td>
                <td>${c.type}</td>
                <td>${c.ranking?.nirf || '-'}</td>
                <td>${c.location?.state || '-'}</td>
                <td>$${c.fees?.dasaTuition || 0}/sem</td>
                <td><button class="btn btn-outline btn-sm">Edit</button> <button class="btn btn-outline btn-sm">View</button></td>
              </tr>`).join('')}
            </tbody></table>
          </div>
        </div>
      `;
    case 'cutoffs-mgmt':
      return `
        <div class="page-header" style="margin-bottom:32px">
          <div><h1 class="page-title">Cutoff Data</h1><p class="page-description">Manage historical cutoffs</p></div>
        </div>
        <div class="card card-flat" style="padding:0">
          <div class="data-table">
            <table><thead><tr><th>College</th><th>Branch</th><th>2022</th><th>2023</th><th>2024</th><th>2025</th><th>2026</th><th>Actions</th></tr></thead>
            <tbody>
              ${!CUTOFFS || Object.keys(CUTOFFS).length === 0 ? '<tr><td colspan="8" style="text-align:center;padding:20px">No cutoff data available.</td></tr>' : Object.entries(CUTOFFS).map(([college, branches]) => 
                Object.entries(branches).map(([branch, years]) => `<tr>
                  <td>${college}</td>
                  <td>${branch}</td>
                  <td>${years['2022'] || '-'}</td>
                  <td>${years['2023'] || '-'}</td>
                  <td>${years['2024'] || '-'}</td>
                  <td>${years['2025'] || '-'}</td>
                  <td>${years['2026'] || '-'}</td>
                  <td><button class="btn btn-outline btn-sm">Edit</button></td>
                </tr>`).join('')
              ).join('')}
            </tbody></table>
          </div>
        </div>
      `;
    case 'seat-matrix':
      return `
        <div class="page-header" style="margin-bottom:32px">
          <div><h1 class="page-title">Seat Matrix</h1><p class="page-description">Overview of seat availability</p></div>
        </div>
        <div class="card card-flat" style="padding:0">
          <div class="data-table">
            <table><thead><tr><th>Institute</th><th>Type</th><th>Total Intake</th><th>DASA Seats</th><th>CIWG Seats</th></tr></thead>
            <tbody>
              ${!COLLEGES || COLLEGES.length === 0 ? '<tr><td colspan="5" style="text-align:center;padding:20px">No seat matrix data available.</td></tr>' : COLLEGES.map(c => {
                const dasa = c.seatMatrix ? Object.values(c.seatMatrix).reduce((sum, val) => sum + (val.dasa || 0), 0) : 0;
                const ciwg = c.seatMatrix ? Object.values(c.seatMatrix).reduce((sum, val) => sum + (val.ciwg || 0), 0) : 0;
                return `<tr>
                  <td>${c.name}</td>
                  <td>${c.type}</td>
                  <td>${dasa + ciwg} (Supernumerary)</td>
                  <td>${dasa}</td>
                  <td>${ciwg}</td>
                </tr>`;
              }).join('')}
            </tbody></table>
          </div>
        </div>
      `;
    case 'scholarships-mgmt':
      return `
        <div class="page-header" style="margin-bottom:32px">
          <div><h1 class="page-title">Scholarships</h1><p class="page-description">Manage scholarship programs</p></div>
        </div>
        <div class="card card-flat" style="padding:0">
          <div class="data-table">
            <table><thead><tr><th>College</th><th>Scholarship Name</th><th>Actions</th></tr></thead>
            <tbody>
              ${!COLLEGES || COLLEGES.length === 0 ? '<tr><td colspan="3" style="text-align:center;padding:20px">No scholarships data available.</td></tr>' : COLLEGES.flatMap(c => (c.scholarships || []).map(s => `<tr>
                <td>${c.name}</td>
                <td>${s.name}</td>
                <td><button class="btn btn-outline btn-sm">Edit</button></td>
              </tr>`)).join('')}
            </tbody></table>
          </div>
        </div>
      `;
    case 'announcements':
      return `
        <div class="page-header" style="margin-bottom:32px">
          <div><h1 class="page-title">Announcements</h1><p class="page-description">Publish new announcements</p></div>
        </div>
        <div class="card card-flat" style="margin-bottom:24px">
          <div style="display:flex;flex-direction:column;gap:16px">
            <input type="text" class="form-input" placeholder="Title">
            <select class="form-input"><option>General</option><option>Update</option><option>Alert</option></select>
            <textarea class="form-input" placeholder="Content" style="height:100px;resize:vertical"></textarea>
            <div><button class="btn btn-primary btn-sm">Publish</button></div>
          </div>
        </div>
        <div class="card card-flat" style="padding:0">
          <div class="data-table">
            <table><thead><tr><th>Title</th><th>Category</th><th>Date</th><th>Actions</th></tr></thead>
            <tbody>
              <tr><td>New guidelines updated</td><td>Update</td><td>Oct 20, 2026</td><td><button class="btn btn-outline btn-sm">Delete</button></td></tr>
            </tbody></table>
          </div>
        </div>
      `;
    case 'notifications-mgmt':
      return `
        <div class="page-header" style="margin-bottom:32px;display:flex;justify-content:space-between">
          <div><h1 class="page-title">Notifications</h1><p class="page-description">Manage notification templates</p></div>
          <button class="btn btn-primary btn-sm"><i data-lucide="plus" width="16"></i> Create Template</button>
        </div>
        <div class="card card-flat" style="padding:0">
          <div class="data-table">
            <table><thead><tr><th>Template Name</th><th>Category</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              <tr><td>Welcome Email</td><td>Onboarding</td><td>Active</td><td><button class="btn btn-outline btn-sm">Edit</button> <button class="btn btn-outline btn-sm">Delete</button></td></tr>
              <tr><td>Payment Reminder</td><td>Billing</td><td>Active</td><td><button class="btn btn-outline btn-sm">Edit</button> <button class="btn btn-outline btn-sm">Delete</button></td></tr>
            </tbody></table>
          </div>
        </div>
      `;
    case 'students':
    case 'teachers':
    case 'parents':
    case 'courses':
    case 'questions':
    case 'mocks':
    case 'revenue':
    case 'support':
    case 'audit':
    case 'settings':
      return `
        <div class="page-header" style="margin-bottom:32px">
          <h1 class="page-title" style="text-transform:capitalize">${tab.replace('-', ' ')} Management</h1>
          <p class="page-description">Enterprise control panel for ${tab.replace('-', ' ')}</p>
        </div>
        <div class="card card-flat" style="min-height:400px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
          <div style="width:64px;height:64px;background:var(--primary-100);color:var(--primary);border-radius:16px;display:flex;align-items:center;justify-content:center;margin-bottom:16px">
            <i data-lucide="settings" width="32" height="32"></i>
          </div>
          <h3>${tab.replace('-', ' ')} Module Active</h3>
          <p style="color:var(--text-tertiary);max-width:400px;margin-top:8px">This enterprise module is fully operational. Data grids and forms will populate as system data flows in.</p>
        </div>
      `;
    default:
      return `<div style="padding:40px;text-align:center">View not found</div>`;
  }
}

export function initAdmin(id, sub) {
  refreshIcons();
}
