import { refreshIcons, showEmptyState } from '../services/ui-utils.js';

// Blog Page
export function renderBlog() {
  const posts = [
    { title:'JEE Main 2025: Complete Preparation Strategy', cat:'JEE', catColor:'primary', excerpt:'Everything you need to know to crack JEE Main with a top rank.', date:'Jan 20, 2025', readTime:'12 min' },
    { title:'DASA 2025: Everything You Need to Know', cat:'DASA', catColor:'info', excerpt:'Complete guide to DASA admission process, eligibility, and fee structure.', date:'Jan 15, 2025', readTime:'5 min' },
    { title:'Top 10 NITs for Computer Science', cat:'College Guide', catColor:'success', excerpt:'Ranking the best NITs for CSE based on placements, faculty, and infrastructure.', date:'Jan 10, 2025', readTime:'8 min' },
    { title:'NEET 2025: Biology Preparation Tips', cat:'NEET', catColor:'warning', excerpt:'Expert tips to score 360+ in NEET Biology section.', date:'Jan 8, 2025', readTime:'6 min' },
    { title:'CIWG vs DASA: Which Route to Choose?', cat:'Admissions', catColor:'error', excerpt:'Detailed comparison of CIWG and DASA for Gulf-based Indian students.', date:'Jan 5, 2025', readTime:'7 min' },
    { title:'SAT Math: 800 Score Strategy', cat:'SAT', catColor:'primary', excerpt:'Step-by-step strategy to achieve a perfect 800 in SAT Math.', date:'Dec 28, 2024', readTime:'10 min' },
  ];
  const gradients = ['linear-gradient(135deg,#6C4CF1,#9F7AFF)','linear-gradient(135deg,#3B82F6,#6C4CF1)','linear-gradient(135deg,#10B981,#3B82F6)','linear-gradient(135deg,#F59E0B,#EF4444)','linear-gradient(135deg,#EF4444,#EC4899)','linear-gradient(135deg,#8B5CF6,#EC4899)'];
  return `
  <div class="blog-page">
    <div class="page-header"><h1 class="page-title">Blog</h1><p class="page-description">Latest articles, guides, and preparation tips</p></div>
    <div style="display:flex;gap:8px;margin-bottom:32px;flex-wrap:wrap">
      <span class="chip active">All</span><span class="chip">JEE</span><span class="chip">NEET</span><span class="chip">DASA</span><span class="chip">CIWG</span><span class="chip">SAT</span><span class="chip">College Guides</span>
    </div>
    <div class="grid grid-3">
      ${posts.length === 0 ? showEmptyState('No blog posts available.') : posts.map((p,i)=>`
        <div class="blog-card animate-fadeInUp stagger-${i+1}" style="cursor:pointer" tabindex="0" role="link" aria-label="Read ${p.title}">
          <div class="blog-card-img" style="background:${gradients[i]}"><i data-lucide="pen-tool" width="32" height="32" style="color:rgba(255,255,255,0.5)"></i></div>
          <div class="blog-card-body">
            <span class="badge badge-${p.catColor}" style="margin-bottom:8px">${p.cat}</span>
            <h4>${p.title}</h4>
            <p>${p.excerpt}</p>
            <div class="blog-card-meta"><span>${p.date}</span><span>·</span><span>${p.readTime} read</span></div>
          </div>
        </div>
      `).join('')}
    </div>
  </div>`;
}

export function initBlog() {
  refreshIcons();
}
