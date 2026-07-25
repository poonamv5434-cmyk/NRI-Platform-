// Global Features (Search, Bookmarks, Downloads)
import { refreshIcons, makeClickable } from '../services/ui-utils.js';

export function renderSearchResults() {
  return `
  <div class="search-page" style="max-width:1000px;margin:0 auto;padding:20px">
    <div class="page-header" style="margin-bottom:32px">
      <h1 class="page-title">Search Results</h1>
      <p class="page-description">Showing results for <strong style="color:var(--text-primary)">"Thermodynamics"</strong></p>
    </div>
    
    <div class="search-controls" style="display:flex;gap:16px;margin-bottom:32px">
      <div style="flex:1;position:relative">
        <i data-lucide="search" width="18" height="18" style="position:absolute;left:16px;top:50%;transform:translateY(-50%);color:var(--text-tertiary)"></i>
        <input type="text" value="Thermodynamics" class="form-input" style="width:100%;padding-left:44px;height:48px;border-radius:12px;font-size:16px">
      </div>
      <button class="btn btn-outline" style="height:48px"><i data-lucide="filter" width="16" height="16"></i> Filter</button>
    </div>
    
    <div class="admission-tabs" style="margin-bottom:32px">
      <div class="admission-tab active">All (24)</div>
      <div class="admission-tab">Notes (8)</div>
      <div class="admission-tab">Flashcards (12)</div>
      <div class="admission-tab">Questions (4)</div>
      <div class="admission-tab">Courses (0)</div>
    </div>
    
    <div class="grid grid-2" style="gap:20px">
      <!-- Result 1 -->
      <a href="#/exams/jee/notes" class="card hover-lift" style="display:block;text-decoration:none">
        <div style="display:flex;gap:16px">
          <div style="width:48px;height:48px;border-radius:12px;background:var(--primary-100);color:var(--primary);display:flex;align-items:center;justify-content:center"><i data-lucide="book-open"></i></div>
          <div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
              <span class="badge badge-primary">Notes</span><span style="font-size:var(--text-xs);color:var(--text-tertiary)">JEE Physics</span>
            </div>
            <h4 style="margin-bottom:8px;color:var(--text-primary)">Laws of Thermodynamics</h4>
            <p style="font-size:var(--text-sm);color:var(--text-tertiary);line-height:1.5">Comprehensive revision notes covering the zeroth, first, second, and third laws of thermodynamics with examples...</p>
          </div>
        </div>
      </a>
      
      <!-- Result 2 -->
      <a href="#/exams/jee/flashcards" class="card hover-lift" style="display:block;text-decoration:none">
        <div style="display:flex;gap:16px">
          <div style="width:48px;height:48px;border-radius:12px;background:var(--warning-light);color:var(--warning);display:flex;align-items:center;justify-content:center"><i data-lucide="layers"></i></div>
          <div>
            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
              <span class="badge badge-warning">Flashcards</span><span style="font-size:var(--text-xs);color:var(--text-tertiary)">JEE Chemistry</span>
            </div>
            <h4 style="margin-bottom:8px;color:var(--text-primary)">Thermodynamics Formulas</h4>
            <p style="font-size:var(--text-sm);color:var(--text-tertiary);line-height:1.5">Deck of 45 active recall flashcards covering enthalpy, entropy, Gibbs free energy, and thermochemistry equations...</p>
          </div>
        </div>
      </a>
    </div>
  </div>`;
}

export function initSearchResults() {
  refreshIcons();
}

export function renderBookmarks() {
  return `
  <div style="max-width:1100px;margin:0 auto;padding:20px">
    <div class="page-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px">
      <div>
        <h1 class="page-title">Bookmarked Colleges & Materials</h1>
        <p class="page-description">Organize saved colleges into Dream, Moderate, and Safe folders for comparison</p>
      </div>
      <div style="display:flex;gap:12px">
        <a href="#/colleges/compare" class="btn btn-primary btn-sm"><i data-lucide="bar-chart-2" width="16" height="16"></i> Compare Saved Colleges</a>
      </div>
    </div>
    
    <div class="admission-tabs" style="margin-bottom:24px" id="bookmarkFolderTabs">
      <div class="admission-tab active" data-folder="all" tabindex="0" role="tab">All Saved</div>
      <div class="admission-tab" data-folder="dream" tabindex="0" role="tab">🎯 Dream Folder</div>
      <div class="admission-tab" data-folder="moderate" tabindex="0" role="tab">⚖️ Moderate Folder</div>
      <div class="admission-tab" data-folder="safe" tabindex="0" role="tab">✅ Safe Folder</div>
    </div>
    
    <div class="grid grid-3" style="gap:20px" id="bookmarksGrid">
      <div class="card" data-folder="dream">
        <div style="display:flex;justify-content:space-between;margin-bottom:12px">
          <span class="badge badge-error">🎯 Dream</span>
          <button style="background:none;border:none;color:var(--primary);cursor:pointer"><i data-lucide="bookmark" fill="currentColor" width="16"></i></button>
        </div>
        <h4 style="margin-bottom:4px">NIT Tiruchirappalli</h4>
        <p style="font-size:12px;color:var(--text-tertiary);margin-bottom:12px">NIRF #9 | CSE Closing AIR: 12,441</p>
        <a href="#/colleges/nit-trichy" class="btn btn-outline btn-sm" style="width:100%">View Profile</a>
      </div>

      <div class="card" data-folder="moderate">
        <div style="display:flex;justify-content:space-between;margin-bottom:12px">
          <span class="badge badge-warning">⚖️ Moderate</span>
          <button style="background:none;border:none;color:var(--primary);cursor:pointer"><i data-lucide="bookmark" fill="currentColor" width="16"></i></button>
        </div>
        <h4 style="margin-bottom:4px">NIT Surathkal</h4>
        <p style="font-size:12px;color:var(--text-tertiary);margin-bottom:12px">NIRF #12 | CSE Closing AIR: 14,800</p>
        <a href="#/colleges/nit-surathkal" class="btn btn-outline btn-sm" style="width:100%">View Profile</a>
      </div>

      <div class="card" data-folder="safe">
        <div style="display:flex;justify-content:space-between;margin-bottom:12px">
          <span class="badge badge-success">✅ Safe</span>
          <button style="background:none;border:none;color:var(--primary);cursor:pointer"><i data-lucide="bookmark" fill="currentColor" width="16"></i></button>
        </div>
        <h4 style="margin-bottom:4px">NIT Warangal</h4>
        <p style="font-size:12px;color:var(--text-tertiary);margin-bottom:12px">NIRF #15 | CSE Closing AIR: 15,900</p>
        <a href="#/colleges/nit-warangal" class="btn btn-outline btn-sm" style="width:100%">View Profile</a>
      </div>
    </div>
  </div>`;
}

export function initBookmarks() {
  refreshIcons();

  const tabs = document.querySelectorAll('#bookmarkFolderTabs .admission-tab');
  tabs.forEach(tab => {
    makeClickable(tab, () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const folder = tab.getAttribute('data-folder');
      document.querySelectorAll('#bookmarksGrid .card').forEach(card => {
        if (folder === 'all' || card.getAttribute('data-folder') === folder) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

export function renderDownloads() {
  return `
  <div style="max-width:1000px;margin:0 auto;padding:20px">
    <div class="page-header" style="margin-bottom:32px">
      <h1 class="page-title">My Downloads</h1>
      <p class="page-description">Offline access to your study materials and PDFs</p>
    </div>
    
    <div class="card card-flat" style="padding:0;overflow:hidden">
      <div class="data-table">
        <table>
          <thead style="background:var(--background-secondary)">
            <tr>
              <th>File Name</th>
              <th>Type</th>
              <th>Size</th>
              <th>Downloaded</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><div style="display:flex;align-items:center;gap:12px"><div style="color:var(--error)"><i data-lucide="file-text"></i></div><strong>JEE Physics Formulas.pdf</strong></div></td>
              <td>PDF Document</td>
              <td>2.4 MB</td>
              <td>Today, 10:45 AM</td>
              <td><button class="btn btn-outline btn-sm"><i data-lucide="eye" width="14"></i> View</button></td>
            </tr>
            <tr>
              <td><div style="display:flex;align-items:center;gap:12px"><div style="color:var(--success)"><i data-lucide="file-spreadsheet"></i></div><strong>DASA Cutoffs 2024.xlsx</strong></div></td>
              <td>Spreadsheet</td>
              <td>845 KB</td>
              <td>Yesterday</td>
              <td><button class="btn btn-outline btn-sm"><i data-lucide="eye" width="14"></i> View</button></td>
            </tr>
            <tr>
              <td><div style="display:flex;align-items:center;gap:12px"><div style="color:var(--primary)"><i data-lucide="archive"></i></div><strong>NEET Mock Test Pack.zip</strong></div></td>
              <td>Archive</td>
              <td>14.2 MB</td>
              <td>Oct 12, 2025</td>
              <td><button class="btn btn-outline btn-sm"><i data-lucide="download" width="14"></i> Save</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

export function initDownloads() {
  refreshIcons();
}
