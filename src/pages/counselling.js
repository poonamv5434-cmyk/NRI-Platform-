import { refreshIcons, showEmptyState } from '../services/ui-utils.js';

// Counselling Page
export function renderCounselling() {
  const services = [
    { icon: 'globe', name: 'DASA Counselling', desc: 'Complete guidance for DASA application, college selection, and documentation', price: '₹2,999', features: ['Application review', 'College shortlisting', 'Choice filling guidance', 'Document verification', '2 video calls'] },
    { icon: 'briefcase', name: 'CIWG Counselling', desc: 'Expert support for Gulf-based Indian students applying through CIWG', price: '₹2,499', features: ['Eligibility verification', 'College recommendations', 'Fee structure guidance', 'Application support', '2 video calls'] },
    { icon: 'building-2', name: 'College Selection', desc: 'Personalized college list based on your rank, preferences, and career goals', price: '₹1,999', features: ['Rank-based analysis', 'Branch recommendations', 'Placement data review', 'Cutoff analysis', '1 video call'] },
    { icon: 'file-search', name: 'Document Review', desc: 'Thorough review of your application documents before submission', price: '₹999', features: ['Document checklist', 'Error checking', 'Format guidance', 'Submission tips', 'Email support'] },
  ];
  return `
  <div class="counselling-page">
    <div class="hero animate-fadeIn" style="text-align:center">
      <div class="hero-blob hero-blob-1"></div><div class="hero-blob hero-blob-2"></div><div class="hero-grid"></div>
      <div class="hero-content">
        <h1>Expert Counselling</h1>
        <p>Personalized guidance from admission experts who've helped 2,000+ students get into their dream colleges</p>
      </div>
    </div>
    <div class="grid grid-2" style="margin-bottom:48px">
      ${services.length === 0 ? showEmptyState('No services available.') : services.map((s, i) => `
        <div class="session-card animate-fadeInUp stagger-${i+1}">
          <div style="width:56px;height:56px;border-radius:14px;background:var(--primary-100);color:var(--primary);display:flex;align-items:center;justify-content:center;margin:0 auto 16px">
            <i data-lucide="${s.icon}" width="24" height="24"></i>
          </div>
          <h3 style="margin-bottom:4px">${s.name}</h3>
          <p style="font-size:var(--text-sm);color:var(--text-tertiary);margin-bottom:12px">${s.desc}</p>
          <div class="session-price">${s.price}</div>
          <ul style="text-align:left;margin:16px 0;display:flex;flex-direction:column;gap:8px">
            ${s.features.map(f => `<li style="font-size:var(--text-sm);color:var(--text-secondary);display:flex;align-items:center;gap:8px"><i data-lucide="check" width="14" height="14" style="color:var(--success);flex-shrink:0"></i>${f}</li>`).join('')}
          </ul>
          <button class="btn btn-primary" style="width:100%">Book Now</button>
        </div>
      `).join('')}
    </div>
    <section class="section reveal">
      <h2 style="text-align:center;margin-bottom:32px">How It Works</h2>
      <div class="grid grid-4">
        ${[{icon:'calendar',title:'Book',desc:'Choose a service and schedule a session'},{icon:'message-circle',title:'Discuss',desc:'Share your profile and goals with our expert'},{icon:'map',title:'Plan',desc:'Get a personalized action plan'},{icon:'rocket',title:'Execute',desc:'Follow the plan and get into your dream college'}].map((s,i) => `
          <div class="card" style="text-align:center;padding:24px">
            <div style="width:48px;height:48px;border-radius:12px;background:var(--primary-100);color:var(--primary);display:flex;align-items:center;justify-content:center;margin:0 auto 12px">
              <i data-lucide="${s.icon}" width="20" height="20"></i>
            </div>
            <div style="font-size:var(--text-xs);font-weight:700;color:var(--primary);margin-bottom:4px">STEP ${i+1}</div>
            <h4 style="margin-bottom:4px">${s.title}</h4>
            <p style="font-size:var(--text-sm);color:var(--text-tertiary)">${s.desc}</p>
          </div>
        `).join('')}
      </div>
    </section>
  </div>`;
}

export function initCounselling() {
  refreshIcons();
}
