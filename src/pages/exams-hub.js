// ============================================
// LMSDoors — Exams Hub (Premium)
// ============================================
import { refreshIcons, showEmptyState } from '../services/ui-utils.js';


const exams = [
  {id:'jee',name:'JEE Main & Advanced',icon:'⚛️',cat:'Engineering',desc:'Joint Entrance Exam for IITs, NITs',chapters:45,questions:'10K+',tests:250,color:'var(--primary)'},
  {id:'neet',name:'NEET UG',icon:'🧬',cat:'Medical',desc:'National medical entrance exam',chapters:38,questions:'8K+',tests:100,color:'#10B981'},
  {id:'bitsat',name:'BITSAT',icon:'🏛️',cat:'Engineering',desc:'BITS Pilani admission test',chapters:30,questions:'3K+',tests:50,color:'#3B82F6'},
  {id:'comedk',name:'COMEDK',icon:'🎯',cat:'Engineering',desc:'Karnataka private engineering',chapters:35,questions:'2K+',tests:30,color:'#F59E0B'},
  {id:'viteee',name:'VITEEE',icon:'📐',cat:'Engineering',desc:'VIT entrance exam',chapters:32,questions:'2K+',tests:25,color:'#EC4899'},
  {id:'kcet',name:'KCET',icon:'📋',cat:'Engineering',desc:'Karnataka common entrance',chapters:40,questions:'3K+',tests:35,color:'#8B5CF6'},
  {id:'mhtcet',name:'MHT CET',icon:'📊',cat:'Engineering',desc:'Maharashtra entrance test',chapters:35,questions:'2K+',tests:30,color:'#06B6D4'},
  {id:'wbjee',name:'WBJEE',icon:'🔬',cat:'Engineering',desc:'West Bengal joint exam',chapters:38,questions:'2K+',tests:25,color:'#14B8A6'},
  {id:'sat',name:'SAT',icon:'📝',cat:'International',desc:'US college admission test',chapters:4,questions:'5K+',tests:40,color:'#EF4444'},
  {id:'ap',name:'AP Exams',icon:'🎓',cat:'International',desc:'Advanced Placement exams',chapters:7,questions:'3K+',tests:30,color:'#D946EF'},
];

let filterCat = 'All';

export function renderExamsHub() {
  return `<div style="max-width:1200px;margin:0 auto">
    <div class="ciwg-hero">
      <div class="ciwg-hero-content">
        <h1 style="font-size:28px">Exams Hub</h1>
        <p>Comprehensive preparation for all major engineering, medical and international entrance exams.</p>
        <div class="ciwg-hero-stats" style="margin-top:20px">
          <div class="ciwg-stat-pill"><div><strong>12</strong><span>Exams</span></div></div>
          <div class="ciwg-stat-pill"><div><strong>50K+</strong><span>Questions</span></div></div>
          <div class="ciwg-stat-pill"><div><strong>500+</strong><span>Mock Tests</span></div></div>
          <div class="ciwg-stat-pill"><div><strong>1000+</strong><span>Chapters</span></div></div>
        </div>
      </div>
    </div>

    <!-- Filter Tabs -->
    <div style="display:flex;gap:8px;margin:24px 0 20px;flex-wrap:wrap" id="examFilters">
      ${['All','Engineering','Medical','International'].map(f=>`
        <button class="cw-btn-${filterCat===f?'primary':'outline'}" data-filter="${f}" style="font-size:12px;padding:7px 18px">${f}</button>`).join('')}
    </div>

    <!-- Exam Cards Grid -->
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:16px;margin-bottom:32px" id="examGrid">
      ${exams.length ? exams.map(e=>`
      <a href="#/exams/${e.id}" class="cw-card exam-card" data-cat="${e.cat}" style="text-decoration:none;color:inherit;padding:0;overflow:hidden;transition:all .2s">
        <div style="height:4px;background:${e.color}"></div>
        <div style="padding:20px">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
            <span style="font-size:28px">${e.icon}</span>
            <div>
              <strong style="font-size:15px;display:block">${e.name}</strong>
              <span style="font-size:11px;color:var(--text-tertiary)">${e.cat}</span>
            </div>
          </div>
          <p style="font-size:12px;color:var(--text-secondary);margin-bottom:14px;line-height:1.5">${e.desc}</p>
          <div style="display:flex;gap:12px;font-size:11px;color:var(--text-tertiary)">
            <span><strong style="color:var(--text-primary)">${e.chapters}</strong> Chapters</span>
            <span><strong style="color:var(--text-primary)">${e.questions}</strong> Questions</span>
            <span><strong style="color:var(--text-primary)">${e.tests}</strong> Tests</span>
          </div>
        </div>
      </a>`).join('') : showEmptyState('No exams found.')}
    </div>
  </div>`;
}

export function initExamsHub() {
  document.querySelectorAll('#examFilters button').forEach(btn => {
    btn.addEventListener('click', () => {
      filterCat = btn.getAttribute('data-filter');
      document.querySelectorAll('#examFilters button').forEach(b => {
        b.className = filterCat === b.getAttribute('data-filter') ? 'cw-btn-primary' : 'cw-btn-outline';
      });
      document.querySelectorAll('.exam-card').forEach(card => {
        const cat = card.getAttribute('data-cat');
        card.style.display = (filterCat === 'All' || cat === filterCat) ? '' : 'none';
      });
    });
  });

  refreshIcons();
}
