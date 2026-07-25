// ============================================
// LMSDoors Main Application Entry
// ============================================

import { registerRoute, initRouter, navigate, handleRoute, setupScrollReveal } from './router.js';
import { renderHome, initHome } from './pages/home.js';
import { renderDashboard, initDashboard } from './pages/dashboard.js';
import { renderExamsHub, initExamsHub } from './pages/exams-hub.js';
import { renderExamDetail, initExamDetail } from './pages/exam-detail.js';
import { renderResourcesHub } from './pages/resources-hub.js';
import { renderNotesReader, initNotesReader } from './pages/notes-reader.js';
import { renderFlashcards, initFlashcards } from './pages/flashcards.js';
import { renderQuestionBank, initQuestionBank } from './pages/question-bank.js';
import { renderMockTests, initMockTests } from './pages/mock-tests.js';
import { renderAdmissionsHub } from './pages/admissions-hub.js';
import { renderDASA, initDASA } from './pages/dasa.js';
import { renderCIWG, initCIWG } from './pages/ciwg.js';
import { renderColleges, initColleges } from './pages/colleges.js';
import { renderCollegeDetail, initCollegeDetail } from './pages/college-detail.js';
import { renderPredictors, initPredictors } from './pages/predictors.js';
import { renderCourses, initCourses } from './pages/courses.js';
import { renderAITutor, initAITutor } from './pages/ai-tutor.js';
import { renderCommunity, initCommunity } from './pages/community.js';
import { renderScholarships } from './pages/scholarships.js';
import { renderBlog } from './pages/blog.js';
import { renderCounselling } from './pages/counselling.js';
import { renderMembership, initMembership } from './pages/membership.js';
import { renderStudentPortal, initStudentPortal } from './pages/student-portal.js';
import { renderProfile, initProfile } from './pages/profile.js';
import { renderSettings, initSettings } from './pages/settings.js';
import { renderAdmin, initAdmin } from './pages/admin.js';
import { renderGamificationHub, initGamificationHub } from './pages/gamification-hub.js';
import { renderAchievements, initAchievements } from './pages/achievements.js';
import { renderLeaderboard, initLeaderboard } from './pages/leaderboard.js';
import { renderMiniGames, initMiniGames } from './pages/mini-games.js';
import { renderMissions, initMissions } from './pages/missions.js';
import { renderMissionDetail, initMissionDetail } from './pages/mission-detail.js';
import { renderPlanner, initPlanner } from './pages/planner.js';
import { renderAnalytics, initAnalytics } from './pages/analytics.js';
import { renderStudyWrapped, initStudyWrapped } from './pages/study-wrapped.js';
import { renderMistakes } from './pages/mistakes.js';
import { renderParent, initParent } from './pages/parent.js';
import { renderTeacher, initTeacher } from './pages/teacher.js';
import { renderLiveClasses, initLiveClasses } from './pages/live-classes.js';
import { renderLessonPlayer, initLessonPlayer } from './pages/lesson-player.js';
import { renderOnboarding, initOnboarding as initOnboardingPage } from './pages/onboarding.js';
import { renderRevisionCenter, initRevisionCenter } from './pages/revision-center.js';
import { renderReports, initReports } from './pages/reports.js';
import { renderNotifications, initNotifications } from './pages/notifications.js';
import { renderCareerGuidance, initCareerGuidance } from './pages/career-guidance.js';
import { renderHelpCenter, initHelpCenter } from './pages/help-center.js';
import { renderReferrals, initReferrals } from './pages/referrals.js';
import { renderChangelog, initChangelog } from './pages/changelog.js';
import { renderStatus, initStatus } from './pages/status.js';
import { renderErrorPage } from './pages/error-page.js';
import { renderInternational, initInternational } from './pages/international.js';
import { renderAIAdmissions, initAIAdmissions } from './pages/ai-admissions.js';
import { getState, saveState } from './gamification.js';

import { render404, render500, renderMaintenance, renderOffline, renderPrivacy, renderTerms } from './pages/global-pages.js';
import { renderSearchResults, initSearchResults, renderBookmarks, initBookmarks, renderDownloads, initDownloads } from './pages/global-features.js';
import { renderAIHub, initAIHub } from './pages/ai-hub.js';
import { renderAdmissionAssistant, initAdmissionAssistant } from './pages/admission-assistant.js';
import { renderDocumentVault, initDocumentVault } from './pages/document-vault.js';
import { renderCollegeCompare, initCollegeCompare } from './pages/college-compare.js';

// Expose on window so router and inline modules can access them
window.getState = getState;
window.saveState = saveState;

// ============================================
// Register Routes
// ============================================
registerRoute('#/', { render: renderHome, init: initHome });
registerRoute('#/dashboard', { render: renderDashboard, init: initDashboard });
registerRoute('#/exams', { render: renderExamsHub, init: initExamsHub });
registerRoute('#/exams/:id', { render: renderExamDetail, init: initExamDetail });
registerRoute('#/exams/:id/:sub', { render: renderExamDetail, init: initExamDetail });
registerRoute('#/resources', { render: renderResourcesHub });
registerRoute('#/notes', { render: renderNotesReader, init: initNotesReader });
registerRoute('#/flashcards', { render: renderFlashcards, init: initFlashcards });
registerRoute('#/question-bank', { render: renderQuestionBank, init: initQuestionBank });
registerRoute('#/mock-tests', { render: renderMockTests, init: initMockTests });
registerRoute('#/mind-maps', { render: renderResourcesHub });
registerRoute('#/formula-sheets', { render: renderResourcesHub });
registerRoute('#/admissions', { render: renderAdmissionsHub });
registerRoute('#/dasa', { render: renderDASA, init: initDASA });
registerRoute('#/dasa/:id', { render: renderDASA, init: initDASA });
registerRoute('#/ciwg', { render: renderCIWG, init: initCIWG });
registerRoute('#/ciwg/:id', { render: renderCIWG, init: initCIWG });
registerRoute('#/colleges', { render: renderColleges, init: initColleges });
registerRoute('#/colleges/:id', { render: renderCollegeDetail, init: initCollegeDetail });
registerRoute('#/colleges/:id/:sub', { render: renderCollegeDetail, init: initCollegeDetail });
registerRoute('#/predictors', { render: renderPredictors, init: initPredictors });
registerRoute('#/predictors/:id', { render: renderPredictors, init: initPredictors });
registerRoute('#/courses', { render: renderCourses, init: initCourses });
registerRoute('#/ai-tutor', { render: renderAITutor, init: initAITutor });
registerRoute('#/community', { render: renderCommunity, init: initCommunity });
registerRoute('#/scholarships', { render: renderScholarships });
registerRoute('#/blog', { render: renderBlog });
registerRoute('#/counselling', { render: renderCounselling });
registerRoute('#/membership', { render: renderMembership, init: initMembership });
registerRoute('#/student-portal', { render: renderStudentPortal, init: initStudentPortal });
registerRoute('#/student-portal/:id', { render: renderStudentPortal, init: initStudentPortal });
registerRoute('#/profile', { render: renderProfile, init: initProfile });
registerRoute('#/settings', { render: renderSettings, init: initSettings });
registerRoute('#/admin', { render: renderAdmin, init: initAdmin });
registerRoute('#/admin/:id', { render: renderAdmin, init: initAdmin });
registerRoute('#/progress', { render: renderGamificationHub, init: initGamificationHub });
registerRoute('#/achievements', { render: renderAchievements, init: initAchievements });
registerRoute('#/leaderboard', { render: renderLeaderboard, init: initLeaderboard });
registerRoute('#/games', { render: renderMiniGames, init: initMiniGames });
registerRoute('#/missions', { render: renderMissions, init: initMissions });
registerRoute('#/mission/:id', { render: renderMissionDetail, init: initMissionDetail });
registerRoute('#/planner', { render: renderPlanner, init: initPlanner });
registerRoute('#/analytics', { render: renderAnalytics, init: initAnalytics });
registerRoute('#/wrapped', { render: renderStudyWrapped, init: initStudyWrapped });
registerRoute('#/mistakes', { render: renderMistakes });
registerRoute('#/parent', { render: renderParent, init: initParent });
registerRoute('#/parent/:id', { render: renderParent, init: initParent });
registerRoute('#/teacher', { render: renderTeacher, init: initTeacher });
registerRoute('#/teacher/:id', { render: renderTeacher, init: initTeacher });
registerRoute('#/lesson/:id', { render: renderLessonPlayer, init: initLessonPlayer });
registerRoute('#/live', { render: renderLiveClasses, init: initLiveClasses });
registerRoute('#/onboarding', { render: renderOnboarding, init: initOnboardingPage });
registerRoute('#/revision', { render: renderRevisionCenter, init: initRevisionCenter });
registerRoute('#/reports', { render: renderReports, init: initReports });
registerRoute('#/notifications', { render: renderNotifications, init: initNotifications });
registerRoute('#/career', { render: renderCareerGuidance, init: initCareerGuidance });
registerRoute('#/help', { render: renderHelpCenter, init: initHelpCenter });
registerRoute('#/referrals', { render: renderReferrals, init: initReferrals });
registerRoute('#/changelog', { render: renderChangelog, init: initChangelog });
registerRoute('#/status', { render: renderStatus, init: initStatus });
registerRoute('#/404', { render: renderErrorPage });
registerRoute('#/international', { render: renderInternational, init: initInternational });
registerRoute('#/international/:id', { render: renderInternational, init: initInternational });
registerRoute('#/ai-admissions', { render: renderAIAdmissions, init: initAIAdmissions });
registerRoute('#/ai-hub', { render: renderAIHub, init: initAIHub });
registerRoute('#/ai-hub/:id', { render: renderAIHub, init: initAIHub });
registerRoute('#/500', { render: render500 });
registerRoute('#/maintenance', { render: renderMaintenance });
registerRoute('#/offline', { render: renderOffline });
registerRoute('#/privacy', { render: renderPrivacy });
registerRoute('#/terms', { render: renderTerms });
registerRoute('#/search', { render: renderSearchResults, init: initSearchResults });
registerRoute('#/bookmarks', { render: renderBookmarks, init: initBookmarks });
registerRoute('#/downloads', { render: renderDownloads, init: initDownloads });
registerRoute('#/admission-assistant', { render: renderAdmissionAssistant, init: initAdmissionAssistant });
registerRoute('#/admission-assistant/:id', { render: renderAdmissionAssistant, init: initAdmissionAssistant });
registerRoute('#/documents', { render: renderDocumentVault, init: initDocumentVault });
registerRoute('#/documents/:id', { render: renderDocumentVault, init: initDocumentVault });
registerRoute('#/colleges/compare', { render: renderCollegeCompare, init: initCollegeCompare });
// ============================================
// Sidebar Navigation Data
// ============================================
const sidebarNav = [
  { icon: 'layout-dashboard', label: 'Dashboard', route: '#/dashboard' },
  { icon: 'target', label: 'Missions', route: '#/missions' },
  { icon: 'atom', label: 'JEE', route: '#/exams/jee', children: [
    { label: 'JEE Main', route: '#/exams/jee' },
    { label: 'JEE Advanced', route: '#/exams/jee' },
  ]},
  { icon: 'heart-pulse', label: 'NEET', route: '#/exams/neet', children: [
    { label: 'NEET UG', route: '#/exams/neet' },
    { label: 'NEET PG', route: '#/exams/neet' },
  ]},
  { icon: 'compass', label: 'Admission Assistant', route: '#/admission-assistant', badge: 'NEW', badgeClass: 'badge-primary' },
  { icon: 'folder-lock', label: 'Document Vault', route: '#/documents' },
  { icon: 'file-badge', label: 'DASA Admissions', route: '#/dasa' },
  { icon: 'shield-check', label: 'CIWG Admissions', route: '#/ciwg' },
  { icon: 'building-2', label: 'Colleges & Compare', route: '#/colleges/compare' },
  { icon: 'search', label: 'College Predictor', route: '#/predictors' },
  { icon: 'globe', label: 'International Guide', route: '#/international' },
  { type: 'divider' },
  { icon: 'star', label: 'My Progress', route: '#/progress' },
  { icon: 'medal', label: 'Leaderboard', route: '#/leaderboard' },
  { icon: 'award', label: 'Badges', route: '#/achievements' },
  { icon: 'gamepad-2', label: 'Mini Games', route: '#/games' },
  { type: 'divider' },
  { icon: 'book-open', label: 'Notes', route: '#/notes' },
  { icon: 'layers', label: 'Flashcards', route: '#/flashcards' },
  { icon: 'clipboard-list', label: 'PYQs', route: '#/question-bank' },
  { icon: 'file-check', label: 'Mock Tests', route: '#/mock-tests' },
  { icon: 'bar-chart-3', label: 'Rank Predictor', route: '#/predictors' },
  { type: 'divider' },
  { icon: 'bot', label: 'AI Doubt Solver', route: '#/ai-tutor' },
  { icon: 'calendar', label: 'Study Planner', route: '#/planner' },
  { icon: 'pen-tool', label: 'Mistake Notebook', route: '#/mistakes' },
  { icon: 'refresh-cw', label: 'AI Revision Center', route: '#/revision' },
  { icon: 'file-text', label: 'AI Reports', route: '#/reports' },
  { icon: 'bar-chart-3', label: 'Analytics', route: '#/analytics' },
  { icon: 'sparkles', label: 'Study Wrapped', route: '#/wrapped' },
  { icon: 'graduation-cap', label: 'AI Career Path', route: '#/career' },
  { icon: 'cpu', label: 'AI Admissions', route: '#/ai-admissions' },
  { type: 'divider' },
  { icon: 'award', label: 'Scholarships', route: '#/scholarships' },
  { icon: 'headphones', label: 'Counselling Support', route: '#/counselling' },
  { icon: 'newspaper', label: 'Blogs & News', route: '#/blog' },
  { icon: 'bell', label: 'Notifications', route: '#/notifications' },
  { icon: 'gift', label: 'Referrals & Rewards', route: '#/referrals' },
  { icon: 'help-circle', label: 'Help Center', route: '#/help' },
  { icon: 'clock', label: 'Changelog', route: '#/changelog' },
  { icon: 'activity', label: 'System Status', route: '#/status' },
  { icon: 'compass', label: 'Onboarding Wizard', route: '#/onboarding' },
];

// ============================================
// Phase A: Smart Onboarding
// ============================================
function initOnboarding() {
  const state = window.getState ? window.getState() : (typeof getState !== 'undefined' ? getState() : null);
  if (!state || state.onboarding?.completed) return;
  
  if (document.getElementById('gm-onboarding-modal')) return;

  const overlay = document.createElement('div');
  overlay.id = 'gm-onboarding-modal';
  overlay.className = 'gm-levelup-overlay show';
  overlay.style.backdropFilter = 'blur(10px)';
  
  overlay.innerHTML = `
    <div class="gm-levelup-card" style="max-width:500px;text-align:left;padding:32px;background:white">
      <h2 style="font-size:24px;margin-bottom:8px;color:var(--text-primary)">Welcome to LMSDoors! 👋</h2>
      <p style="color:var(--text-secondary);font-size:14px;margin-bottom:24px">To personalize your AI mentor and dashboard, tell us about your goals.</p>
      
      <div style="margin-bottom:16px">
        <label style="display:block;font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px">Target Exam</label>
        <select id="onboard-exam" style="width:100%;padding:12px;border:1px solid var(--gray-200);border-radius:8px;outline:none">
          <option value="jee">JEE Main & Advanced</option>
          <option value="neet">NEET UG</option>
          <option value="sat">SAT (Digital)</option>
          <option value="ap">AP Exams</option>
        </select>
      </div>

      <div style="margin-bottom:16px">
        <label style="display:block;font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px">Target Rank / Score</label>
        <input type="text" id="onboard-target" placeholder="e.g. Under 500, or 1500+" style="width:100%;padding:12px;border:1px solid var(--gray-200);border-radius:8px;outline:none">
      </div>

      <div style="margin-bottom:16px">
        <label style="display:block;font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px">Weakest Subject</label>
        <select id="onboard-weakness" style="width:100%;padding:12px;border:1px solid var(--gray-200);border-radius:8px;outline:none">
          <option value="Physics">Physics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Math">Mathematics</option>
          <option value="Biology">Biology</option>
          <option value="English">English / Reading</option>
        </select>
      </div>

      <div style="margin-bottom:24px">
        <label style="display:block;font-size:12px;font-weight:600;color:var(--text-secondary);margin-bottom:8px">Learning Style</label>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          <label style="display:flex;align-items:center;gap:8px;padding:8px;border:1px solid var(--gray-200);border-radius:8px;cursor:pointer"><input type="radio" name="onboard-style" value="notes" checked> Notes & Text</label>
          <label style="display:flex;align-items:center;gap:8px;padding:8px;border:1px solid var(--gray-200);border-radius:8px;cursor:pointer"><input type="radio" name="onboard-style" value="mcq"> MCQs & Practice</label>
        </div>
      </div>

      <button id="onboard-save" class="btn btn-primary" style="width:100%;justify-content:center;padding:12px;font-size:16px">Build My AI Journey ✨</button>
    </div>
  `;
  
  document.body.appendChild(overlay);

  document.getElementById('onboard-save').addEventListener('click', () => {
    state.onboarding = {
      completed: true,
      exam: document.getElementById('onboard-exam').value,
      targetRank: document.getElementById('onboard-target').value || 'Top 100',
      weakSubjects: [document.getElementById('onboard-weakness').value],
      learningStyle: document.querySelector('input[name="onboard-style"]:checked').value,
      examDate: '2026-05-15',
      targetCollege: 'IIT/AIIMS',
      class: '12th'
    };
    if (typeof saveState !== 'undefined') saveState();
    
    // Animate out
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.remove();
      window.location.reload(); // Reload to rebuild the tailored dashboard
    }, 300);
  });
}

function updateExamCountdown() {
  const state = window.getState ? window.getState() : (typeof getState !== 'undefined' ? getState() : null);
  const textEl = document.getElementById('examCountdownText');
  if (!state || !state.onboarding || !textEl) return;
  
  const examDate = new Date(state.onboarding.examDate || '2026-05-15');
  const diffTime = Math.max(0, examDate - new Date());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  const examMap = { jee: 'JEE Main', neet: 'NEET', sat: 'SAT', ap: 'AP' };
  const examName = examMap[state.onboarding.exam] || 'Exam';
  
  textEl.textContent = `${examName}: ${diffDays} Days Remaining`;
}

// ============================================
// Build Sidebar
// ============================================
function buildSidebar() {
  const nav = document.getElementById('sidebarNav');
  if (!nav) return;
  
  let html = '';
  
  sidebarNav.forEach((item, idx) => {
    if (item.type === 'section') {
      html += `<div class="nav-section"><div class="nav-section-title">${item.title}</div></div>`;
      return;
    }
    if (item.type === 'divider') {
      html += `<div class="nav-divider"></div>`;
      return;
    }
    
    const hasChildren = item.children && item.children.length > 0;
    const badgeHtml = item.badge ? 
      `<span class="nav-item-badge ${item.badgeClass || ''}">${item.badge}</span>` : '';
    const expandHtml = hasChildren ? 
      `<span class="nav-expand-icon"><i data-lucide="chevron-down" width="14" height="14"></i></span>` : '';
    
    html += `
      <a href="${item.route}" 
         class="nav-item ${hasChildren ? 'nav-item-parent' : ''}" 
         data-route="${item.route}"
         data-idx="${idx}">
        <i data-lucide="${item.icon}" width="18" height="18"></i>
        <span>${item.label}</span>
        ${badgeHtml}
        ${expandHtml}
      </a>
    `;
    
    if (hasChildren) {
      html += `<div class="nav-children" data-parent="${idx}">`;
      item.children.forEach(child => {
        html += `
          <a href="${child.route}" class="nav-item" data-route="${child.route}">
            <span>${child.label}</span>
          </a>
        `;
      });
      html += `</div>`;
    }
  });
  
  nav.innerHTML = html;
  
  // Toggle children
  nav.querySelectorAll('.nav-item-parent').forEach(parent => {
    parent.addEventListener('click', (e) => {
      // If it has children, toggle them but still navigate
      parent.classList.toggle('open');
      e.preventDefault();
      const idx = parent.getAttribute('data-idx');
      const children = nav.querySelector(`.nav-children[data-parent="${idx}"]`);
      if (children) {
        if (parent.classList.contains('open')) {
          children.style.maxHeight = children.scrollHeight + 'px';
        } else {
          children.style.maxHeight = '0';
        }
      }
      // Navigate
      window.location.hash = parent.getAttribute('data-route');
      
      // Auto-close sidebar on mobile/tablet after navigation
      if (window.innerWidth <= 1024) {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.getElementById('sidebarOverlay');
        if (sidebar) sidebar.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
      }
    });
  });
  
  // Refresh Lucide icons for dynamically created sidebar items
  if (window.lucide) window.lucide.createIcons();
}

// ============================================
// App Initialization
// ============================================
function initApp() {
  // Build sidebar
  buildSidebar();
  
  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      sidebarOverlay.classList.toggle('active');
    });
  }
  
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      sidebarOverlay.classList.remove('active');
    });
  }
  
  // Sidebar collapse (desktop)
  const collapseBtn = document.getElementById('sidebarCollapseBtn');
  if (collapseBtn) {
    collapseBtn.addEventListener('click', () => {
      document.body.classList.toggle('sidebar-collapsed');
    });
  }
  
  // Command palette
  const commandPalette = document.getElementById('commandPalette');
  const commandInput = document.getElementById('commandInput');
  const searchInput = document.getElementById('searchInput');
  
  function openCommandPalette() {
    commandPalette.classList.add('active');
    setTimeout(() => commandInput.focus(), 100);
  }
  
  function closeCommandPalette() {
    commandPalette.classList.remove('active');
    commandInput.value = '';
  }
  
  // Ctrl+K / Cmd+K to open
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      openCommandPalette();
    }
    if (e.key === 'Escape') {
      closeCommandPalette();
    }
  });
  
  if (searchInput) {
    searchInput.addEventListener('focus', (e) => {
      e.preventDefault();
      openCommandPalette();
    });
  }
  
  if (commandPalette) {
    commandPalette.addEventListener('click', (e) => {
      if (e.target === commandPalette) closeCommandPalette();
    });
    
    // Handle command item clicks
    commandPalette.querySelectorAll('.command-item').forEach(item => {
      item.addEventListener('click', () => {
        closeCommandPalette();
      });
    });
  }
  
  // Command palette search
  if (commandInput) {
    commandInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const items = commandPalette.querySelectorAll('.command-item');
      items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? 'flex' : 'none';
      });
    });

    commandInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && commandInput.value.trim()) {
        closeCommandPalette();
        window.location.hash = '#/search';
      }
    });
  }

  const globalSearchBtn = document.getElementById('globalSearch');
  if (globalSearchBtn) {
    globalSearchBtn.addEventListener('click', () => {
      if (commandPalette.classList.contains('active')) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
    });
  }
  
  // === Theme Switcher Logic ===
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const sunIcon = document.getElementById('themeSunIcon');
  const moonIcon = document.getElementById('themeMoonIcon');
  
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('lmsdoors-theme', theme); } catch(e) { /* silent fallback */ }
    if (theme === 'dark') {
      if (sunIcon) sunIcon.style.display = 'none';
      if (moonIcon) moonIcon.style.display = 'block';
    } else {
      if (sunIcon) sunIcon.style.display = 'block';
      if (moonIcon) moonIcon.style.display = 'none';
    }
  }
  
  // Load saved theme
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('lmsdoors-theme') || 'light'; } catch(e) { /* silent fallback */ }
  applyTheme(savedTheme);
  
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      applyTheme(newTheme);
    });
  }

  // === Role Switcher Logic ===
  const roleSelector = document.getElementById('roleSelector');
  const avatarEl = document.getElementById('headerAvatar');
  const nameEl = document.getElementById('headerUserName');
  const planEl = document.getElementById('headerUserPlan');

  const roleProfiles = {
    student: { name: 'Karan Mehta', avatar: 'KM', plan: 'Premium Pro', route: '#/dashboard' },
    parent: { name: 'Mr. Mehta (Parent)', avatar: 'MM', plan: 'Guardian Link', route: '#/parent' },
    teacher: { name: 'Prof. Verma (Faculty)', avatar: 'PV', plan: 'Senior Instructor', route: '#/teacher' },
    admin: { name: 'System Administrator', avatar: 'SA', plan: 'Root Admin', route: '#/admin' }
  };

  if (roleSelector) {
    // Sync dropdown with current page if someone navigates directly
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/parent')) {
        roleSelector.value = 'parent';
      } else if (hash.startsWith('#/teacher')) {
        roleSelector.value = 'teacher';
      } else if (hash.startsWith('#/admin')) {
        roleSelector.value = 'admin';
      } else if (hash.startsWith('#/dashboard') || hash.startsWith('#/missions') || hash.startsWith('#/progress')) {
        roleSelector.value = 'student';
      }
      
      const activeProfile = roleProfiles[roleSelector.value];
      if (activeProfile && avatarEl && nameEl && planEl) {
        avatarEl.textContent = activeProfile.avatar;
        nameEl.textContent = activeProfile.name;
        planEl.textContent = activeProfile.plan;
      }
    });

    roleSelector.addEventListener('change', (e) => {
      const role = e.target.value;
      const profile = roleProfiles[role];
      if (profile) {
        if (avatarEl && nameEl && planEl) {
          avatarEl.textContent = profile.avatar;
          nameEl.textContent = profile.name;
          planEl.textContent = profile.plan;
        }
        window.location.hash = profile.route;
      }
    });
  }

  // === Mobile Bottom Nav Active Highlighting ===
  function updateBottomNavActive() {
    const hash = window.location.hash;
    const items = document.querySelectorAll('.mobile-bottom-nav-item');
    items.forEach(item => {
      const dataNav = item.getAttribute('data-nav');
      if (hash.includes(dataNav)) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }
  
  window.addEventListener('hashchange', updateBottomNavActive);

  // === Floating AI Button (FAB) click handler ===
  const fab = document.getElementById('floatingAiFab');
  if (fab) {
    fab.addEventListener('click', () => {
      window.location.hash = '#/ai-tutor';
    });
  }

  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // Setup scroll reveal
  setupScrollReveal();

  // Phase A: Smart Onboarding & Countdown
  initOnboarding();
  updateExamCountdown();

  // Initialize Lenis Smooth Scroll
  if (typeof Lenis !== 'undefined' && window.innerWidth > 768) {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    window.lenis = lenis;
  }

  // Global hover 3D tilt effect for cards
  if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
      const cards = document.querySelectorAll('.cw-card, .card, .v2-mission-card, .lesson-card');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        // If mouse is inside card bounds
        if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
          const rotateX = ((y / rect.height) - 0.5) * -6; // Max tilt 3 degrees
          const rotateY = ((x / rect.width) - 0.5) * 6;
          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
          card.style.transition = 'transform 0.1s ease';
        } else {
          // Reset when mouse moves out
          if (card.style.transform && card.style.transform.includes('rotateX')) {
            card.style.transform = '';
            card.style.transition = 'transform 0.4s ease';
          }
        }
      });
    });
  }

  // Handle routing and binding hashchange
  initRouter();
  updateBottomNavActive();
}

// Wait for DOM
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
