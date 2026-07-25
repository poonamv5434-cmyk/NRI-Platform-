import { refreshIcons, showEmptyState } from '../services/ui-utils.js';

// Scholarships Page
export function renderScholarships() {
  const scholarships = [
    { name:'INSPIRE Scholarship', provider:'Govt of India', amount:'₹80,000/yr', deadline:'March 2025', eligibility:'Top 1% in 12th boards', color:'var(--primary-100)' },
    { name:'NIT Merit Scholarship', provider:'NIT Council', amount:'₹50,000/yr', deadline:'August 2025', eligibility:'Top 10% in JEE Main', color:'var(--success-light)' },
    { name:'DASA Fee Waiver', provider:'Select NITs', amount:'Up to 100%', deadline:'Rolling', eligibility:'DASA merit rank', color:'var(--info-light)' },
    { name:'Kishore Vaigyanik (KVPY)', provider:'IISc Bangalore', amount:'₹5,000-7,000/mo', deadline:'September 2025', eligibility:'Science students', color:'var(--warning-light)' },
    { name:'Aditya Birla Scholarship', provider:'AB Group', amount:'₹1,65,000/yr', deadline:'July 2025', eligibility:'Top engineering students', color:'var(--error-light)' },
    { name:'LMSDoors Merit Award', provider:'LMSDoors', amount:'₹25,000', deadline:'December 2025', eligibility:'Platform toppers', color:'#E0E7FF' },
  ];
  return `
  <div class="scholarships-page">
    <div class="page-header"><h1 class="page-title">Scholarships</h1><p class="page-description">Financial aid opportunities for meritorious students</p></div>
    <div class="grid grid-2">
      ${scholarships.length === 0 ? showEmptyState('No scholarships found.') : scholarships.map((s,i)=>`
        <div class="card card-hover-lift animate-fadeInUp stagger-${i+1}">
          <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:16px">
            <div><h4>${s.name}</h4><p style="font-size:var(--text-xs);color:var(--text-tertiary)">${s.provider}</p></div>
            <span class="badge badge-primary" style="font-size:var(--text-sm);padding:6px 14px">${s.amount}</span>
          </div>
          <p style="font-size:var(--text-sm);margin-bottom:12px"><strong>Eligibility:</strong> ${s.eligibility}</p>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:var(--text-xs);color:var(--text-tertiary)"><i data-lucide="calendar" width="12" height="12" style="display:inline;vertical-align:middle;margin-right:4px"></i>Deadline: ${s.deadline}</span>
            <button class="btn btn-primary btn-sm">Apply Now</button>
          </div>
        </div>
      `).join('')}
    </div>
  </div>`;
}

export function initScholarships() {
  refreshIcons();
}
