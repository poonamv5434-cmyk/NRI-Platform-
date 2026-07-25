import { COLLEGES } from '../data/admission-data.js';
import { refreshIcons, showEmptyState } from '../services/ui-utils.js';
import CONFIG from '../config.js';

export function renderColleges() {
  return `
  <div class="colleges-page">
    <div class="page-header" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px">
      <div>
        <h1 class="page-title">Top Engineering Colleges in India</h1>
        <p class="page-description">Explore 150+ colleges with rankings, fees, placements, and cutoff data</p>
      </div>
      <a href="#/colleges/compare" class="btn btn-primary btn-sm"><i data-lucide="bar-chart-2" width="16" height="16"></i> Compare Colleges</a>
    </div>
    <div style="display:flex;gap:12px;margin-bottom:24px;flex-wrap:wrap;align-items:center">
      <span class="chip active" data-filter="All">All</span>
      <span class="chip" data-filter="NIT">NITs</span>
      <span class="chip" data-filter="IIIT">IIITs</span>
      <span class="chip" data-filter="State">State Govt</span>
      <span class="chip" data-filter="Private">Private</span>
      <div style="margin-left:auto">
        <label for="college-sort" class="sr-only">Sort By</label>
        <select id="college-sort" class="input select" style="width:auto"><option>Sort: Ranking</option><option>Fees (Low-High)</option><option>Placement %</option></select>
      </div>
    </div>
    <div class="grid grid-3" id="collegeGrid">
      ${(COLLEGES || []).length > 0 ? COLLEGES.map((c, i) => `
        <a href="#/colleges/${c.id}" class="college-card animate-fadeInUp stagger-${(i%12)+1}" data-type="${c.type}" tabindex="0">
          <div class="college-card-img" style="background:var(--gradient-card)"><span style="font-size:48px">${c.type === 'NIT' ? '🏛️' : (c.type === 'IIIT' ? '💻' : '🎓')}</span></div>
          <div class="college-card-body">
            <h4>${c.name}</h4>
            <div class="college-card-location"><i data-lucide="map-pin" width="12" height="12"></i> ${c.state || c.city || 'India'}</div>
            <div class="college-card-stats">
              <div class="college-stat"><div class="label">NIRF</div><div class="value">#${c.nirfRank || 'N/A'}</div></div>
              <div class="college-stat"><div class="label">Fees</div><div class="value">${c.feeGeneral ? '₹' + (c.feeGeneral.tuition/100000).toFixed(1) + 'L/yr' : 'N/A'}</div></div>
              <div class="college-stat"><div class="label">Placement</div><div class="value">${c.placement?.placed ? c.placement.placed + '%' : 'N/A'}</div></div>
            </div>
          </div>
        </a>
      `).join('') : showEmptyState('No Colleges', 'No colleges data available.')}
    </div>
  </div>`;
}

export function initColleges() {
  document.querySelectorAll('.colleges-page .chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.colleges-page .chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.getAttribute('data-filter');
      document.querySelectorAll('.college-card').forEach(card => {
        card.style.display = (filter === 'All' || card.getAttribute('data-type') === filter) ? '' : 'none';
      });
    });
    chip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        chip.click();
      }
    });
    chip.setAttribute('tabindex', '0');
  });
  
  refreshIcons();
}
