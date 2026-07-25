// ============================================
// LMSDoors — DASA Admissions (9-Tab Premium Page)
// ============================================
import { COUNTRIES, COLLEGES, CUTOFFS, predictColleges, getTimelineWithStatus, getCollege } from '../data/admission-data.js';
import { refreshIcons, makeClickable } from '../services/ui-utils.js';
import CONFIG from '../config.js';

let dasaTab = 'overview';

function dasaHeroHTML() {
  return `
  <div class="ciwg-hero">
    <div class="ciwg-hero-content">
      <h1>DASA Admissions 2027</h1>
      <p>Admission to Top Engineering Institutions in India<br>for NRIs, OCIs, PIOs, and Foreign Nationals.</p>
      <div class="ciwg-hero-stats">
        <div class="ciwg-stat-pill"><i data-lucide="globe" width="16" height="16"></i><div><strong>150+</strong><span>Countries</span></div></div>
        <div class="ciwg-stat-pill"><i data-lucide="building-2" width="16" height="16"></i><div><strong>100+</strong><span>Institutes</span></div></div>
        <div class="ciwg-stat-pill"><i data-lucide="users" width="16" height="16"></i><div><strong>5000+</strong><span>Seats</span></div></div>
        <div class="ciwg-stat-pill"><i data-lucide="graduation-cap" width="16" height="16"></i><div><strong>250+</strong><span>Programs</span></div></div>
      </div>
    </div>
  </div>`;
}

function dasaTabsHTML() {
  const tabs = [
    { id: 'overview', icon: 'home', label: 'Overview' },
    { id: 'eligibility', icon: 'shield-check', label: 'Eligibility' },
    { id: 'countries', icon: 'globe', label: 'Countries' },
    { id: 'seat-matrix', icon: 'grid-3x3', label: 'Seat Matrix' },
    { id: 'cutoffs', icon: 'bar-chart-3', label: 'Cutoffs' },
    { id: 'fee-calculator', icon: 'calculator', label: 'Fee Calculator' },
    { id: 'simulator', icon: 'laptop', label: 'Simulator' },
    { id: 'timeline', icon: 'calendar', label: 'Timeline' },
    { id: 'faqs', icon: 'help-circle', label: 'FAQs' },
  ];
  return `<div class="ciwg-tabs" id="dasaTabs" role="tablist">${tabs.map(t => `
    <div class="ciwg-tab${dasaTab===t.id?' active':''}" data-tab="${t.id}" role="tab" tabindex="0" aria-selected="${dasaTab===t.id}">
      <i data-lucide="${t.icon}" width="15" height="15"></i> ${t.label}
    </div>`).join('')}</div>`;
}

function overviewHTML() {
  return `<div class="ciwg-grid-2">
    <div class="cw-card">
      <h3 class="cw-card-title"><i data-lucide="shield-check" width="18" height="18"></i> Eligibility Checker</h3>
      <div class="cw-form-row">
        <label>Country of Residence<select><option>United States</option><option>UAE</option><option>UK</option><option>Canada</option><option>Singapore</option></select></label>
        <label>Citizenship Status<select><option>NRI</option><option>OCI</option><option>PIO</option><option>Foreign National</option></select></label>
        <label>Class 12 Board<select><option>CBSE</option><option>ISC</option><option>State Board</option></select></label>
      </div>
      <button class="cw-btn-primary" onclick="window.location.hash='#/dasa/eligibility'">Check Eligibility</button>
      <div class="cw-success-banner">
        <i data-lucide="check-circle" width="20" height="20"></i>
        <div><strong>You are Eligible for DASA 2027 Admission</strong><br><span>Your profile matches DASA admission parameters.</span></div>
        <a href="#/dasa/eligibility" class="cw-link">View Eligibility Criteria →</a>
      </div>
    </div>
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title"><i data-lucide="globe" width="18" height="18"></i> Top Participating Countries</h3><a class="cw-link">View All Countries →</a></div>
      <div class="cw-country-grid">
        ${[['🇺🇸','United States'],['🇦🇪','United Arab Emirates'],['🇬🇧','United Kingdom'],['🇨🇦','Canada'],['🇸🇬','Singapore'],['🇸🇦','Saudi Arabia (KSA)'],['🇩🇪','Germany']].map(c=>`<div class="cw-country-card"><span class="cw-flag">${c[0]}</span><span class="cw-country-name">${c[1]}</span></div>`).join('')}
      </div>
    </div>
  </div>
  <div class="ciwg-grid-2" style="margin-top:24px">
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title"><i data-lucide="grid-3x3" width="18" height="18"></i> DASA Seat Matrix Overview</h3></div>
      <div class="cw-form-row" style="margin-bottom:12px">
        <label>Institute Type<select><option>All</option><option>NIT</option><option>IIIT</option><option>GFTI</option></select></label>
        <button class="cw-btn-outline" style="align-self:flex-end"><i data-lucide="download" width="14" height="14"></i> Download</button>
      </div>
      <table class="cw-table"><thead><tr><th>Institute Type</th><th>Total Institutes</th><th>Total Intake</th><th>DASA Seats</th><th>Percentage</th></tr></thead>
        <tbody>
          <tr><td>NITs</td><td>31</td><td>16,691</td><td>2,450</td><td>15%</td></tr>
          <tr><td>IIITs</td><td>25</td><td>11,285</td><td>1,500</td><td>13%</td></tr>
          <tr><td>GFTIs</td><td>9</td><td>3,152</td><td>450</td><td>14%</td></tr>
          <tr class="cw-total-row"><td><strong>Total</strong></td><td><strong>65</strong></td><td><strong>31,128</strong></td><td><strong>4,400</strong></td><td><strong>14%</strong></td></tr>
        </tbody></table>
      <a class="cw-link" style="display:block;text-align:center;margin-top:12px" onclick="window.location.hash='#/dasa/seat-matrix'">View Detailed Seat Matrix →</a>
    </div>
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title"><i data-lucide="trending-up" width="18" height="18"></i> Previous Year Cutoffs</h3></div>
      <div class="cw-form-row" style="margin-bottom:16px">
        <label>Institute<select><option>NIT Trichy</option></select></label>
        <label>Branch<select><option>CSE</option></select></label>
        <label>Category<select><option>DASA</option></select></label>
      </div>
      <div class="cw-chart">
        <div class="cw-chart-bars">
          ${[{y:'2022',v:14300,h:92},{y:'2023',v:16430,h:86},{y:'2024',v:13200,h:68},{y:'2025',v:15250,h:78},{y:'2026',v:12441,h:62}].map(b=>`
          <div class="cw-bar-col">
            <div class="cw-bar-val">${b.v.toLocaleString()}</div>
            <div class="cw-bar" style="height:${b.h}px;background:var(--primary)"></div>
            <div class="cw-bar-label">${b.y}</div>
          </div>`).join('')}
        </div>
      </div>
      <a class="cw-link" style="display:block;text-align:center;margin-top:12px" onclick="window.location.hash='#/dasa/cutoffs'">View All Cutoffs →</a>
    </div>
  </div>
  <div class="cw-card" style="margin-top:24px">
    <h3 class="cw-card-title"><i data-lucide="list-ordered" width="18" height="18"></i> DASA Admission Process</h3>
    <div class="cw-steps">
      ${['Online Registration','Document Upload & Verification','Seat Matrix Publication','Choice Filling','Seat Allotment','Institute Reporting'].map((s,i)=>`
      <div class="cw-step"><div class="cw-step-num">${i+1}</div><div class="cw-step-label">${s}</div></div>
      ${i<5?'<div class="cw-step-line"></div>':''}`).join('')}
    </div>
  </div>
  <div class="cw-card cw-cta-card" style="margin-top:24px">
    <div><h3 style="margin-bottom:4px">Need Expert Guidance?</h3><p>Get complete assistance for DASA admission from our expert counsellors.</p></div>
    <button class="cw-btn-primary" onclick="window.location.hash='#/counselling'">Book Free Counselling →</button>
  </div>`;
}

function eligibilityHTML() {
  return `<div class="ciwg-grid-2">
    <div>
      <div class="cw-card">
        <h3 class="cw-card-title"><i data-lucide="shield-check" width="18" height="18"></i> Eligibility Checker</h3>
        <p class="cw-subtitle">Fill in your details to check your eligibility for DASA Admissions.</p>
        <div class="cw-form-row">
          <label>Country of Residence<select><option>🇺🇸 United States</option><option>🇦🇪 United Arab Emirates</option><option>🇬🇧 United Kingdom</option></select></label>
          <label>Class 12 Board<select><option>CBSE</option><option>ISC</option><option>IB Diploma</option></select></label>
          <label>Citizenship Status<select><option>NRI</option><option>OCI</option><option>PIO</option></select></label>
        </div>
        <button class="cw-btn-primary" style="margin-top:12px">Check Eligibility</button>
      </div>
      <div class="cw-card" style="margin-top:20px">
        <h3 class="cw-card-title">DASA Eligibility Criteria</h3>
        <p class="cw-subtitle">You must satisfy all the following conditions:</p>
        <div class="cw-criteria-list">
          ${['Must be NRI / OCI / PIO or Foreign National.','Must have passed Class 11 and 12 from a school abroad (minimum 2 years of education).','Must have qualified Class 12 or equivalent with Mathematics and Physics.','Valid JEE Main rank score is mandatory for NIT/IIIT admissions.','A minimum of 60% aggregate marks (or 6.5 CGPA) in Class 12.','Must verify citizenship card/documents during counselling.'].map((c,i)=>`
          <div class="cw-criteria-item"><div class="cw-criteria-num">${i+1}</div><span>${c}</span></div>`).join('')}
        </div>
        <a class="cw-link" style="margin-top:16px;display:inline-flex;align-items:center;gap:6px"><i data-lucide="download" width="14" height="14"></i> View Official DASA Brochure →</a>
      </div>
    </div>
    <div>
      <div class="cw-card cw-result-card">
        <div class="cw-result-icon">✅</div>
        <div class="cw-result-label">Congratulations!</div>
        <h3>You are Eligible for DASA 2027 Admissions</h3>
        <p>Based on the details you provided, you meet the eligibility criteria for the DASA scheme.</p>
        <div class="cw-whats-next">
          <strong>What's Next?</strong>
          <ul><li>🟢 Check participating institutes and seat matrix</li><li>🟢 Review previous year cutoffs</li><li>🟢 Start your application process</li></ul>
        </div>
        <button class="cw-btn-outline" onclick="window.location.hash='#/dasa/how-to-apply'">View How to Apply →</button>
      </div>
      <div class="cw-card" style="margin-top:20px">
        <div class="cw-card-header"><h3 class="cw-card-title">Required Documents</h3></div>
        <p class="cw-subtitle">Keep the following documents ready while applying.</p>
        <div class="cw-doc-grid">
          ${['Passport','Class 10 Marksheet','Class 12 Marksheet','JEE Score Card','Passport Size Photo','Signature','Address Proof'].map(d=>`
          <div class="cw-doc-item"><i data-lucide="file-text" width="16" height="16"></i><span>${d}</span><small class="cw-mandatory">Mandatory</small></div>`).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

function countriesHTML() {
  const countries = [
    {flag:'🇺🇸',name:'United States (USA)',inst:'65+',seats:'2400+'},
    {flag:'🇦🇪',name:'United Arab Emirates (UAE)',inst:'60+',seats:'2100+'},
    {flag:'🇬🇧',name:'United Kingdom (UK)',inst:'45+',seats:'1700+'},
    {flag:'🇨🇦',name:'Canada',inst:'40+',seats:'1600+'},
    {flag:'🇸🇬',name:'Singapore',inst:'35+',seats:'1500+'},
    {flag:'🇸🇦',name:'Saudi Arabia (KSA)',inst:'40+',seats:'1500+'},
    {flag:'🇩🇪',name:'Germany',inst:'60+',seats:'1400+'},
  ];
  return `<div class="ciwg-grid-2">
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title">Participating Countries</h3></div>
      <p class="cw-subtitle">DASA is open to Indian expatriate students across all countries worldwide.</p>
      <div class="cw-countries-grid">${countries.map(c=>`
        <div class="cw-country-detail-card">
          <span class="cw-flag-lg">${c.flag}</span>
          <strong>${c.name}</strong>
          <div class="cw-country-stats"><span>Institutes <strong>${c.inst}</strong></span><span>Seats <strong>${c.seats}</strong></span></div>
        </div>`).join('')}</div>
      <a class="cw-link" style="display:block;text-align:center;margin-top:14px" onclick="window.location.hash='#/dasa/seat-matrix'">View Complete Seat Matrix →</a>
    </div>
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title">Compare Countries</h3></div>
      <table class="cw-table"><thead><tr><th>Country</th><th>Institutes</th><th>Total Seats</th><th>Popular Courses</th><th>Avg Cutoff (CSE)</th></tr></thead>
        <tbody>${countries.map(c=>`<tr><td>${c.flag} ${c.name.split('(')[0].trim()}</td><td>${c.inst}</td><td>${c.seats}</td><td>CSE, ECE, ME, CE</td><td>${(12000+Math.floor(Math.random()*4000)).toLocaleString()}</td></tr>`).join('')}</tbody></table>
    </div>
  </div>`;
}

function seatMatrixHTML() {
  const rows = [
    ['NIT Trichy','NIT','Computer Science & Engineering',180,48,12,60],
    ['NIT Surathkal','NIT','Computer Science & Engineering',180,58,12,70],
    ['NIT Warangal','NIT','Electrical Engineering',120,40,12,52],
    ['IIIT Hyderabad','IIIT','Computer Science & Engineering',120,38,10,48],
    ['MNNIT Allahabad','NIT','Mechanical Engineering',90,55,10,65],
    ['NIT Calicut','NIT','Electronics & Commn. Engg.',90,40,10,50],
    ['IIIT Allahabad','IIIT','Information Technology',90,38,10,48],
  ];
  return `
  <div class="cw-card" style="margin-bottom:20px">
    <div class="cw-form-row">
      <label>Institute Type<select><option>All Institute Types</option><option>NIT</option><option>IIIT</option><option>GFTI</option></select></label>
      <label>Branch<select><option>All Branches</option><option>CSE</option><option>ECE</option></select></label>
      <button class="cw-btn-primary">Apply Filters</button>
    </div>
  </div>
  <div class="cw-card">
    <div class="cw-card-header">
      <h3 class="cw-card-title">Seat Matrix Details</h3>
      <div style="display:flex;gap:8px">
        <button class="cw-btn-outline"><i data-lucide="file-text" width="14" height="14"></i> Export PDF</button>
        <button class="cw-btn-outline"><i data-lucide="table" width="14" height="14"></i> Export Excel</button>
      </div>
    </div>
    <p class="cw-subtitle">Total seats available under DASA/CIWG quota for the selected filters.</p>
    <div style="overflow-x:auto">
    <table class="cw-table cw-table-sm">
      <thead><tr><th>Institute</th><th>Institute Type</th><th>Branch</th><th>Total Intake</th><th>DASA Seats</th><th>CIWG Seats</th><th>Total NRI Seats</th></tr></thead>
      <tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
    </div>
    <div class="cw-pagination">
      <span>Showing 1 to 7 of 120 entries</span>
      <div class="cw-page-nums">
        <span class="cw-page-num active">1</span><span class="cw-page-num">2</span><span class="cw-page-num">3</span><span>...</span><span class="cw-page-num">18</span>
      </div>
    </div>
  </div>`;
}

function cutoffsHTML() {
  return `
  <div class="cw-card" style="margin-bottom:20px">
    <div class="cw-form-row">
      <label>Select Institute<select><option>NIT Trichy</option><option>NIT Surathkal</option></select></label>
      <label>Select Branch<select><option>Computer Science & Engineering</option><option>ECE</option></select></label>
      <label>Select Quota<select><option>DASA</option></select></label>
      <button class="cw-btn-primary">Apply Filters</button>
    </div>
  </div>
  <div class="ciwg-grid-3">
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title">Cutoff Trend (Opening Rank) - CSE</h3></div>
      <div class="cw-chart" style="height:180px">
        <div class="cw-chart-bars" style="align-items:flex-end;height:150px">
          ${[{y:'2022',v:14300,h:40},{y:'2023',v:16430,h:50},{y:'2024',v:13200,h:48},{y:'2025',v:15250,h:35},{y:'2026',v:12441,h:42}].map((b,i)=>`
          <div class="cw-bar-col"><div class="cw-bar-val" style="font-size:10px">${b.v.toLocaleString()}</div><div class="cw-bar" style="height:${b.h*2}px;background:${['var(--primary)','#7C6BFF','#10B981','#F59E0B','#EF4444'][i]}"></div><div class="cw-bar-label">${b.y}</div></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="cw-card">
      <h3 class="cw-card-title">Cutoff Summary (2026)</h3>
      <div class="cw-summary-grid">
        <div class="cw-summary-item"><span>Opening Rank</span><strong class="cw-big-num">12,441</strong></div>
        <div class="cw-summary-item"><span>Closing Rank</span><strong class="cw-big-num">15,820</strong></div>
        <div class="cw-summary-item"><span>Seats Allotted</span><strong class="cw-big-num" style="color:var(--primary)">65</strong></div>
      </div>
    </div>
  </div>`;
}

function howToApplyHTML() {
  return `<div class="cw-card">
    <h3 class="cw-card-title"><i data-lucide="file-text" width="18" height="18"></i> Application Process</h3>
    <p class="cw-subtitle">Follow these steps to apply for DASA 2027 admissions.</p>
    <div class="cw-timeline">
      ${[
        {step:1,title:'Online Registration',date:'1 Jan - 31 Mar 2027',desc:'Create your DASA account and select target quota parameters.',status:'upcoming'},
        {step:2,title:'Document Verification',date:'1 Jan - 5 Apr 2027',desc:'Upload passport pages, marksheet, and JEE rank cards.',status:'upcoming'},
        {step:3,title:'Choice Preference Filling',date:'10 Apr - 20 Apr 2027',desc:'Complete choice preference lists for NITs, IIITs, and programs.',status:'upcoming'},
        {step:4,title:'Round-wise Allotment',date:'5 May 2027',desc:'Seats are allocated according to JEE rank checklists.',status:'upcoming'},
      ].map(s=>`
      <div class="cw-tl-item">
        <div class="cw-tl-marker">${s.step}</div>
        <div class="cw-tl-content">
          <div class="cw-tl-header"><strong>${s.title}</strong><span class="cw-tl-date">${s.date}</span></div>
          <p>${s.desc}</p>
        </div>
      </div>`).join('')}
    </div>
  </div>
  <div class="ciwg-grid-2" style="margin-top:24px">
    <div class="cw-card">
      <h3 class="cw-card-title">Important Dates</h3>
      <table class="cw-table"><thead><tr><th>Event</th><th>Date</th></tr></thead>
        <tbody>
          <tr><td>Registration Opens</td><td>1 January 2027</td></tr>
          <tr><td>Last Date to Register</td><td>31 March 2027</td></tr>
          <tr><td>Document Upload Deadline</td><td>5 April 2027</td></tr>
          <tr><td>Choice Filling Window</td><td>10 - 20 April 2027</td></tr>
        </tbody></table>
    </div>
    <div class="cw-card">
      <h3 class="cw-card-title">Application Tips</h3>
      <div class="cw-tips">
        ${['Keep passports scanned and ready early.','Analyze country-wise cutoff rankings prior to locking choice lists.','Lock choices carefully before deadlines.'].map(t=>`
        <div class="cw-tip-item"><i data-lucide="lightbulb" width="16" height="16" style="color:var(--warning);flex-shrink:0"></i><span>${t}</span></div>`).join('')}
      </div>
    </div>
  </div>`;
}

function faqsHTML() {
  const faqs = [
    {cat:'General',q:'What is the DASA scheme?',a:'DASA (Direct Admission of Students Abroad) is a program by the Ministry of Education for admissions of NRI/foreign national candidates.'},
    {cat:'Eligibility',q:'Am I eligible with an Indian Passport?',a:'Yes! If you completed Class 11 and 12 outside of India for at least two years.'},
    {cat:'Documents',q:'Do I need JEE scorecard proof?',a:'Yes, valid JEE Main AIR rankings are mandatory for allocations.'}
  ];
  return `<div class="cw-card">
    <h3 class="cw-card-title"><i data-lucide="help-circle" width="18" height="18"></i> Frequently Asked Questions</h3>
    <div class="cw-faq-list" id="dasaFaqList">
      ${faqs.map((f,i)=>`
      <div class="cw-faq-item" data-faq="${i}">
        <div class="cw-faq-q" tabindex="0" role="button" aria-expanded="false">
          <span class="cw-faq-cat">${f.cat}</span>
          <span>${f.q}</span>
          <i data-lucide="chevron-down" width="16" height="16" class="cw-faq-chevron"></i>
        </div>
        <div class="cw-faq-a" aria-hidden="true"><p>${f.a}</p></div>
      </div>`).join('')}
    </div>
  </div>`;
}

function getDasaTabContent() {
  switch (dasaTab) {
    case 'overview': return overviewHTML();
    case 'eligibility': return eligibilityHTML();
    case 'countries': return countriesHTML();
    case 'seat-matrix': return seatMatrixHTML();
    case 'cutoffs': return cutoffsHTML();
    case 'how-to-apply': return howToApplyHTML();
    case 'faqs': return faqsHTML();
    case 'fee-calculator':
      return `<div class="cw-card">
        <h3 class="cw-card-title"><i data-lucide="calculator" width="18" height="18"></i> DASA Fee Calculator</h3>
        <p class="cw-subtitle">Compare tuition, hostel, and living costs across top institutions under DASA scheme.</p>
        <div class="cw-form-row" style="margin:16px 0">
          <label>Select Institute<select id="dasaFeeCollege"><option value="">All Institutes</option>${COLLEGES.filter(c=>c.type==='NIT'||c.type==='IIIT').map(c=>`<option value="${c.id}">${c.shortName}</option>`).join('')}</select></label>
        </div>
        <table class="cw-table" id="dasaFeeTable"><thead><tr><th>Institute</th><th>Tuition (USD/yr)</th><th>Hostel (USD/yr)</th><th>Mess (USD/yr)</th><th>Total (USD/yr)</th><th>4-Year Total (USD)</th></tr></thead>
        <tbody>${COLLEGES.filter(c=>c.feeDasa).map(c=>`<tr data-college="${c.id}"><td><strong>${c.shortName}</strong><br><small style="color:var(--text-tertiary)">${c.city}, ${c.state}</small></td><td>$${c.feeDasa.tuition.toLocaleString()}</td><td>$${c.feeDasa.hostel.toLocaleString()}</td><td>$${c.feeDasa.mess.toLocaleString()}</td><td><strong>$${c.feeDasa.total.toLocaleString()}</strong></td><td style="color:var(--primary);font-weight:700">$${(c.feeDasa.total*4).toLocaleString()}</td></tr>`).join('')}</tbody></table>
        <div style="margin-top:16px;padding:16px;background:var(--primary-50);border-radius:12px">
          <strong>💡 Note:</strong> DASA fees are significantly higher than domestic fees. CIWG fees are comparable to domestic rates. Check <a href="#/ciwg/fee-calculator" class="cw-link">CIWG Fee Calculator</a> for comparison.
        </div>
      </div>`;
    case 'simulator':
      return `<div class="cw-card">
        <h3 class="cw-card-title"><i data-lucide="laptop" width="18" height="18"></i> DASA Choice Filling Simulator</h3>
        <p class="cw-subtitle">Enter your JEE rank and preferences to get personalized college predictions.</p>
        <div class="cw-form-row" style="margin:16px 0">
          <label>JEE Main AIR Rank<input type="number" id="simRank" placeholder="e.g. 15000" min="1" max="250000" class="input"></label>
          <label>Country<select id="simCountry" class="select">${COUNTRIES.map(c=>`<option value="${c.id}">${c.flag} ${c.name}</option>`).join('')}</select></label>
          <label>Category<select id="simCategory" class="select"><option value="general">General</option><option value="obc">OBC</option><option value="sc">SC</option><option value="st">ST</option><option value="ews">EWS</option></select></label>
        </div>
        <div class="cw-form-row" style="margin-bottom:16px">
          <label>Preferred Branch<select id="simBranch" class="select"><option value="CSE">Computer Science (CSE)</option><option value="ECE">Electronics (ECE)</option><option value="EEE">Electrical (EEE)</option><option value="Mechanical">Mechanical</option><option value="Civil">Civil</option><option value="IT">Information Technology</option></select></label>
          <label>Preferred State<select id="simState" class="select"><option value="any">Any State</option><option value="Tamil Nadu">Tamil Nadu</option><option value="Karnataka">Karnataka</option><option value="Telangana">Telangana</option><option value="Delhi">Delhi</option><option value="Rajasthan">Rajasthan</option><option value="Odisha">Odisha</option></select></label>
        </div>
        <button class="cw-btn-primary" id="simRunBtn"><i data-lucide="play" width="16" height="16"></i> Run Simulation</button>
        <div id="simResults" style="margin-top:24px"></div>
      </div>`;
    case 'timeline':
      const tl = getTimelineWithStatus();
      return `<div class="cw-card">
        <h3 class="cw-card-title"><i data-lucide="calendar" width="18" height="18"></i> DASA Admission Timeline 2027</h3>
        <p class="cw-subtitle">Track your admission journey from JEE registration to final reporting.</p>
        <div style="position:relative;padding-left:32px;margin-top:24px">
          <div style="position:absolute;left:11px;top:0;bottom:0;width:2px;background:var(--border-light)"></div>
          ${tl.map(t => {
            const colors = { completed: 'var(--success)', current: 'var(--primary)', upcoming: 'var(--gray-400)', missed: 'var(--error)' };
            const bgColors = { completed: 'var(--success-light,#D1FAE5)', current: 'var(--primary-50)', upcoming: 'var(--gray-100)', missed: 'var(--error-light,#FEE2E2)' };
            const dotStyle = `width:24px;height:24px;border-radius:50%;background:${colors[t.status]};position:absolute;left:0;display:flex;align-items:center;justify-content:center;color:white;font-size:12px`;
            const icon = t.status === 'completed' ? '✓' : t.status === 'current' ? '●' : t.status === 'missed' ? '!' : '○';
            return `<div style="position:relative;margin-bottom:24px;padding:16px;background:${bgColors[t.status]};border-radius:12px;border-left:3px solid ${colors[t.status]}">
              <div style="${dotStyle}">${icon}</div>
              <div style="display:flex;justify-content:space-between;align-items:start;flex-wrap:wrap;gap:8px">
                <div>
                  <strong style="font-size:15px">${t.stage}</strong>
                  ${t.status === 'current' ? '<span class="badge badge-primary" style="margin-left:8px;font-size:10px">CURRENT</span>' : ''}
                  ${t.status === 'upcoming' && t.daysUntil <= 30 ? `<span class="badge badge-warning" style="margin-left:8px;font-size:10px">${t.daysUntil} days away</span>` : ''}
                  <p style="font-size:13px;color:var(--text-secondary);margin:4px 0">${t.desc}</p>
                </div>
                <div style="font-size:12px;color:var(--text-tertiary);white-space:nowrap">${t.dateStart} → ${t.dateEnd}</div>
              </div>
              ${t.actions.length ? `<div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px">${t.actions.map(a=>`<span style="font-size:11px;padding:4px 10px;background:white;border-radius:20px;color:var(--text-secondary)">${a}</span>`).join('')}</div>` : ''}
            </div>`;
          }).join('')}
        </div>
      </div>`;
    default: return overviewHTML();
  }
}

export function renderDASA(param) {
  if (param) {
    dasaTab = param;
  } else {
    dasaTab = 'overview';
  }
  const tabNames = {
    overview: 'Overview',
    eligibility: 'Eligibility',
    countries: 'Countries',
    'seat-matrix': 'Seat Matrix',
    cutoffs: 'Cutoffs',
    'how-to-apply': 'How to Apply',
    faqs: 'FAQs',
    'fee-calculator': 'Fee Calculator',
    simulator: 'Simulator',
    timeline: 'Timeline'
  };
  return `<div class="ciwg-page">
    <div class="cw-breadcrumb"><a href="#/">Home</a> <span>›</span> <a href="#/dasa">DASA Admissions</a> <span>›</span> <span id="dasaBreadcrumbTab">${tabNames[dasaTab] || 'Overview'}</span></div>
    ${dasaHeroHTML()}
    ${dasaTabsHTML()}
    <div id="dasaContent" style="margin-top:24px">${getDasaTabContent()}</div>
  </div>`;
}

export function initDASA(param) {
  if (param) {
    dasaTab = param;
  }
  
  // Sync tab active states in UI on load
  const activeTabEl = document.querySelector(`#dasaTabs [data-tab="${dasaTab}"]`);
  if (activeTabEl) {
    document.querySelectorAll('#dasaTabs .ciwg-tab').forEach(t => t.classList.remove('active'));
    activeTabEl.classList.add('active');
    const content = document.getElementById('dasaContent');
    if (content) {
      content.innerHTML = getDasaTabContent();
      refreshIcons();
      bindDasaFaq();
    }
  }

  document.querySelectorAll('#dasaTabs .ciwg-tab').forEach(tab => {
    makeClickable(tab, () => {
      const targetTab = tab.getAttribute('data-tab');
      dasaTab = targetTab;
      document.querySelectorAll('#dasaTabs .ciwg-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const content = document.getElementById('dasaContent');
      if (content) {
        content.innerHTML = getDasaTabContent();
        refreshIcons();
        bindDasaFaq();
      }
      window.location.hash = `#/dasa/${targetTab}`;
    });
  });
  bindDasaFaq();

  // Simulator event binding
  const simRunBtn = document.getElementById('simRunBtn');
  if (simRunBtn) {
    simRunBtn.addEventListener('click', () => {
      const rank = parseInt(document.getElementById('simRank').value);
      const branch = document.getElementById('simBranch').value;
      const state = document.getElementById('simState').value;
      const resultsEl = document.getElementById('simResults');
      if (!rank || rank < 1) { resultsEl.innerHTML = '<p style="color:var(--error)">Please enter a valid JEE rank.</p>'; return; }
      const predictions = predictColleges(rank, branch, state === 'any' ? null : state);
      if (!predictions.length) { resultsEl.innerHTML = '<p style="color:var(--text-tertiary)">No matching colleges found for your criteria. Try broadening your preferences.</p>'; return; }
      const tierColors = { dream: 'var(--error)', moderate: 'var(--warning)', safe: 'var(--success)' };
      const tierLabels = { dream: '🎯 Dream', moderate: '⚖️ Moderate', safe: '✅ Safe' };
      const grouped = { safe: predictions.filter(p=>p.tier==='safe'), moderate: predictions.filter(p=>p.tier==='moderate'), dream: predictions.filter(p=>p.tier==='dream') };
      let html = '<h3 style="margin-bottom:16px">Simulation Results for AIR ' + rank.toLocaleString() + ' (' + branch + ')</h3>';
      ['safe','moderate','dream'].forEach(tier => {
        if (!grouped[tier].length) return;
        html += `<div style="margin-bottom:20px"><h4 style="color:${tierColors[tier]};margin-bottom:8px">${tierLabels[tier]} Colleges</h4>`;
        html += '<table class="cw-table"><thead><tr><th>College</th><th>Branch</th><th>Cutoff 2026</th><th>Probability</th><th>Action</th></tr></thead><tbody>';
        grouped[tier].forEach(p => {
          html += `<tr><td><strong>${p.college.shortName}</strong><br><small style="color:var(--text-tertiary)">${p.college.city}, ${p.college.state}</small></td><td>${p.branch}</td><td>${p.closingRank.toLocaleString()}</td><td><span class="badge" style="background:${tierColors[tier]};color:white">${p.probability}%</span></td><td><a href="#/colleges/${p.college.id}" class="cw-link">View →</a></td></tr>`;
        });
        html += '</tbody></table></div>';
      });
      html += `<div style="margin-top:16px;padding:12px;background:var(--primary-50);border-radius:8px;font-size:13px"><strong>🤖 AI Suggestion:</strong> Based on your rank of ${rank.toLocaleString()}, we recommend adding ${grouped.safe.length} safe + ${grouped.moderate.length} moderate + ${grouped.dream.length > 2 ? 2 : grouped.dream.length} dream colleges to your preference list for optimal results.</div>`;
      resultsEl.innerHTML = html;
      refreshIcons();
    });
  }

  // Fee calculator filter
  const feeCollegeSelect = document.getElementById('dasaFeeCollege');
  if (feeCollegeSelect) {
    feeCollegeSelect.addEventListener('change', () => {
      const val = feeCollegeSelect.value;
      document.querySelectorAll('#dasaFeeTable tbody tr').forEach(row => {
        row.style.display = (!val || row.getAttribute('data-college') === val) ? '' : 'none';
      });
    });
  }
}

function bindDasaFaq() {
  document.querySelectorAll('#dasaFaqList .cw-faq-item').forEach(item => {
    const q = item.querySelector('.cw-faq-q');
    const a = item.querySelector('.cw-faq-a');
    if (q) {
      makeClickable(q, () => {
        const isOpen = item.classList.toggle('open');
        q.setAttribute('aria-expanded', isOpen);
        if (a) a.setAttribute('aria-hidden', !isOpen);
      });
    }
  });
}
