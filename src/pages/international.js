// ============================================
// LMSDoors — International Admissions (#/international)
// ============================================
import { refreshIcons, makeClickable } from '../services/ui-utils.js';
let activeIntTab = 'nri-guide';

function intHeroHTML() {
  return `<div class="ciwg-hero" style="background:linear-gradient(135deg, #1E1B4B, #312E81)">
    <div class="ciwg-hero-content">
      <h1>International Student Guide</h1>
      <p>Comprehensive academic admission guidelines, visas, and loans for NRI, OCI, PIO, and foreign national candidates.</p>
    </div>
  </div>`;
}

function intTabsHTML() {
  const tabs = [
    {id:'nri-guide',icon:'globe',label:'NRI Guide'},
    {id:'oci-guide',icon:'shield',label:'OCI Guide'},
    {id:'pio-guide',icon:'file-text',label:'PIO Guide'},
    {id:'visa-info',icon:'plane',label:'Visa Information'},
    {id:'loans',icon:'credit-card',label:'Education Loans'}
  ];
  return `<div class="ciwg-tabs" id="intTabs">${tabs.map(t=>`
    <div class="ciwg-tab${activeIntTab===t.id?' active':''}" data-tab="${t.id}" tabindex="0" role="tab" aria-selected="${activeIntTab===t.id}"><i data-lucide="${t.icon}" width="15" height="15"></i> ${t.label}</div>`).join('')}</div>`;
}

function nriGuideHTML() {
  return `<div class="cw-card">
    <h3 style="font-size:18px;font-weight:700;margin-bottom:12px">Non-Resident Indian (NRI) Eligibility Guidelines</h3>
    <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin-bottom:14px">
      Under DASA/CIWG guidelines, an NRI candidate is an Indian passport holder who has studied Class 11 and 12 (or equivalent) outside of India for a minimum of two years.
    </p>
    <ul style="display:flex;flex-direction:column;gap:10px;font-size:13px;color:var(--text-secondary)">
      <li>✓ Must have passed qualifying Class 12 examination from a school abroad.</li>
      <li>✓ JEE Main rank score is mandatory for engineering allocations.</li>
      <li>✓ Parents residing abroad must supply working certificate/permit documentation.</li>
    </ul>
  </div>`;
}

function ociGuideHTML() {
  return `<div class="cw-card">
    <h3 style="font-size:18px;font-weight:700;margin-bottom:12px">Overseas Citizen of India (OCI) Guidelines</h3>
    <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin-bottom:14px">
      OCI cardholders are registered overseas citizens holding foreign passports. They are eligible for DASA admissions on par with NRI candidates.
    </p>
    <ul style="display:flex;flex-direction:column;gap:10px;font-size:13px;color:var(--text-secondary)">
      <li>✓ OCI registration card must be uploaded during Choice Filling.</li>
      <li>✓ Eligible for all participating NITs, IIITs, and GFTIs.</li>
      <li>✓ Eligible for regular DASA fee structures (not CIWG subsidized fees unless qualifying criteria are met).</li>
    </ul>
  </div>`;
}

function pioGuideHTML() {
  return `<div class="cw-card">
    <h3 style="font-size:18px;font-weight:700;margin-bottom:12px">Persons of Indian Origin (PIO) Guidelines</h3>
    <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin-bottom:14px">
      PIO cardholders hold citizenship of foreign nations (excluding Pakistan/Bangladesh) but are of Indian origin.
    </p>
    <ul style="display:flex;flex-direction:column;gap:10px;font-size:13px;color:var(--text-secondary)">
      <li>✓ PIO status documentation must be verified during counselling registration.</li>
      <li>✓ Seats are allocated based strictly on JEE Main AIR ranks.</li>
    </ul>
  </div>`;
}

function visaInfoHTML() {
  return `<div class="cw-card">
    <h3 style="font-size:18px;font-weight:700;margin-bottom:12px">Student Visa (Foreign Candidates)</h3>
    <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin-bottom:14px">
      Once a seat is allotted under DASA, foreign passport holders must apply for a Student Visa from the nearest Indian Embassy/Consulate.
    </p>
    <ul style="display:flex;flex-direction:column;gap:10px;font-size:13px;color:var(--text-secondary)">
      <li>✓ Provisional Admission Letter issued by DASA is required for application.</li>
      <li>✓ Student visa must cover the entire duration of the B.Tech course (4 years).</li>
      <li>✓ Medical health clearance certificates are mandatory.</li>
    </ul>
  </div>`;
}

function loansHTML() {
  return `<div class="cw-card">
    <h3 style="font-size:18px;font-weight:700;margin-bottom:12px">NRI Education Loans & Financial Aid</h3>
    <p style="font-size:13px;color:var(--text-secondary);line-height:1.6;margin-bottom:14px">
      Securing educational financing from Indian banks or international institutions is supported by DASA confirmation letters.
    </p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px" class="grid-responsive-2">
      <div style="padding:16px;border:1px solid var(--border-light);border-radius:12px">
        <strong style="font-size:14px;color:var(--primary);display:block;margin-bottom:6px">Indian Banks</strong>
        <p style="font-size:12px;color:var(--text-secondary)">SBI, Bank of Baroda, and HDFC provide study loans for NRIs up to ₹1.5 Crores with co-applicants residing in India.</p>
      </div>
      <div style="padding:16px;border:1px solid var(--border-light);border-radius:12px">
        <strong style="font-size:14px;color:var(--success-dark);display:block;margin-bottom:6px">International Financing</strong>
        <p style="font-size:12px;color:var(--text-secondary)">Prodigy Finance and MPOWER provide collateral-free financing options for eligible foreign citizens studying in top NITs/IIITs.</p>
      </div>
    </div>
  </div>`;
}

function getIntTabContent() {
  switch (activeIntTab) {
    case 'nri-guide': return nriGuideHTML();
    case 'oci-guide': return ociGuideHTML();
    case 'pio-guide': return pioGuideHTML();
    case 'visa-info': return visaInfoHTML();
    case 'loans': return loansHTML();
    default: return nriGuideHTML();
  }
}

export function renderInternational(param) {
  if (param) {
    activeIntTab = param;
  } else {
    activeIntTab = 'nri-guide';
  }
  const tabNames = {
    'nri-guide': 'NRI Guide',
    'oci-guide': 'OCI Guide',
    'pio-guide': 'PIO Guide',
    'visa-info': 'Visa Information',
    loans: 'Education Loans'
  };
  return `<div class="ciwg-page" style="max-width:1000px;margin:0 auto;padding:20px">
    <div class="cw-breadcrumb"><a href="#/">Home</a> <span>›</span> <a href="#/international">International Guide</a> <span>›</span> <span id="intBreadcrumbTab">${tabNames[activeIntTab] || 'NRI Guide'}</span></div>
    ${intHeroHTML()}
    ${intTabsHTML()}
    <div id="intContent" style="margin-top:24px">${getIntTabContent()}</div>
  </div>`;
}

export function initInternational(param) {
  if (param) {
    activeIntTab = param;
  }

  // Sync tab active states on load
  const activeTabEl = document.querySelector(`#intTabs [data-tab="${activeIntTab}"]`);
  if (activeTabEl) {
    document.querySelectorAll('#intTabs .ciwg-tab').forEach(t => {
      t.classList.remove('active');
      t.setAttribute('aria-selected', 'false');
    });
    activeTabEl.classList.add('active');
    activeTabEl.setAttribute('aria-selected', 'true');
    const content = document.getElementById('intContent');
    if (content) {
      content.innerHTML = getIntTabContent();
      refreshIcons();
    }
  }

  // Update tabs event listeners to set hash & swap content immediately
  document.querySelectorAll('#intTabs .ciwg-tab').forEach(tab => {
    makeClickable(tab, () => {
      const targetTab = tab.getAttribute('data-tab');
      activeIntTab = targetTab;
      document.querySelectorAll('#intTabs .ciwg-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const content = document.getElementById('intContent');
      if (content) {
        content.innerHTML = getIntTabContent();
        refreshIcons();
      }
      window.location.hash = `#/international/${targetTab}`;
    });
  });
}
