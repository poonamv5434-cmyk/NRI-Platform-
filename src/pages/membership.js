import { refreshIcons, makeClickable } from '../services/ui-utils.js';

// Membership / Pricing Page
export function renderMembership() {
  return `
  <div class="membership-page">
    <div style="text-align:center;margin-bottom:48px">
      <h1 class="page-title">Choose Your Plan</h1>
      <p class="page-description" style="max-width:500px;margin:8px auto 24px">Unlock unlimited access to study resources, mock tests, and premium features</p>
      <div class="tabs-pills" style="margin:0 auto" id="pricingToggle">
        <div class="tab active" data-period="monthly" tabindex="0" role="tab" aria-selected="true">Monthly</div>
        <div class="tab" data-period="annual" tabindex="0" role="tab" aria-selected="false">Annual <span class="badge badge-success" style="margin-left:4px">Save 40%</span></div>
      </div>
    </div>
    <div class="grid grid-4" id="pricingCards">
      ${[
        { name:'Free', monthly:'₹0', annual:'₹0', period:'forever', features:['Basic notes access','5 flashcard decks','2 mock tests/month','Community access','Exam calendar'], disabled:['AI Tutor','College predictor','Priority support'], cta:'Get Started', style:'' },
        { name:'Premium', monthly:'₹499', annual:'₹299', period:'/mo', features:['All notes & resources','Unlimited flashcards','10 mock tests/month','Question bank access','Email support','Rank predictor'], disabled:['AI Tutor','1:1 Counselling'], cta:'Upgrade Now', style:'featured' },
        { name:'Pro', monthly:'₹999', annual:'₹599', period:'/mo', features:['Everything in Premium','AI Tutor access','College predictor','Study planner','Priority support','Formula sheets','PYQ solutions'], disabled:['1:1 Counselling'], cta:'Go Pro', style:'' },
        { name:'Elite', monthly:'₹1,999', annual:'₹1,199', period:'/mo', features:['Everything in Pro','1:1 Counselling session','Document review','Admission support','Dedicated mentor','Certificate courses','Guaranteed response in 2h'], disabled:[], cta:'Go Elite', style:'' },
      ].map(p => `
        <div class="pricing-card ${p.style}">
          <h4 style="color:var(--text-tertiary);font-size:var(--text-sm);margin-bottom:8px">${p.name}</h4>
          <div class="pricing-price"><span class="price-value" data-monthly="${p.monthly}" data-annual="${p.annual}">${p.monthly}</span><span>${p.period}</span></div>
          <ul class="pricing-features">
            ${p.features.map(f => `<li><i data-lucide="check" width="14" height="14"></i>${f}</li>`).join('')}
            ${p.disabled.map(f => `<li class="disabled"><i data-lucide="x" width="14" height="14"></i>${f}</li>`).join('')}
          </ul>
          <button class="btn ${p.style === 'featured' ? 'btn-primary' : 'btn-outline'}" style="width:100%">${p.cta}</button>
        </div>
      `).join('')}
    </div>
    <section class="section reveal" style="margin-top:64px">
      <h2 style="text-align:center;margin-bottom:24px">Frequently Asked Questions</h2>
      <div style="max-width:700px;margin:0 auto">
        ${[{q:'Can I cancel anytime?',a:'Yes, you can cancel your subscription at any time. You will retain access until the end of your billing period.'},{q:'Is there a student discount?',a:'Yes! Verify your student email to get an additional 20% off any plan.'},{q:'Do you offer refunds?',a:'We offer a 7-day money-back guarantee on all paid plans.'}].map((f,i) => `
          <div class="accordion-item" style="margin-bottom:8px">
            <button class="accordion-trigger" onclick="this.parentElement.classList.toggle('open')">${f.q}<i data-lucide="chevron-down" width="16" height="16"></i></button>
            <div class="accordion-content"><div class="accordion-body">${f.a}</div></div>
          </div>
        `).join('')}
      </div>
    </section>
  </div>`;
}

export function initMembership() {
  document.querySelectorAll('#pricingToggle .tab').forEach(tab => {
    makeClickable(tab, () => {
      document.querySelectorAll('#pricingToggle .tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const period = tab.getAttribute('data-period');
      document.querySelectorAll('.price-value').forEach(el => {
        el.textContent = el.getAttribute(`data-${period}`);
      });
    });
  });
  refreshIcons();
}
