// ============================================
// LMSDoors Shared UI Utilities
// Eliminates duplicated code across 38+ page files
// ============================================

/**
 * Safely read from localStorage with try/catch and fallback.
 * Handles restricted contexts, corrupted data, and quota errors.
 * @param {string} key - localStorage key
 * @param {*} fallback - default value if read fails
 * @returns {*} parsed value or fallback
 */
export function safeGet(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.warn(`[LMSDoors] Failed to read localStorage key "${key}":`, e.message);
    return fallback;
  }
}

/**
 * Safely write to localStorage with try/catch.
 * Handles quota exceeded and restricted context errors gracefully.
 * @param {string} key - localStorage key
 * @param {*} value - value to serialize and store
 * @returns {boolean} true if write succeeded
 */
export function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    console.warn(`[LMSDoors] Failed to write localStorage key "${key}":`, e.message);
    return false;
  }
}

/**
 * Refresh Lucide icons after dynamic HTML injection.
 * Safe to call multiple times — idempotent.
 */
export function refreshIcons() {
  try {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  } catch (e) {
    console.warn('[LMSDoors] Failed to refresh Lucide icons:', e.message);
  }
}

/**
 * Initialize tab switching pattern.
 * Replaces 30+ duplicate tab implementations across pages.
 *
 * @param {string} containerSelector - parent container selector
 * @param {Object} options
 * @param {string} options.tabSelector - selector for tab buttons (default: '[data-tab]')
 * @param {string} options.panelSelector - selector for tab panels (default: '[data-tab-panel]')
 * @param {string} options.activeClass - active class name (default: 'active')
 * @param {string} options.dataAttr - data attribute for matching (default: 'data-tab')
 * @param {Function} options.onSwitch - callback after tab switch (receives tab value)
 */
export function initTabs(containerSelector, options = {}) {
  const container = typeof containerSelector === 'string'
    ? document.querySelector(containerSelector)
    : containerSelector;
  if (!container) return;

  const {
    tabSelector = '[data-tab]',
    panelSelector = '[data-tab-panel]',
    activeClass = 'active',
    dataAttr = 'data-tab',
    onSwitch = null,
  } = options;

  const tabs = container.querySelectorAll(tabSelector);
  const panels = container.querySelectorAll(panelSelector);

  // Add ARIA roles
  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('tabindex', tab.classList.contains(activeClass) ? '0' : '-1');
    tab.setAttribute('aria-selected', tab.classList.contains(activeClass) ? 'true' : 'false');
    if (!tab.getAttribute('id')) tab.id = `tab-${i}-${Date.now()}`;
  });

  panels.forEach((panel, i) => {
    panel.setAttribute('role', 'tabpanel');
    if (tabs[i]) panel.setAttribute('aria-labelledby', tabs[i].id);
  });

  function switchTab(targetTab) {
    const value = targetTab.getAttribute(dataAttr);

    tabs.forEach(t => {
      t.classList.remove(activeClass);
      t.setAttribute('aria-selected', 'false');
      t.setAttribute('tabindex', '-1');
    });

    targetTab.classList.add(activeClass);
    targetTab.setAttribute('aria-selected', 'true');
    targetTab.setAttribute('tabindex', '0');

    panels.forEach(p => {
      const panelValue = p.getAttribute('data-tab-panel');
      p.style.display = panelValue === value ? '' : 'none';
    });

    if (onSwitch) onSwitch(value);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab));
    tab.addEventListener('keydown', (e) => {
      const tabsArr = Array.from(tabs);
      const idx = tabsArr.indexOf(tab);
      let target = null;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        target = tabsArr[(idx + 1) % tabsArr.length];
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        target = tabsArr[(idx - 1 + tabsArr.length) % tabsArr.length];
      } else if (e.key === 'Home') {
        e.preventDefault();
        target = tabsArr[0];
      } else if (e.key === 'End') {
        e.preventDefault();
        target = tabsArr[tabsArr.length - 1];
      }

      if (target) {
        target.focus();
        switchTab(target);
      }
    });
  });
}

/**
 * Initialize accordion pattern.
 * Replaces 15+ duplicate accordion implementations.
 *
 * @param {string} containerSelector - parent container selector
 * @param {Object} options
 * @param {string} options.triggerSelector - selector for trigger elements
 * @param {string} options.contentSelector - selector for collapsible content (sibling or child)
 * @param {boolean} options.allowMultiple - allow multiple open (default: false)
 * @param {string} options.openClass - class for open state (default: 'open')
 */
export function initAccordion(containerSelector, options = {}) {
  const container = typeof containerSelector === 'string'
    ? document.querySelector(containerSelector)
    : containerSelector;
  if (!container) return;

  const {
    triggerSelector = '.accordion-trigger',
    allowMultiple = false,
    openClass = 'open',
  } = options;

  const triggers = container.querySelectorAll(triggerSelector);

  triggers.forEach(trigger => {
    // Add ARIA attributes
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('tabindex', '0');
    trigger.setAttribute('aria-expanded', trigger.closest(`.${openClass}`) ? 'true' : 'false');

    function toggle() {
      const parent = trigger.closest('.accordion-item, .faq-item, .cw-faq-item') || trigger.parentElement;
      const isOpen = parent.classList.contains(openClass);

      if (!allowMultiple) {
        container.querySelectorAll(`.${openClass}`).forEach(el => {
          el.classList.remove(openClass);
          const t = el.querySelector(triggerSelector);
          if (t) t.setAttribute('aria-expanded', 'false');
        });
      }

      if (!isOpen) {
        parent.classList.add(openClass);
        trigger.setAttribute('aria-expanded', 'true');
      } else {
        parent.classList.remove(openClass);
        trigger.setAttribute('aria-expanded', 'false');
      }
    }

    trigger.addEventListener('click', toggle);
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle();
      }
    });
  });
}

/**
 * Initialize filter chips pattern.
 * Replaces 12+ duplicate filter implementations.
 *
 * @param {string} containerSelector - parent container
 * @param {Object} options
 * @param {string} options.chipSelector - selector for filter chips
 * @param {string} options.itemSelector - selector for filterable items
 * @param {string} options.dataAttr - data attribute on items to match (default: 'data-category')
 * @param {string} options.allValue - value meaning "show all" (default: 'all')
 * @param {Function} options.onFilter - callback after filter (receives category)
 */
export function initFilterChips(containerSelector, options = {}) {
  const container = typeof containerSelector === 'string'
    ? document.querySelector(containerSelector)
    : containerSelector;
  if (!container) return;

  const {
    chipSelector = '.chip, .tab',
    itemSelector = '.card',
    dataAttr = 'data-category',
    allValue = 'all',
    onFilter = null,
  } = options;

  const chips = container.querySelectorAll(chipSelector);
  const items = container.querySelectorAll(itemSelector);

  chips.forEach(chip => {
    chip.setAttribute('role', 'button');
    chip.setAttribute('tabindex', '0');

    function activate() {
      const category = (chip.getAttribute('data-filter') || chip.textContent.trim()).toLowerCase();

      chips.forEach(c => {
        c.classList.remove('active');
        c.setAttribute('aria-pressed', 'false');
      });
      chip.classList.add('active');
      chip.setAttribute('aria-pressed', 'true');

      items.forEach(item => {
        const itemCat = (item.getAttribute(dataAttr) || '').toLowerCase();
        if (category === allValue || itemCat === category || itemCat.includes(category)) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });

      if (onFilter) onFilter(category);
    }

    chip.addEventListener('click', activate);
    chip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });
}

/**
 * Make non-button elements keyboard accessible.
 * Adds tabindex, role, and keydown Enter/Space handlers.
 *
 * @param {string|NodeList|Element[]} selector - CSS selector or element collection
 * @param {Function} handler - click handler function (receives element and event)
 */
export function makeClickable(selector, handler) {
  let elements = [];
  if (typeof selector === 'string') {
    try { elements = Array.from(document.querySelectorAll(selector)); } catch(e) {}
  } else if (selector && selector.nodeType) {
    elements = [selector];
  } else if (selector && (typeof selector.forEach === 'function' || Array.isArray(selector))) {
    elements = Array.from(selector);
  }

  elements.forEach(el => {
    if (!el.getAttribute('tabindex')) el.setAttribute('tabindex', '0');
    if (!el.getAttribute('role')) el.setAttribute('role', 'button');

    el.addEventListener('click', (e) => handler(e, el));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler(e, el);
      }
    });
  });
}

/**
 * Render a skeleton loading placeholder.
 *
 * @param {string|Element} container - target container
 * @param {string} template - template name: 'cards', 'list', 'detail', 'table'
 * @param {number} count - number of skeleton items (default: 3)
 */
export function showLoading(container, template = 'cards', count = 3) {
  const el = typeof container === 'string' ? document.querySelector(container) : container;
  if (!el) return;

  const skeletons = {
    cards: `<div class="skeleton-card"><div class="skeleton-line skeleton-line-lg"></div><div class="skeleton-line"></div><div class="skeleton-line skeleton-line-sm"></div></div>`,
    list: `<div class="skeleton-list-item"><div class="skeleton-circle"></div><div style="flex:1"><div class="skeleton-line"></div><div class="skeleton-line skeleton-line-sm"></div></div></div>`,
    detail: `<div class="skeleton-detail"><div class="skeleton-line skeleton-line-lg"></div><div class="skeleton-line"></div><div class="skeleton-line"></div><div class="skeleton-line skeleton-line-sm"></div></div>`,
    table: `<div class="skeleton-table-row"><div class="skeleton-line"></div><div class="skeleton-line"></div><div class="skeleton-line skeleton-line-sm"></div></div>`,
  };

  const html = Array(count).fill(skeletons[template] || skeletons.cards).join('');
  el.innerHTML = `<div class="skeleton-container" aria-busy="true" aria-label="Loading content">${html}</div>`;
}

/**
 * Render a friendly empty state.
 */
export function getEmptyStateHTML(options = {}) {
  let title = 'Nothing here yet';
  let message = '';
  let icon = 'inbox';
  let action = null;

  if (typeof options === 'string') {
    title = options;
  } else if (options && typeof options === 'object') {
    title = options.title || title;
    message = options.message || message;
    icon = options.icon || icon;
    action = options.action || action;
  }

  let actionHTML = '';
  if (action) {
    if (typeof action === 'string') {
      actionHTML = `<div style="margin-top:var(--space-4)">${action}</div>`;
    } else if (action.href) {
      actionHTML = `<a href="${action.href}" class="btn btn-primary" style="margin-top:var(--space-4)">${action.label}</a>`;
    } else if (action.label) {
      actionHTML = `<button class="btn btn-primary empty-state-action" style="margin-top:var(--space-4)">${action.label}</button>`;
    }
  }

  return `
    <div class="empty-state" role="status" style="padding:40px 20px;text-align:center">
      <i data-lucide="${icon}" style="width:48px;height:48px;color:var(--text-tertiary)"></i>
      <h3 style="margin-top:var(--space-4);color:var(--text-primary)">${title}</h3>
      ${message ? `<p style="color:var(--text-secondary);margin-top:var(--space-2)">${message}</p>` : ''}
      ${actionHTML}
    </div>
  `;
}

export function showEmptyState(container, options = {}) {
  // If first param is options object or title string without container, return HTML string
  if (typeof container === 'object' && !container.nodeType) {
    return getEmptyStateHTML(container);
  }

  let el = null;
  if (typeof container === 'string') {
    try { el = document.querySelector(container); } catch(e) {}
  } else if (container && container.nodeType) {
    el = container;
  }

  // If container not found, treat container param as title string and return HTML
  if (!el) {
    return getEmptyStateHTML(typeof container === 'string' ? { title: container, message: options } : options);
  }

  const html = getEmptyStateHTML(options);
  el.innerHTML = html;
  refreshIcons();

  if (options && options.action && options.action.onClick) {
    const btn = el.querySelector('.empty-state-action');
    if (btn) btn.addEventListener('click', options.action.onClick);
  }

  return html;
}

export function getErrorStateHTML(options = {}) {
  let title = 'Something went wrong';
  let message = 'Please try again later.';
  let icon = 'alert-triangle';

  if (typeof options === 'string') {
    title = options;
  } else if (options && typeof options === 'object') {
    title = options.title || title;
    message = options.message || message;
    icon = options.icon || icon;
  }

  return `
    <div class="error-state" role="alert" style="padding:40px 20px;text-align:center">
      <i data-lucide="${icon}" style="width:48px;height:48px;color:var(--error)"></i>
      <h3 style="margin-top:var(--space-4);color:var(--text-primary)">${title}</h3>
      <p style="color:var(--text-secondary);margin-top:var(--space-2)">${message}</p>
    </div>
  `;
}

export function showErrorState(container, options = {}) {
  if (typeof container === 'object' && !container.nodeType) {
    return getErrorStateHTML(container);
  }

  let el = null;
  if (typeof container === 'string') {
    try { el = document.querySelector(container); } catch(e) {}
  } else if (container && container.nodeType) {
    el = container;
  }

  if (!el) {
    return getErrorStateHTML(typeof container === 'string' ? { title: container, message: options } : options);
  }

  const html = getErrorStateHTML(options);
  el.innerHTML = html;
  refreshIcons();
  return html;
}

/**
 * Animate a number counter from start to end.
 *
 * @param {Element} element - target element
 * @param {number} from - start value
 * @param {number} to - end value
 * @param {number} duration - animation duration in ms (default: 1000)
 * @param {string} suffix - optional suffix (e.g. '%', 'h')
 */
export function animateCounter(element, from, to, duration = 1000, suffix = '') {
  if (!element) return;
  const startTime = performance.now();
  const diff = to - from;

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(from + diff * eased);
    element.textContent = current.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

/**
 * Show a toast notification.
 *
 * @param {string} message - notification text
 * @param {string} type - 'info' | 'success' | 'warning' | 'error' (default: 'info')
 * @param {number} duration - auto-dismiss time in ms (default: 3000)
 */
export function showToast(message, type = 'info', duration = 3000) {
  const container = document.getElementById('toastContainer') || document.body;
  const toast = document.createElement('div');
  toast.className = `toast toast-${type} toast-slide-in`;
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');

  const icons = { info: 'info', success: 'check-circle', warning: 'alert-triangle', error: 'x-circle' };
  toast.innerHTML = `
    <i data-lucide="${icons[type] || 'info'}" style="width:18px;height:18px;flex-shrink:0"></i>
    <span style="flex:1">${message}</span>
    <button class="toast-close" aria-label="Dismiss notification" style="background:none;border:none;cursor:pointer;padding:4px;color:inherit">
      <i data-lucide="x" style="width:14px;height:14px"></i>
    </button>
  `;

  container.appendChild(toast);
  refreshIcons();

  const closeBtn = toast.querySelector('.toast-close');
  const dismiss = () => {
    toast.classList.add('toast-slide-out');
    setTimeout(() => toast.remove(), 300);
  };

  if (closeBtn) closeBtn.addEventListener('click', dismiss);
  setTimeout(dismiss, duration);
}

/**
 * Add ARIA label to an element if missing.
 * @param {string} selector - CSS selector
 * @param {string} label - aria-label value
 */
export function addAriaLabel(selector, label) {
  const el = document.querySelector(selector);
  if (el && !el.getAttribute('aria-label')) {
    el.setAttribute('aria-label', label);
  }
}

/**
 * Add ARIA labels to multiple elements.
 * @param {Object} mapping - { selector: label } pairs
 */
export function addAriaLabels(mapping) {
  Object.entries(mapping).forEach(([selector, label]) => addAriaLabel(selector, label));
}
