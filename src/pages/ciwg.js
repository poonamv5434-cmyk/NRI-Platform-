import { COUNTRIES, COLLEGES, CUTOFFS, predictColleges, getTimelineWithStatus, GULF_COUNTRIES } from '../data/admission-data.js';
import { refreshIcons, makeClickable } from '../services/ui-utils.js';
import CONFIG from '../config.js';

// ============================================
// LMSDoors — CIWG Admissions (7-Tab Premium Page)
// ============================================

let activeTab = 'overview';

function heroHTML() {
  return `
  <div class="ciwg-hero">
    <div class="ciwg-hero-content">
      <h1>CIWG Admissions 2027</h1>
      <p>Admission to Top Engineering Institutions in India<br>for Children of Indian Workers in Gulf Countries.</p>
      <div class="ciwg-hero-stats">
        <div class="ciwg-stat-pill"><i data-lucide="globe" width="16" height="16"></i><div><strong>7</strong><span>Countries</span></div></div>
        <div class="ciwg-stat-pill"><i data-lucide="building-2" width="16" height="16"></i><div><strong>65+</strong><span>Institutes</span></div></div>
        <div class="ciwg-stat-pill"><i data-lucide="users" width="16" height="16"></i><div><strong>3000+</strong><span>Seats</span></div></div>
        <div class="ciwg-stat-pill"><i data-lucide="graduation-cap" width="16" height="16"></i><div><strong>100+</strong><span>Programs</span></div></div>
      </div>
    </div>
  </div>`;
}

function tabsHTML() {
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
  return `<div class="ciwg-tabs" id="ciwgTabs" role="tablist">${tabs.map(t => `
    <div class="ciwg-tab${activeTab===t.id?' active':''}" data-tab="${t.id}" role="tab" tabindex="0" aria-selected="${activeTab===t.id}">
      <i data-lucide="${t.icon}" width="15" height="15"></i> ${t.label}
    </div>`).join('')}</div>`;
}

function overviewHTML() {
  return `<div class="ciwg-grid-2">
    <div class="cw-card">
      <h3 class="cw-card-title"><i data-lucide="shield-check" width="18" height="18"></i> Eligibility Checker</h3>
      <div class="cw-form-row">
        <label>Country of Employment<select><option>United Arab Emirates</option><option>Saudi Arabia (KSA)</option><option>Kuwait</option><option>Qatar</option><option>Bahrain</option><option>Oman</option><option>Singapore</option></select></label>
        <label>Worker Type<select><option>Private Sector</option><option>Government</option></select></label>
        <label>Emirate<select><option>Dubai</option><option>Abu Dhabi</option><option>Sharjah</option></select></label>
        <label>Employment Duration<select><option>2+ Years</option><option>3+ Years</option><option>5+ Years</option></select></label>
      </div>
      <button class="cw-btn-primary">Check Eligibility</button>
      <div class="cw-success-banner">
        <i data-lucide="check-circle" width="20" height="20"></i>
        <div><strong>You are Eligible for CIWG 2027 Admission</strong><br><span>Your profile matches the eligibility criteria for CIWG scheme.</span></div>
        <a href="#" class="cw-link">View Eligibility Criteria →</a>
      </div>
    </div>
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title"><i data-lucide="globe" width="18" height="18"></i> CIWG Participating Countries</h3><a class="cw-link">View All Countries →</a></div>
      <div class="cw-country-grid">
        ${[['🇦🇪','United Arab Emirates (UAE)'],['🇸🇦','Saudi Arabia (KSA)'],['🇰🇼','Kuwait'],['🇶🇦','Qatar'],['🇧🇭','Bahrain'],['🇴🇲','Oman'],['🇸🇬','Singapore']].map(c=>`<div class="cw-country-card"><span class="cw-flag">${c[0]}</span><span class="cw-country-name">${c[1]}</span></div>`).join('')}
      </div>
    </div>
  </div>
  <div class="ciwg-grid-2" style="margin-top:24px">
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title"><i data-lucide="grid-3x3" width="18" height="18"></i> CIWG Seat Matrix 2027</h3></div>
      <div class="cw-form-row" style="margin-bottom:12px">
        <label>Institute Type<select><option>All</option><option>NIT</option><option>IIIT</option><option>GFTI</option></select></label>
        <label>Institute<select><option>All</option></select></label>
        <label>Branch<select><option>All</option><option>CSE</option><option>ECE</option></select></label>
        <button class="cw-btn-outline" style="align-self:flex-end"><i data-lucide="download" width="14" height="14"></i> Download</button>
      </div>
      <table class="cw-table"><thead><tr><th>Institute Type</th><th>Total Institutes</th><th>Total Intake</th><th>CIWG Seats</th><th>Percentage</th></tr></thead>
        <tbody>
          <tr><td>NITs</td><td>31</td><td>16,691</td><td>1,668</td><td>10%</td></tr>
          <tr><td>IIITs</td><td>25</td><td>11,285</td><td>1,128</td><td>10%</td></tr>
          <tr><td>GFTIs</td><td>9</td><td>3,152</td><td>315</td><td>10%</td></tr>
          <tr class="cw-total-row"><td><strong>Total</strong></td><td><strong>65</strong></td><td><strong>31,128</strong></td><td><strong>3,111</strong></td><td><strong>10%</strong></td></tr>
        </tbody></table>
      <a class="cw-link" style="display:block;text-align:center;margin-top:12px">View Detailed Seat Matrix →</a>
    </div>
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title"><i data-lucide="trending-up" width="18" height="18"></i> Previous Year Cutoffs</h3></div>
      <div class="cw-form-row" style="margin-bottom:16px">
        <label>Institute<select><option>NIT Trichy</option></select></label>
        <label>Branch<select><option>CSE</option></select></label>
        <label>Category<select><option>CIWG</option></select></label>
        <label>View<select><option>Opening Rank</option></select></label>
      </div>
      <div class="cw-chart">
        <div class="cw-chart-bars">
          ${[{y:'2022',v:18450,h:92},{y:'2023',v:15320,h:76},{y:'2024',v:12850,h:64},{y:'2025',v:11280,h:56},{y:'2026',v:9650,h:48}].map(b=>`
          <div class="cw-bar-col">
            <div class="cw-bar-val">${b.v.toLocaleString()}</div>
            <div class="cw-bar" style="height:${b.h}px;background:var(--primary)"></div>
            <div class="cw-bar-label">${b.y}</div>
          </div>`).join('')}
        </div>
      </div>
      <a class="cw-link" style="display:block;text-align:center;margin-top:12px">View All Cutoffs →</a>
    </div>
  </div>
  <div class="cw-card" style="margin-top:24px">
    <h3 class="cw-card-title"><i data-lucide="list-ordered" width="18" height="18"></i> CIWG Admission Process</h3>
    <div class="cw-steps">
      ${['Online Registration','Document Upload & Verification','Seat Matrix Publication','Choice Filling','Seat Allotment','Institute Reporting'].map((s,i)=>`
      <div class="cw-step"><div class="cw-step-num">${i+1}</div><div class="cw-step-label">${s}</div></div>
      ${i<5?'<div class="cw-step-line"></div>':''}`).join('')}
    </div>
  </div>
  <div class="cw-card cw-cta-card" style="margin-top:24px">
    <div><h3 style="margin-bottom:4px">Need Expert Guidance?</h3><p>Get complete assistance for CIWG admission from our expert counsellors.</p></div>
    <button class="cw-btn-primary">Book Free Counselling →</button>
  </div>`;
}

function eligibilityHTML() {
  return `<div class="ciwg-grid-2">
    <div>
      <div class="cw-card">
        <h3 class="cw-card-title"><i data-lucide="shield-check" width="18" height="18"></i> Eligibility Checker</h3>
        <p class="cw-subtitle">Fill in your details to check your eligibility for CIWG Admissions.</p>
        <div class="cw-form-row">
          <label>Country of Employment<select><option>🇦🇪 United Arab Emirates</option><option>🇸🇦 Saudi Arabia</option><option>🇰🇼 Kuwait</option></select></label>
          <label>Employment Sector<select><option>Private Sector</option><option>Government</option></select></label>
          <label>Emirate / State<select><option>Dubai</option><option>Abu Dhabi</option></select></label>
        </div>
        <div class="cw-form-row">
          <label>Type of Employment<select><option>Full-Time</option><option>Part-Time</option></select></label>
          <label>Employment Duration<select><option>2+ Years</option><option>3+ Years</option></select></label>
          <button class="cw-btn-primary" style="align-self:flex-end">Check Eligibility</button>
        </div>
      </div>
      <div class="cw-card" style="margin-top:20px">
        <h3 class="cw-card-title">CIWG Eligibility Criteria</h3>
        <p class="cw-subtitle">You must satisfy all the following conditions:</p>
        <div class="cw-criteria-list">
          ${['Your parent/guardian must be an Indian worker employed in the Gulf country.','Your parent/guardian must have a full-time employment.','Your parent/guardian must have a minimum work experience of 2 years in the Gulf country.','You must have passed Class 12 or equivalent examination.','You must have appeared for JEE (Main) or JEE (Advanced).','You must not have studied in India for more than 2 years in the last 3 years.'].map((c,i)=>`
          <div class="cw-criteria-item"><div class="cw-criteria-num">${i+1}</div><span>${c}</span></div>`).join('')}
        </div>
        <a class="cw-link" style="margin-top:16px;display:inline-flex;align-items:center;gap:6px"><i data-lucide="download" width="14" height="14"></i> View Official CIWG Brochure →</a>
      </div>
    </div>
    <div>
      <div class="cw-card cw-result-card">
        <div class="cw-result-icon">✅</div>
        <div class="cw-result-label">Congratulations!</div>
        <h3>You are Eligible for CIWG 2027 Admissions</h3>
        <p>Based on the details you provided, you meet the eligibility criteria for the CIWG scheme.</p>
        <div class="cw-whats-next">
          <strong>What's Next?</strong>
          <ul><li>🟢 Check participating institutes and seat matrix</li><li>🟢 Review previous year cutoffs</li><li>🟢 Start your application process</li></ul>
        </div>
        <button class="cw-btn-outline">View How to Apply →</button>
      </div>
      <div class="cw-card" style="margin-top:20px">
        <div class="cw-card-header"><h3 class="cw-card-title">Required Documents</h3></div>
        <p class="cw-subtitle">Keep the following documents ready while applying.</p>
        <div class="cw-doc-grid">
          ${['Passport','Parent\'s Employment Proof','Salary Certificate','Relationship Proof','Class 10 Marksheet','Class 12 Marksheet','JEE Score Card','Passport Size Photo'].map(d=>`
          <div class="cw-doc-item"><i data-lucide="file-text" width="16" height="16"></i><span>${d}</span><small class="cw-mandatory">Mandatory</small></div>`).join('')}
        </div>
        <a class="cw-link" style="display:block;text-align:center;margin-top:14px">View All Documents →</a>
      </div>
    </div>
  </div>
  <div class="cw-card" style="margin-top:24px">
    <h3 class="cw-card-title">Not Eligible?</h3>
    <p class="cw-subtitle">Don't worry! You can still explore other admission options.</p>
    <div class="ciwg-grid-3" style="margin-top:16px">
      <a href="#/dasa" class="cw-alt-card"><div class="cw-alt-icon" style="background:#FEF3C7"><i data-lucide="file-badge" width="20" height="20" style="color:#D97706"></i></div><div><strong>DASA Admissions</strong><span>For NRI, OCI, PIO Students</span></div><i data-lucide="arrow-right" width="16" height="16"></i></a>
      <a href="#/colleges" class="cw-alt-card"><div class="cw-alt-icon" style="background:#D1FAE5"><i data-lucide="building-2" width="20" height="20" style="color:#059669"></i></div><div><strong>NRI Quota Colleges</strong><span>State-wise NRI Quota</span></div><i data-lucide="arrow-right" width="16" height="16"></i></a>
      <a class="cw-alt-card"><div class="cw-alt-icon" style="background:#DBEAFE"><i data-lucide="graduation-cap" width="20" height="20" style="color:#2563EB"></i></div><div><strong>Private Universities</strong><span>Explore Top Private Universities</span></div><i data-lucide="arrow-right" width="16" height="16"></i></a>
    </div>
  </div>`;
}

function countriesHTML() {
  const countries = [
    {flag:'🇦🇪',name:'United Arab Emirates (UAE)',inst:'62+',seats:'1200+'},
    {flag:'🇸🇦',name:'Saudi Arabia (KSA)',inst:'60+',seats:'1100+'},
    {flag:'🇰🇼',name:'Kuwait',inst:'45+',seats:'700+'},
    {flag:'🇶🇦',name:'Qatar',inst:'40+',seats:'600+'},
    {flag:'🇧🇭',name:'Bahrain',inst:'35+',seats:'500+'},
    {flag:'🇴🇲',name:'Oman',inst:'40+',seats:'500+'},
    {flag:'🇸🇬',name:'Singapore',inst:'60+',seats:'1400+'},
  ];
  return `<div class="ciwg-grid-2">
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title">Participating Countries</h3></div>
      <p class="cw-subtitle">CIWG is open to the following Gulf countries and Singapore.</p>
      <div class="cw-countries-grid">${countries.map(c=>`
        <div class="cw-country-detail-card">
          <span class="cw-flag-lg">${c.flag}</span>
          <strong>${c.name}</strong>
          <div class="cw-country-stats"><span>Institutes <strong>${c.inst}</strong></span><span>Seats <strong>${c.seats}</strong></span></div>
        </div>`).join('')}</div>
      <a class="cw-link" style="display:block;text-align:center;margin-top:14px">View Complete Seat Matrix →</a>
    </div>
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title">Compare Countries</h3><button class="cw-btn-outline"><i data-lucide="settings" width="14" height="14"></i> Customize View</button></div>
      <p class="cw-subtitle">Compare seats, institutes and more.</p>
      <table class="cw-table"><thead><tr><th>Country</th><th>Institutes</th><th>Total Seats</th><th>Popular Courses</th><th>Avg Cutoff (CSE)</th></tr></thead>
        <tbody>${countries.map(c=>`<tr><td>${c.flag} ${c.name.split('(')[0].trim()}</td><td>${c.inst}</td><td>${c.seats}</td><td>CSE, ECE, ME, CE</td><td>${(75000+Math.floor(Math.random()*20000)).toLocaleString()}</td></tr>`).join('')}</tbody></table>
      <a class="cw-link" style="display:block;text-align:center;margin-top:14px">View Detailed Comparison →</a>
    </div>
  </div>`;
}

function seatMatrixHTML() {
  const rows = [
    ['NIT Trichy','NIT','Computer Science & Engineering',180,8,8,6,6,4,4,4,40,'22.22%'],
    ['NIT Surathkal','NIT','Computer Science & Engineering',180,8,8,6,6,4,4,4,40,'22.22%'],
    ['NIT Warangal','NIT','Electrical Engineering',120,6,5,4,4,3,3,3,28,'23.33%'],
    ['IIIT Hyderabad','IIIT','Computer Science & Engineering',120,6,5,4,4,3,3,3,28,'23.33%'],
    ['MNNIT Allahabad','NIT','Mechanical Engineering',90,4,4,3,3,2,2,2,20,'22.22%'],
    ['NIT Calicut','NIT','Electronics & Commn. Engg.',90,4,4,3,3,2,2,2,20,'22.22%'],
    ['IIIT Allahabad','IIIT','Information Technology',90,4,4,3,3,2,2,2,20,'22.22%'],
  ];
  const flags = ['🇦🇪','🇸🇦','🇰🇼','🇶🇦','🇧🇭','🇴🇲','🇸🇬'];
  const cNames = ['UAE','Saudi Arabia','Kuwait','Qatar','Bahrain','Oman','Singapore'];
  return `
  <div class="cw-card" style="margin-bottom:20px">
    <div class="cw-form-row">
      <label>Institute Type<select><option>All Institute Types</option><option>NIT</option><option>IIIT</option><option>GFTI</option></select></label>
      <label>Institute<select><option>All Institutes</option></select></label>
      <label>Branch<select><option>All Branches</option><option>CSE</option><option>ECE</option></select></label>
      <label>Country<select><option>All Countries</option></select></label>
      <label>Academic Program<select><option>All Programs</option></select></label>
      <button class="cw-btn-outline" style="align-self:flex-end"><i data-lucide="rotate-ccw" width="14" height="14"></i> Reset Filters</button>
      <button class="cw-btn-primary" style="align-self:flex-end">Apply Filters</button>
    </div>
  </div>
  <div class="cw-card">
    <div class="cw-card-header">
      <h3 class="cw-card-title">Seat Matrix Details</h3>
      <div style="display:flex;gap:8px">
        <button class="cw-btn-outline"><i data-lucide="file-text" width="14" height="14"></i> Export PDF</button>
        <button class="cw-btn-outline"><i data-lucide="table" width="14" height="14"></i> Export Excel</button>
        <button class="cw-btn-outline"><i data-lucide="settings" width="14" height="14"></i> Customize Columns</button>
      </div>
    </div>
    <p class="cw-subtitle">Total seats available under CIWG quota for the selected filters.</p>
    <div style="overflow-x:auto">
    <table class="cw-table cw-table-sm">
      <thead><tr><th>Institute</th><th>Institute Type</th><th>Branch</th><th>Total Intake</th>
      ${cNames.map((c,i)=>`<th><span class="cw-th-flag">${flags[i]}</span> ${c}</th>`).join('')}
      <th>Total CIWG Seats</th><th>% of Intake</th></tr></thead>
      <tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${i===r.length-1?' class="cw-highlight"':''}>${c}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
    </div>
    <div class="cw-pagination">
      <span>Showing 1 to 7 of 120 entries</span>
      <div class="cw-page-nums">
        <span class="cw-page-num active">1</span><span class="cw-page-num">2</span><span class="cw-page-num">3</span><span class="cw-page-num">4</span><span class="cw-page-num">5</span><span>...</span><span class="cw-page-num">18</span><span class="cw-page-num">></span>
      </div>
    </div>
  </div>
  <div class="ciwg-grid-3" style="margin-top:24px">
    <div class="cw-card cw-info-card"><div class="cw-info-icon"><i data-lucide="info" width="20" height="20"></i></div><strong>Understanding Seat Matrix</strong><p>CIWG seats are distributed among eligible countries.</p><a class="cw-link">Learn More →</a></div>
    <div class="cw-card cw-info-card"><div class="cw-info-icon"><i data-lucide="search" width="20" height="20"></i></div><strong>Want Personalized College List?</strong><p>Get a list of best colleges based on your rank and preferences.</p><a class="cw-link">Try College Predictor →</a></div>
    <div class="cw-card cw-info-card"><div class="cw-info-icon"><i data-lucide="headphones" width="20" height="20"></i></div><strong>Need Help Understanding?</strong><p>Talk to our expert counsellors for guidance.</p><a class="cw-link">Book Free Counselling →</a></div>
  </div>`;
}

function cutoffsHTML() {
  return `
  <div class="cw-card" style="margin-bottom:20px">
    <div class="cw-form-row">
      <label>Select Institute<select><option>NIT Trichy</option><option>NIT Surathkal</option></select></label>
      <label>Select Branch<select><option>Computer Science & Engineering</option><option>ECE</option></select></label>
      <label>Select Country<select><option>🇦🇪 United Arab Emirates (UAE)</option></select></label>
      <label>Select Quota<select><option>CIWG</option></select></label>
      <label>Select Year Range<select><option>2022 - 2026</option></select></label>
      <button class="cw-btn-outline" style="align-self:flex-end"><i data-lucide="rotate-ccw" width="14" height="14"></i> Reset Filters</button>
      <button class="cw-btn-primary" style="align-self:flex-end">Apply Filters</button>
    </div>
  </div>
  <div class="ciwg-grid-3">
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title">Cutoff Trend (Opening Rank) - CSE</h3><span class="cw-badge">Opening Rank</span></div>
      <div class="cw-chart" style="height:180px">
        <div class="cw-chart-bars" style="align-items:flex-end;height:150px">
          ${[{y:'2022',v:9850,h:40},{y:'2023',v:8950,h:50},{y:'2024',v:9100,h:48},{y:'2025',v:10250,h:35},{y:'2026',v:9650,h:42}].map((b,i)=>`
          <div class="cw-bar-col"><div class="cw-bar-val" style="font-size:10px">${b.v.toLocaleString()}</div><div class="cw-bar" style="height:${b.h*2}px;background:${['var(--primary)','#7C6BFF','#10B981','#F59E0B','#EF4444'][i]}"></div><div class="cw-bar-label">${b.y}</div></div>`).join('')}
        </div>
      </div>
    </div>
    <div class="cw-card">
      <h3 class="cw-card-title">Cutoff Summary (2026)</h3>
      <div class="cw-summary-grid">
        <div class="cw-summary-item"><span>Opening Rank</span><strong class="cw-big-num">9,650</strong></div>
        <div class="cw-summary-item"><span>Difference</span><strong class="cw-big-num" style="color:var(--primary)">3,330</strong></div>
        <div class="cw-summary-item"><span>Closing Rank</span><strong class="cw-big-num">12,980</strong></div>
        <div class="cw-summary-item"><span>Seats Allotted</span><strong class="cw-big-num" style="color:var(--primary)">40</strong></div>
      </div>
      <div class="cw-trend-badge"><i data-lucide="trending-up" width="14" height="14"></i> Better than 2025</div>
    </div>
    <div class="cw-card">
      <h3 class="cw-card-title">Top Countries (For CSE - 2026)</h3>
      <div class="cw-rank-list">
        ${[['🇦🇪 UAE','9,650'],['🇸🇦 Saudi Arabia','11,230'],['🇰🇼 Kuwait','12,140'],['🇶🇦 Qatar','13,050'],['🇧🇭 Bahrain','14,230'],['🇴🇲 Oman','15,480'],['🇸🇬 Singapore','16,720']].map(r=>`
        <div class="cw-rank-row"><span>${r[0]}</span><strong>${r[1]}</strong></div>`).join('')}
      </div>
      <a class="cw-link" style="margin-top:12px;display:block">View All Countries →</a>
    </div>
  </div>
  <div class="ciwg-grid-2" style="margin-top:24px">
    <div class="cw-card">
      <div class="cw-card-header"><h3 class="cw-card-title">Previous Year Cutoffs (Opening Rank)</h3>
        <div style="display:flex;gap:8px"><button class="cw-btn-outline"><i data-lucide="file-text" width="14" height="14"></i> Export PDF</button><button class="cw-btn-outline"><i data-lucide="table" width="14" height="14"></i> Export Excel</button></div>
      </div>
      <table class="cw-table"><thead><tr><th>Year</th><th>UAE</th><th>Saudi Arabia</th><th>Kuwait</th><th>Qatar</th><th>Bahrain</th><th>Oman</th><th>Singapore</th></tr></thead>
        <tbody>
          <tr><td>2026 <span class="cw-badge-new">New</span></td><td>9,650</td><td>11,230</td><td>12,140</td><td>13,050</td><td>14,230</td><td>15,480</td><td>16,720</td></tr>
          <tr><td>2025</td><td>10,250</td><td>12,450</td><td>13,750</td><td>14,800</td><td>15,950</td><td>17,300</td><td>18,450</td></tr>
          <tr><td>2024</td><td>9,100</td><td>11,850</td><td>12,950</td><td>13,900</td><td>14,850</td><td>16,100</td><td>17,250</td></tr>
          <tr><td>2023</td><td>8,950</td><td>12,350</td><td>13,200</td><td>13,250</td><td>14,300</td><td>15,450</td><td>16,800</td></tr>
          <tr><td>2022</td><td>9,850</td><td>12,250</td><td>13,200</td><td>14,100</td><td>15,200</td><td>16,450</td><td>17,900</td></tr>
        </tbody></table>
      <a class="cw-link" style="display:block;text-align:center;margin-top:14px">View Complete Cutoff Data →</a>
    </div>
    <div class="cw-card">
      <h3 class="cw-card-title">Cutoff Insights</h3>
      <div class="cw-insights">
        <div class="cw-insight"><div class="cw-insight-icon" style="color:var(--error)"><i data-lucide="trending-up" width="18" height="18"></i></div><div><strong>Rising Competition</strong><p>Opening ranks have improved in 3 out of last 5 years.</p></div></div>
        <div class="cw-insight"><div class="cw-insight-icon" style="color:var(--success)"><i data-lucide="star" width="18" height="18"></i></div><div><strong>Best Opportunity</strong><p>Bahrain shows most competitive cutoffs for CSE.</p></div></div>
        <div class="cw-insight"><div class="cw-insight-icon" style="color:var(--primary)"><i data-lucide="award" width="18" height="18"></i></div><div><strong>Top Performer</strong><p>UAE has the best cutoffs among all countries.</p></div></div>
      </div>
      <a class="cw-link" style="display:block;text-align:center;margin-top:14px">View Detailed Insights →</a>
    </div>
  </div>`;
}

function howToApplyHTML() {
  return `<div class="cw-card">
    <h3 class="cw-card-title"><i data-lucide="file-text" width="18" height="18"></i> Application Process</h3>
    <p class="cw-subtitle">Follow these steps to apply for CIWG 2027 admissions.</p>
    <div class="cw-timeline">
      ${[
        {step:1,title:'Online Registration',date:'1 Jan - 31 Mar 2027',desc:'Create your CSAB account and select CIWG quota during registration.',status:'upcoming'},
        {step:2,title:'Document Upload & Verification',date:'1 Jan - 5 Apr 2027',desc:'Upload all required documents including passport, employment proof, JEE score card, marksheets.',status:'upcoming'},
        {step:3,title:'Seat Matrix Publication',date:'10 Apr 2027',desc:'CSAB publishes the official seat matrix with country-wise CIWG seat distribution.',status:'upcoming'},
        {step:4,title:'Choice Filling',date:'10 Apr - 20 Apr 2027',desc:'Fill your institute and branch preferences. You can modify choices until the deadline.',status:'upcoming'},
        {step:5,title:'Seat Allotment',date:'5 May 2027',desc:'Seats are allotted based on JEE rank, choices, and country-wise quotas.',status:'upcoming'},
        {step:6,title:'Fee Payment & Reporting',date:'6 May - 10 May 2027',desc:'Pay the seat acceptance fee and report to the allotted institute with original documents.',status:'upcoming'},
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
          <tr><td>Seat Matrix Publication</td><td>10 April 2027</td></tr>
          <tr><td>Choice Filling Window</td><td>10 - 20 April 2027</td></tr>
          <tr><td>Seat Allotment Result</td><td>5 May 2027</td></tr>
          <tr><td>Fee Payment Deadline</td><td>10 May 2027</td></tr>
          <tr><td>Institute Reporting</td><td>15 May 2027</td></tr>
        </tbody></table>
    </div>
    <div class="cw-card">
      <h3 class="cw-card-title">Application Tips</h3>
      <div class="cw-tips">
        ${['Keep all documents scanned and ready before registration opens.','Fill maximum choices during choice filling for better chances.','Check country-wise cutoff trends before finalizing preferences.','Apply early — don\'t wait for the last date.','Join LMSDoors CIWG community for real-time updates.','Book a counselling session for personalized guidance.'].map(t=>`
        <div class="cw-tip-item"><i data-lucide="lightbulb" width="16" height="16" style="color:var(--warning);flex-shrink:0"></i><span>${t}</span></div>`).join('')}
      </div>
      <button class="cw-btn-primary" style="margin-top:16px;width:100%">Start Your Application →</button>
    </div>
  </div>`;
}

function faqsHTML() {
  const faqs = [
    {cat:'General',q:'What is the CIWG scheme?',a:'CIWG (Children of Indian Workers in Gulf countries) is a special admission quota for children of Indian workers employed in Gulf countries and Singapore. It provides reserved seats in NITs, IIITs, and GFTIs across India.'},
    {cat:'General',q:'Which countries are eligible under CIWG?',a:'Seven countries are eligible: United Arab Emirates (UAE), Saudi Arabia (KSA), Kuwait, Qatar, Bahrain, Oman, and Singapore.'},
    {cat:'Eligibility',q:'What is the minimum employment duration required?',a:'Your parent/guardian must have a minimum of 2 years of continuous full-time employment in one of the eligible Gulf countries or Singapore.'},
    {cat:'Eligibility',q:'Is JEE score mandatory for CIWG admission?',a:'Yes, you must have a valid JEE Main or JEE Advanced score. The seat allotment is based on your JEE rank.'},
    {cat:'Eligibility',q:'Can I apply if my parent recently started working in a Gulf country?',a:'No, the minimum employment duration is 2 years. Your parent must have been employed for at least 2 continuous years at the time of application.'},
    {cat:'Documents',q:'What documents are required for CIWG application?',a:'Required documents include: Passport, Parent\'s Employment Proof, Salary Certificate, Relationship Proof, Class 10 & 12 Marksheets, JEE Score Card, and Passport Size Photo.'},
    {cat:'Documents',q:'Do I need to get documents attested?',a:'Some documents may need to be attested by the Indian Embassy in your country. Check the official CSAB guidelines for specific attestation requirements.'},
    {cat:'Application',q:'How many choices can I fill during choice filling?',a:'You can fill as many choices as you want. There is no upper limit. It is recommended to fill maximum choices to improve your chances of getting a seat.'},
    {cat:'Seat Allotment',q:'How are CIWG seats distributed among countries?',a:'CIWG seats are distributed proportionally based on the number of Indian workers in each eligible country. UAE and Saudi Arabia typically get the most seats.'},
    {cat:'Seat Allotment',q:'What happens if I don\'t get a seat in the first round?',a:'CSAB conducts multiple rounds of counselling. If you don\'t get a seat in Round 1, you automatically participate in subsequent rounds with your existing choices.'},
  ];
  return `<div class="cw-card">
    <h3 class="cw-card-title"><i data-lucide="help-circle" width="18" height="18"></i> Frequently Asked Questions</h3>
    <p class="cw-subtitle">Find answers to common questions about CIWG admissions.</p>
    <div class="cw-faq-list" id="ciwgFaqList">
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

function getTabContent() {
  switch (activeTab) {
    case 'overview': return overviewHTML();
    case 'eligibility': return eligibilityHTML();
    case 'countries': return countriesHTML();
    case 'seat-matrix': return seatMatrixHTML();
    case 'cutoffs': return cutoffsHTML();
    case 'how-to-apply': return howToApplyHTML();
    case 'faqs': return faqsHTML();
    case 'fee-calculator':
      return `<div class="cw-card">
        <h3 class="cw-card-title"><i data-lucide="calculator" width="18" height="18"></i> CIWG Fee Calculator</h3>
        <p class="cw-subtitle">Compare CIWG fees for your chosen institute.</p>
        <div class="cw-form-row" style="margin-bottom: 24px;">
          <label>Select Institute
            <select id="ciwgFeeCollege" class="select">
              <option value="all">All Institutes</option>
              ${COLLEGES.map(c => `<option value="${c.id}">${c.name}</option>`).join('')}
            </select>
          </label>
        </div>
        <div class="cw-success-banner" style="margin-bottom:20px;">
          <i data-lucide="info" width="20" height="20"></i>
          <div><strong>CIWG Fee Advantage</strong><br><span>Under CIWG quota, tuition fee is highly subsidized at ₹1,25,000 per year compared to $4,000-$8,000 under DASA.</span></div>
        </div>
        <div style="overflow-x:auto;">
          <table class="cw-table" id="ciwgFeeTable">
            <thead>
              <tr>
                <th>Institute</th>
                <th>Tuition Fee (₹/year)</th>
                <th>Hostel Fee (₹/year)</th>
                <th>Mess Fee (₹/year)</th>
                <th>Total CIWG Fee (₹/year)</th>
              </tr>
            </thead>
            <tbody>
              ${COLLEGES.map(c => `
                <tr class="fee-row" data-college="${c.id}">
                  <td><strong>${c.name}</strong></td>
                  <td>₹${(c.feeCiwg?.tuition || 0).toLocaleString()}</td>
                  <td>₹${(c.feeCiwg?.hostel || 0).toLocaleString()}</td>
                  <td>₹${(c.feeCiwg?.mess || 0).toLocaleString()}</td>
                  <td class="cw-highlight"><strong>₹${((c.feeCiwg?.tuition || 0) + (c.feeCiwg?.hostel || 0) + (c.feeCiwg?.mess || 0)).toLocaleString()}</strong></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
    case 'simulator':
      return `<div class="cw-card" style="margin-bottom:24px">
        <h3 class="cw-card-title"><i data-lucide="laptop" width="18" height="18"></i> CIWG College Simulator</h3>
        <p class="cw-subtitle">Predict your chances for NITs/IIITs under CIWG quota.</p>
        <div class="cw-form-row">
          <label>JEE Main Rank<input type="number" id="simRank" class="input" placeholder="e.g. 15000"></label>
          <label>Country
            <select id="simCountry" class="select">
              ${GULF_COUNTRIES.map(c => `<option value="${c}">${c}</option>`).join('')}
            </select>
          </label>
          <label>Category
            <select id="simCategory" class="select">
              <option value="GEN">General</option>
              <option value="OBC">OBC-NCL</option>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
            </select>
          </label>
        </div>
        <div class="cw-form-row" style="margin-top:16px">
          <label>Preferred Branch
            <select id="simBranch" class="select">
              <option value="">Any Branch</option>
              <option value="CSE">Computer Science</option>
              <option value="ECE">Electronics</option>
              <option value="ME">Mechanical</option>
            </select>
          </label>
          <label>Preferred State
            <select id="simState" class="select">
              <option value="">Any State</option>
              <option value="Tamil Nadu">Tamil Nadu</option>
              <option value="Karnataka">Karnataka</option>
              <option value="Telangana">Telangana</option>
            </select>
          </label>
          <button id="simRunBtn" class="cw-btn-primary" style="align-self:flex-end">Run Simulator</button>
        </div>
      </div>
      <div id="simResults"></div>`;
    case 'timeline':
      const stages = getTimelineWithStatus();
      return `<div class="cw-card">
        <h3 class="cw-card-title"><i data-lucide="calendar" width="18" height="18"></i> Application Timeline</h3>
        <p class="cw-subtitle">Track important dates and deadlines for CIWG admission.</p>
        <div class="cw-timeline">
          ${stages.map((s, i) => `
            <div class="cw-tl-item" style="opacity: ${s.status === 'upcoming' ? '0.7' : '1'}">
              <div class="cw-tl-marker" style="background: ${s.status === 'completed' ? 'var(--success)' : (s.status === 'missed' ? 'var(--error)' : (s.status === 'current' ? 'var(--primary)' : 'var(--bg-tertiary)'))}; color: ${s.status === 'upcoming' ? 'var(--text-secondary)' : '#fff'}">
                ${i + 1}
              </div>
              <div class="cw-tl-content">
                <div class="cw-tl-header">
                  <strong>${s.title}</strong>
                  <div style="display:flex;gap:12px;align-items:center">
                    <span class="cw-tl-date">${s.date}</span>
                    ${s.status === 'current' ? '<span class="badge badge-primary"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:#fff;margin-right:6px;animation:pulse 2s infinite"></span>Active Now</span>' : ''}
                    ${s.status === 'completed' ? '<span class="badge badge-success">Completed</span>' : ''}
                    ${s.status === 'missed' ? '<span class="badge badge-warning">Missed</span>' : ''}
                  </div>
                </div>
                <p>${s.description}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>`;
    default: return overviewHTML();
  }
}

export function renderCIWG(param) {
  if (param) {
    activeTab = param;
  } else {
    activeTab = 'overview';
  }
  const tabLabels = {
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
    <div class="cw-breadcrumb"><a href="#/">Home</a> <span>›</span> <a href="#/ciwg">CIWG Admissions</a> <span>›</span> <span id="ciwgBreadcrumbTab">${tabLabels[activeTab] || 'Overview'}</span></div>
    ${heroHTML()}
    ${tabsHTML()}
    <div id="ciwgContent">${getTabContent()}</div>
  </div>`;
}

export function initCIWG(param) {
  if (param) {
    activeTab = param;
  }

  // Sync tab active states on load
  const activeTabEl = document.querySelector(`#ciwgTabs [data-tab="${activeTab}"]`);
  if (activeTabEl) {
    document.querySelectorAll('#ciwgTabs .ciwg-tab').forEach(t => t.classList.remove('active'));
    activeTabEl.classList.add('active');
    const content = document.getElementById('ciwgContent');
    if (content) {
      content.innerHTML = getTabContent();
      refreshIcons();
      bindFaqHandlers();
    }
  }

  // Tab switching via hash update & instant DOM content swap
  document.querySelectorAll('.ciwg-tab').forEach(tab => {
    makeClickable(tab, () => {
      const targetTab = tab.getAttribute('data-tab');
      activeTab = targetTab;
      document.querySelectorAll('#ciwgTabs .ciwg-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const content = document.getElementById('ciwgContent');
      if (content) {
        content.innerHTML = getTabContent();
        refreshIcons();
        bindFaqHandlers();
      }
      window.location.hash = `#/ciwg/${targetTab}`;
    });
  });
  bindFaqHandlers();

  // Event listeners for Simulator
  const simRunBtn = document.getElementById('simRunBtn');
  if (simRunBtn) {
    simRunBtn.addEventListener('click', () => {
      const rank = parseInt(document.getElementById('simRank').value);
      if (!rank) {
        alert('Please enter a valid rank');
        return;
      }
      
      const country = document.getElementById('simCountry').value;
      const category = document.getElementById('simCategory').value;
      const branch = document.getElementById('simBranch').value;
      const state = document.getElementById('simState').value;
      
      const predictions = predictColleges(rank, 'CIWG', country, category);
      
      let resultsHTML = '';
      if (predictions.safe.length === 0 && predictions.moderate.length === 0 && predictions.dream.length === 0) {
        resultsHTML = '<div class="cw-card"><div class="cw-success-banner" style="background:var(--error-50);border-color:var(--error-200);color:var(--error)">No colleges found for this rank in CIWG quota.</div></div>';
      } else {
        const renderGroup = (title, items, badgeClass) => {
          if (!items || items.length === 0) return '';
          
          let filtered = items;
          if (branch) filtered = filtered.filter(i => i.branch === branch);
          if (state) filtered = filtered.filter(i => {
             const col = COLLEGES.find(c => c.name === i.college);
             return col && col.state === state;
          });
          
          if (filtered.length === 0) return '';
          
          return `<div class="cw-card" style="margin-bottom:20px">
            <h3 class="cw-card-title">${title} <span class="badge ${badgeClass}">${filtered.length} Options</span></h3>
            <div style="overflow-x:auto;">
              <table class="cw-table">
                <thead><tr><th>Institute</th><th>Branch</th><th>Last Year Closing Rank</th></tr></thead>
                <tbody>
                  ${filtered.map(item => `<tr>
                    <td><strong>${item.college}</strong></td>
                    <td>${item.branch}</td>
                    <td>${item.cutoffRank}</td>
                  </tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>`;
        };
        
        resultsHTML += renderGroup('Safe Colleges (High Chances)', predictions.safe, 'badge-success');
        resultsHTML += renderGroup('Moderate Colleges (50-50 Chances)', predictions.moderate, 'badge-primary');
        resultsHTML += renderGroup('Dream Colleges (Low Chances)', predictions.dream, 'badge-warning');
        
        if (resultsHTML === '') {
          resultsHTML = '<div class="cw-card"><p>No colleges found matching the selected branch/state filters.</p></div>';
        }
      }
      
      document.getElementById('simResults').innerHTML = resultsHTML;
      refreshIcons();
    });
  }

  // Event listener for Fee Calculator
  const ciwgFeeCollege = document.getElementById('ciwgFeeCollege');
  if (ciwgFeeCollege) {
    ciwgFeeCollege.addEventListener('change', (e) => {
      const val = e.target.value;
      document.querySelectorAll('.fee-row').forEach(row => {
        if (val === 'all' || row.dataset.college === val) {
          row.style.display = '';
        } else {
          row.style.display = 'none';
        }
      });
    });
  }
}

function bindFaqHandlers() {
  document.querySelectorAll('.cw-faq-item').forEach(item => {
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
