// Mock Tests Page
import { refreshIcons, makeClickable } from '../services/ui-utils.js';

export function renderMockTests() {
  const tests = [
    { name: 'JEE Main Full Test #1', type: 'full', questions: 90, duration: '3 hours', difficulty: 'Medium', diffColor: 'warning', score: '234/300', attempted: true },
    { name: 'JEE Main Full Test #2', type: 'full', questions: 90, duration: '3 hours', difficulty: 'Medium', diffColor: 'warning', score: null, attempted: false },
    { name: 'JEE Physics — Mechanics', type: 'chapter', questions: 30, duration: '45 min', difficulty: 'Easy', diffColor: 'success', score: '26/30', attempted: true },
    { name: 'JEE Chemistry — Organic', type: 'chapter', questions: 25, duration: '40 min', difficulty: 'Medium', diffColor: 'warning', score: null, attempted: false },
    { name: 'NEET Full Test #1', type: 'full', questions: 200, duration: '3.5 hours', difficulty: 'Hard', diffColor: 'error', score: null, attempted: false },
    { name: 'SAT Practice Test', type: 'topic', questions: 154, duration: '3 hours', difficulty: 'Medium', diffColor: 'warning', score: '1380/1600', attempted: true },
  ];
  return `
  <div class="mock-tests-page">
    <div class="page-header"><h1 class="page-title">Mock Tests</h1><p class="page-description">Practice with full-length and chapter-wise tests</p></div>
    <div class="tabs-pills" id="mockTestFilterTabs" style="margin-bottom:32px">
      <div class="tab active" data-filter="all">All Tests</div>
      <div class="tab" data-filter="full">Full Length</div>
      <div class="tab" data-filter="chapter">Chapter-wise</div>
      <div class="tab" data-filter="topic">Topic-wise</div>
    </div>
    <div id="testList">
      <div class="grid grid-2">
        ${tests.map((t, i) => `
          <div class="card card-hover-lift animate-fadeInUp stagger-${i+1} mock-test-card" data-type="${t.type}">
            <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:16px">
              <div>
                <h4>${t.name}</h4>
                <p style="font-size:var(--text-xs);color:var(--text-tertiary);margin-top:4px">${t.questions} questions · ${t.duration}</p>
              </div>
              <span class="badge badge-${t.diffColor}">${t.difficulty}</span>
            </div>
            ${t.attempted ? `<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px"><span class="badge badge-success">Score: ${t.score}</span></div>` : ''}
            <div style="display:flex;gap:8px">
              <button class="btn ${t.attempted ? 'btn-outline' : 'btn-primary'} btn-sm start-test-btn" style="flex:1">${t.attempted ? 'Retake Test' : 'Start Test'}</button>
              ${t.attempted ? '<button class="btn btn-secondary btn-sm">View Report</button>' : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
    <div id="testInterface" style="display:none">
      <div class="test-interface">
        <div class="test-question-area">
          <div style="display:flex;justify-content:space-between;margin-bottom:24px">
            <span class="badge badge-primary">Question 1 of 30</span>
            <span class="badge badge-neutral">Physics — Mechanics</span>
          </div>
          <div class="question-text"><strong>Q1.</strong> A particle moves in a straight line with uniform acceleration. Its velocity at time t = 0 is 5 m/s and at t = 4s is 13 m/s. Find the distance covered in this time.</div>
          <div class="question-options" style="margin-top:20px">
            <div class="question-option"><span class="question-option-letter">A</span><span>36 m</span></div>
            <div class="question-option"><span class="question-option-letter">B</span><span>32 m</span></div>
            <div class="question-option"><span class="question-option-letter">C</span><span>40 m</span></div>
            <div class="question-option"><span class="question-option-letter">D</span><span>28 m</span></div>
          </div>
          <div style="display:flex;gap:8px;margin-top:24px">
            <button class="btn btn-outline btn-sm">← Previous</button>
            <button class="btn btn-outline btn-sm" style="color:var(--warning)"><i data-lucide="flag" width="14" height="14"></i> Mark for Review</button>
            <button class="btn btn-primary btn-sm" style="margin-left:auto">Save & Next →</button>
          </div>
        </div>
        <div class="test-sidebar">
          <div class="test-timer">
            <p style="font-size:var(--text-xs);color:var(--text-tertiary);margin-bottom:4px">Time Remaining</p>
            <div class="test-timer-value" id="testTimer">02:58:30</div>
          </div>
          <h4 style="font-size:var(--text-sm);margin-bottom:12px">Question Palette</h4>
          <div class="question-palette">
            ${Array.from({length: 30}, (_, i) => `<button class="q-num ${i===0?'current':i<3?'answered':i===5?'flagged':''}">${i+1}</button>`).join('')}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;font-size:10px;color:var(--text-tertiary)">
            <span style="display:flex;align-items:center;gap:4px"><span style="width:10px;height:10px;border-radius:3px;background:var(--primary)"></span> Current</span>
            <span style="display:flex;align-items:center;gap:4px"><span style="width:10px;height:10px;border-radius:3px;background:var(--success-light);border:1px solid var(--success)"></span> Answered</span>
            <span style="display:flex;align-items:center;gap:4px"><span style="width:10px;height:10px;border-radius:3px;background:var(--warning-light);border:1px solid var(--warning)"></span> Flagged</span>
          </div>
          <button class="btn btn-primary btn-sm" style="width:100%;margin-top:16px">Submit Test</button>
        </div>
      </div>
    </div>
  </div>`;
}
export function initMockTests() {
  // Tab filtering logic
  document.querySelectorAll('#mockTestFilterTabs .tab').forEach(tab => {
    makeClickable(tab, () => {
      document.querySelectorAll('#mockTestFilterTabs .tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-filter');
      document.querySelectorAll('.mock-test-card').forEach(card => {
        if (filter === 'all' || card.getAttribute('data-type') === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  document.querySelectorAll('.start-test-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const list = document.getElementById('testList');
      const iface = document.getElementById('testInterface');
      if(list) list.style.display = 'none';
      if(iface) iface.style.display = 'block';
    });
  });
  document.querySelectorAll('.q-num').forEach(q => {
    q.addEventListener('click', () => {
      document.querySelectorAll('.q-num').forEach(n => n.classList.remove('current'));
      q.classList.add('current');
    });
  });
  document.querySelectorAll('.test-interface .question-option').forEach(opt => {
    makeClickable(opt, () => {
      document.querySelectorAll('.test-interface .question-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });
  
  refreshIcons();
}
