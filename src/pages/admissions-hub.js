import { refreshIcons } from '../services/ui-utils.js';

// Admissions Hub Page
export function renderAdmissionsHub() {
  return `
  <div class="admissions-hub-page">
    <div class="hero animate-fadeIn" style="text-align:center">
      <div class="hero-blob hero-blob-1"></div><div class="hero-blob hero-blob-2"></div><div class="hero-grid"></div>
      <div class="hero-content">
        <h1>Admissions Guide</h1>
        <p>Complete guide for NRI, PIO, OCI & foreign students seeking admission to Indian engineering colleges</p>
      </div>
    </div>
    <div class="grid grid-3" style="margin-bottom:48px">
      <a href="#/dasa" class="card card-hover-lift animate-fadeInUp stagger-1" style="text-align:center;padding:40px 24px">
        <div style="font-size:48px;margin-bottom:16px">🌏</div>
        <h3 style="margin-bottom:8px">DASA</h3>
        <p style="font-size:var(--text-sm)">Direct Admission of Students Abroad — For foreign nationals, PIOs, and OCIs seeking B.Tech admissions in NITs, IIITs, and CFTIs.</p>
        <div style="display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap">
          <span class="badge badge-primary">40+ Colleges</span>
          <span class="badge badge-success">SAT/JEE Based</span>
        </div>
        <button class="btn btn-primary btn-sm" style="margin-top:16px">Learn More →</button>
      </a>
      <a href="#/ciwg" class="card card-hover-lift animate-fadeInUp stagger-2" style="text-align:center;padding:40px 24px">
        <div style="font-size:48px;margin-bottom:16px">🏗️</div>
        <h3 style="margin-bottom:8px">CIWG</h3>
        <p style="font-size:var(--text-sm)">Children of Indian Workers in Gulf — Special admission category for children of Indians employed in Gulf and Southeast Asian countries.</p>
        <div style="display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap">
          <span class="badge badge-info">Gulf Countries</span>
          <span class="badge badge-success">Lower Fees</span>
        </div>
        <button class="btn btn-primary btn-sm" style="margin-top:16px">Learn More →</button>
      </a>
      <a href="#/admissions" class="card card-hover-lift animate-fadeInUp stagger-3" style="text-align:center;padding:40px 24px">
        <div style="font-size:48px;margin-bottom:16px">🎓</div>
        <h3 style="margin-bottom:8px">NRI Quota</h3>
        <p style="font-size:var(--text-sm)">NRI admission quota in Indian private and deemed universities. Available in top colleges like VIT, SRM, Manipal, and more.</p>
        <div style="display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap">
          <span class="badge badge-warning">Private Colleges</span>
          <span class="badge badge-primary">Direct Admission</span>
        </div>
        <button class="btn btn-primary btn-sm" style="margin-top:16px">Learn More →</button>
      </a>
    </div>
    <section class="section reveal">
      <h2 style="margin-bottom:24px">Quick Comparison</h2>
      <div class="data-table">
        <table>
          <thead><tr><th>Feature</th><th>DASA</th><th>CIWG</th><th>NRI Quota</th></tr></thead>
          <tbody>
            <tr><td><strong>Eligibility</strong></td><td>Foreign nationals, PIO, OCI</td><td>Children of Indian workers in Gulf</td><td>NRI / NRI-sponsored</td></tr>
            <tr><td><strong>Passport</strong></td><td>Foreign / Indian with OCI</td><td>Indian</td><td>Indian with NRI status</td></tr>
            <tr><td><strong>Exam Required</strong></td><td>SAT / JEE Main</td><td>JEE Main</td><td>Varies by college</td></tr>
            <tr><td><strong>Colleges</strong></td><td>NITs, IIITs, CFTIs (40+)</td><td>NITs, IIITs, CFTIs (40+)</td><td>Private universities</td></tr>
            <tr><td><strong>Tuition Fees</strong></td><td>$5,000 - $8,000/yr</td><td>₹1.5L - 3L/yr</td><td>₹3L - 15L/yr</td></tr>
            <tr><td><strong>Seat Count</strong></td><td>~15% supernumerary</td><td>Within DASA seats</td><td>College-specific</td></tr>
          </tbody>
        </table>
      </div>
    </section>
    <div class="cta-section reveal">
      <div class="hero-blob hero-blob-1"></div><div class="hero-grid"></div>
      <div style="position:relative;z-index:1">
        <h2>Need Expert Guidance?</h2>
        <p>Book a 1:1 counselling session with our DASA/CIWG admission experts</p>
        <a href="#/counselling" class="btn btn-lg" style="background:white;color:var(--primary);margin-top:16px">Book Counselling →</a>
      </div>
    </div>
  </div>`;
}

export function initAdmissionsHub() {
  refreshIcons();
}
