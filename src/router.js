// ============================================
// LMSDoors Router — Hash-based SPA Router
// ============================================

const routes = {};
let currentRoute = null;

export function registerRoute(path, module) {
  routes[path] = module;
}

export function navigate(path) {
  window.location.hash = path;
}

export function getCurrentRoute() {
  return currentRoute;
}

export function getRouteParam(hash) {
  // Extract params from hash like #/exams/jee -> { page: 'exams', param: 'jee' }
  const parts = hash.replace('#/', '').split('/');
  return {
    page: parts[0] || '',
    param: parts[1] || '',
    sub: parts[2] || ''
  };
}

export async function handleRoute() {
  const hash = window.location.hash || '#/';
  const { page, param, sub } = getRouteParam(hash);
  const content = document.getElementById('pageContent');
  
  // Find matching route
  let routeKey = hash;
  let routeModule = routes[routeKey];
  
  // Try exact match first, then pattern match
  if (!routeModule) {
    // Try #/page/param/sub pattern
    routeKey = `#/${page}/:id/:sub`;
    routeModule = routes[routeKey];
  }
  if (!routeModule) {
    // Try #/page/param pattern
    routeKey = `#/${page}/:id`;
    routeModule = routes[routeKey];
  }
  if (!routeModule) {
    // Try #/page pattern
    routeKey = `#/${page}`;
    routeModule = routes[routeKey];
  }
  if (!routeModule && page === '') {
    routeModule = routes['#/'];
  }

  if (routeModule) {
    const isSamePage = currentRoute && currentRoute.page === page && currentRoute.param === param;
    currentRoute = { hash, page, param, sub };
    
    // Phase A: Update lastActivity (but not for dashboard or home)
    if (page !== '' && page !== 'dashboard') {
      const state = window.getState ? window.getState() : null;
      if (state) {
        state.lastActivity = {
          path: hash,
          title: page.charAt(0).toUpperCase() + page.slice(1) + (param ? ' - ' + param : ''),
          timestamp: new Date().toISOString()
        };
        if (window.saveState) window.saveState();
      }
    }
    
    // Only perform full skeleton fade out if navigating to a DIFFERENT page
    if (!isSamePage) {
      if (window.gsap) {
        await gsap.to(content, { opacity: 0, y: 12, filter: 'blur(4px)', duration: 0.15, ease: 'power2.in' });
      } else {
        content.style.opacity = '0';
        content.style.transform = 'translateY(8px)';
        await new Promise(r => setTimeout(r, 150));
      }
      
      // Skeleton Loading Screen
      content.innerHTML = `
        <div style="padding:24px;max-width:1200px;margin:0 auto">
          <div class="v2-skeleton" style="width:200px;height:32px;margin-bottom:24px"></div>
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:24px;margin-bottom:24px">
            <div class="v2-skeleton" style="height:120px"></div>
            <div class="v2-skeleton" style="height:120px"></div>
            <div class="v2-skeleton" style="height:120px"></div>
          </div>
          <div class="v2-skeleton" style="width:100%;height:300px"></div>
        </div>
      `;
      
      if (window.gsap) {
        gsap.fromTo(content, { opacity: 0, y: 12, filter: 'blur(4px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.2, ease: 'power2.out' });
      } else {
        content.style.transition = 'none';
        content.style.opacity = '1';
        content.style.transform = 'translateY(0)';
      }
      
      await new Promise(r => setTimeout(r, 150));
    }
    
    // Render Actual Content
    try {
      if (typeof routeModule === 'function') {
        content.innerHTML = routeModule(param, sub);
      } else if (routeModule.render) {
        content.innerHTML = routeModule.render(param, sub);
      }
      
      // Fade in actual content
      if (window.gsap) {
        gsap.fromTo(content, { opacity: 0, y: 20, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.45, ease: 'power3.out', clearProps: 'all' });
      } else {
        content.style.opacity = '0';
        content.style.transform = 'translateY(8px)';
        requestAnimationFrame(() => {
          content.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          content.style.opacity = '1';
          content.style.transform = 'translateY(0)';
        });
      }
      
      // Initialize page interactivity
      if (routeModule.init) {
        routeModule.init(param, sub);
      }
    } catch (err) {
      console.error('Router Error:', err);
      content.innerHTML = `
        <div style="padding:40px;text-align:center;color:var(--error)">
          <h2>Page Crash</h2>
          <p>${err.message}</p>
          <pre style="text-align:left;background:#f5f5f5;padding:16px;border-radius:8px;margin-top:16px;color:#333;overflow-x:auto">${err.stack}</pre>
        </div>
      `;
      content.style.opacity = '1';
      content.style.transform = 'translateY(0)';
      if (window.lucide) window.lucide.createIcons();
    }
    
    // Re-render Lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
    
    // Scroll to top
    content.scrollTo(0, 0);
    window.scrollTo(0, 0);
    
    // Update active sidebar item
    updateSidebarActive(hash);
    
    // Update breadcrumbs
    updateBreadcrumbs(page, param);
    
    // Setup scroll reveal
    setupScrollReveal();
  } else {
    window.location.hash = '#/404';
  }
}

function render404() {
  return `
    <div class="empty-state" style="padding-top: 120px">
      <div class="empty-state-icon">
        <i data-lucide="compass" width="32" height="32"></i>
      </div>
      <h3>Page Not Found</h3>
      <p>The page you're looking for doesn't exist or has been moved.</p>
      <a href="#/" class="btn btn-primary">Go Home</a>
    </div>
  `;
}

function updateSidebarActive(hash) {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
    const href = item.getAttribute('data-route') || item.getAttribute('href');
    if (href === hash) {
      item.classList.add('active');
      // Open parent if collapsed
      const parent = item.closest('.nav-children');
      if (parent) {
        const trigger = parent.previousElementSibling;
        if (trigger) trigger.classList.add('open');
      }
    }
  });
}

function updateBreadcrumbs(page, param) {
  const breadcrumbs = document.getElementById('breadcrumbs');
  if (!breadcrumbs) return;
  
  const names = {
    // Breadcrumb labels - see CONFIG.breadcrumbs in config.js for the canonical source
    '': 'Home', 'dashboard': 'Dashboard', 'exams': 'Exams', 'resources': 'Study Resources',
    'notes': 'Notes', 'flashcards': 'Flashcards', 'question-bank': 'Question Bank',
    'mock-tests': 'Mock Tests', 'mind-maps': 'Mind Maps', 'formula-sheets': 'Formula Sheets',
    'admissions': 'Admissions', 'dasa': 'DASA', 'ciwg': 'CIWG',
    'colleges': 'Colleges', 'predictors': 'Predictors', 'courses': 'Courses',
    'ai-tutor': 'AI Tutor', 'community': 'Community', 'scholarships': 'Scholarships',
    'blog': 'Blog', 'counselling': 'Counselling', 'payments': 'Payments',
    'membership': 'Membership', 'student-portal': 'Student Portal', 'profile': 'Profile',
    'settings': 'Settings', 'admin': 'Admin',
    'jee': 'JEE', 'neet': 'NEET', 'sat': 'SAT', 'ap': 'AP', 'bitsat': 'BITSAT',
    'comedk': 'COMEDK', 'viteee': 'VITEEE', 'kcet': 'KCET', 'mhtcet': 'MHT CET',
    'wbjee': 'WBJEE', 'keam': 'KEAM', 'eamcet': 'EAMCET'
  };
  
  let html = '<a href="#/">Home</a>';
  if (page) {
    html += `<span>/</span><a href="#/${page}">${names[page] || page}</a>`;
  }
  if (param) {
    html += `<span>/</span><a href="#/${page}/${param}">${names[param] || param}</a>`;
  }
  
  breadcrumbs.innerHTML = html;
}

export function setupScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    observer.observe(el);
  });
}

export function initRouter() {
  window.addEventListener('hashchange', handleRoute);
  handleRoute();
}
