// ============================================
// LMSDoors — Study Materials: Question Bank
// SaveMyExams-inspired three-panel layout
// Browse view + Question-solving view
// ============================================
import { refreshIcons, makeClickable } from '../services/ui-utils.js';


// ---- Curriculum Data ----
const CURRICULUM = [
  { unit: 'Unit 1: Mechanics', topics: 3, questions: 38, chapters: [
    { name: 'Kinematics & Vectors', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 15, type: 'mcq' },
      { name: 'Numerical Problems', dot: 'blue', count: 8, type: 'num' },
      { name: 'Previous Year Questions', dot: 'orange', count: 6, type: 'pyq' },
    ]},
    { name: "Newton's Laws of Motion", topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 18, type: 'mcq' },
      { name: 'Numerical Problems', dot: 'blue', count: 10, type: 'num' },
      { name: 'Free Response Questions', dot: 'green', count: 5, type: 'frq' },
    ]},
    { name: 'Work, Energy & Power', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 14, type: 'mcq' },
      { name: 'Previous Year Questions', dot: 'orange', count: 9, type: 'pyq' },
    ]},
  ]},
  { unit: 'Unit 2: Waves & Oscillations', topics: 3, questions: 67, chapters: [
    { name: 'Simple Harmonic Motion', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 20, type: 'mcq' },
      { name: 'Numerical Problems', dot: 'blue', count: 12, type: 'num' },
      { name: 'Previous Year Questions', dot: 'orange', count: 8, type: 'pyq' },
    ]},
    { name: 'Wave Motion & Superposition', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 16, type: 'mcq' },
      { name: 'Numerical Problems', dot: 'blue', count: 7, type: 'num' },
    ]},
    { name: 'Sound Waves', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 12, type: 'mcq' },
      { name: 'Previous Year Questions', dot: 'orange', count: 5, type: 'pyq' },
    ]},
  ]},
  { unit: 'Unit 3: Electrostatics', topics: 2, questions: 50, chapters: [
    { name: "Coulomb's Law & Electric Field", topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 22, type: 'mcq' },
      { name: 'Numerical Problems', dot: 'blue', count: 14, type: 'num' },
      { name: 'Free Response Questions', dot: 'green', count: 4, type: 'frq' },
    ]},
    { name: 'Capacitors & Dielectrics', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 15, type: 'mcq' },
      { name: 'Previous Year Questions', dot: 'orange', count: 10, type: 'pyq' },
    ]},
  ]},
  { unit: 'Unit 4: Optics', topics: 3, questions: 55, chapters: [
    { name: 'Ray Optics & Mirrors', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 18, type: 'mcq' },
      { name: 'Numerical Problems', dot: 'blue', count: 10, type: 'num' },
    ]},
    { name: 'Wave Optics & Interference', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 15, type: 'mcq' },
      { name: 'Numerical Problems', dot: 'blue', count: 12, type: 'num' },
      { name: 'Previous Year Questions', dot: 'orange', count: 8, type: 'pyq' },
    ]},
  ]},
  { unit: 'Unit 5: Modern Physics', topics: 3, questions: 42, chapters: [
    { name: 'Photoelectric Effect', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 14, type: 'mcq' },
      { name: 'Numerical Problems', dot: 'blue', count: 8, type: 'num' },
      { name: 'Previous Year Questions', dot: 'orange', count: 7, type: 'pyq' },
    ]},
    { name: 'Atomic Models & Spectra', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 12, type: 'mcq' },
      { name: 'Numerical Problems', dot: 'blue', count: 6, type: 'num' },
    ]},
    { name: 'Nuclear Physics', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 10, type: 'mcq' },
      { name: 'Previous Year Questions', dot: 'orange', count: 5, type: 'pyq' },
    ]},
  ]},
  { unit: 'Unit 6: Thermodynamics', topics: 2, questions: 35, chapters: [
    { name: 'Laws of Thermodynamics', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 16, type: 'mcq' },
      { name: 'Numerical Problems', dot: 'blue', count: 9, type: 'num' },
    ]},
    { name: 'Heat Transfer & Kinetic Theory', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 12, type: 'mcq' },
      { name: 'Previous Year Questions', dot: 'orange', count: 6, type: 'pyq' },
    ]},
  ]},
  { unit: 'Unit 7: Magnetism', topics: 2, questions: 30, chapters: [
    { name: 'Magnetic Effects of Current', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 14, type: 'mcq' },
      { name: 'Numerical Problems', dot: 'blue', count: 8, type: 'num' },
    ]},
    { name: 'Electromagnetic Induction', topics: [
      { name: 'Multiple Choice Questions', dot: 'purple', count: 12, type: 'mcq' },
      { name: 'Previous Year Questions', dot: 'orange', count: 6, type: 'pyq' },
    ]},
  ]},
];

// ---- Questions for Newton's Laws chapter (loaded when topic clicked) ----
const QUESTIONS = [
  { id: 1, pts: 1, diff: 'easy', text: "Which of the following statements correctly describes Newton's First Law of Motion?", options: ['An object at rest stays at rest unless acted upon by a net external force.','Force equals mass times acceleration.','For every action, there is an equal and opposite reaction.','The momentum of an isolated system is always conserved.'], correct: 0, solution: "Newton's First Law (Law of Inertia) states that an object at rest stays at rest, and an object in motion stays in motion with the same speed and direction, unless acted upon by a net external force." },
  { id: 2, pts: 1, diff: 'easy', text: 'A 10 kg block rests on a frictionless horizontal surface. A horizontal force of 40 N is applied. What is the acceleration of the block?', options: ['2 m/s²','4 m/s²','5 m/s²','10 m/s²'], correct: 1, solution: 'Using F = ma: a = F/m = 40/10 = 4 m/s². On a frictionless surface, the full applied force accelerates the block.' },
  { id: 3, pts: 1, diff: 'medium', text: 'Two blocks of masses 3 kg and 5 kg are connected by a light string passing over a frictionless pulley (Atwood machine). What is the acceleration of the system? (Take g = 10 m/s²)', options: ['1.25 m/s²','2.5 m/s²','3.75 m/s²','5 m/s²'], correct: 1, solution: 'For an Atwood machine: a = (m₂ - m₁)g / (m₂ + m₁) = (5-3)×10 / (5+3) = 20/8 = 2.5 m/s²' },
  { id: 4, pts: 1, diff: 'medium', text: 'A lift of mass 1000 kg moves upward with an acceleration of 2 m/s². The tension in the cable supporting the lift is: (g = 10 m/s²)', options: ['8000 N','10000 N','12000 N','14000 N'], correct: 2, solution: 'When moving upward with acceleration a: T - mg = ma → T = m(g + a) = 1000(10 + 2) = 12000 N' },
  { id: 5, pts: 1, diff: 'hard', text: 'A block of mass m is placed on a rough inclined plane of angle θ. If the coefficient of static friction is μₛ, the maximum angle at which the block remains stationary is:', options: ['tan⁻¹(μₛ)','sin⁻¹(μₛ)','cos⁻¹(μₛ)','μₛ × θ'], correct: 0, solution: 'At the point of sliding: mg sinθ = μₛ mg cosθ → tanθ = μₛ → θ = tan⁻¹(μₛ). This is the angle of repose.' },
  { id: 6, pts: 1, diff: 'easy', text: 'According to Newton\'s Third Law, when a person pushes against a wall, the wall:', options: ['Moves in the opposite direction','Pushes back with an equal and opposite force','Does not exert any force','Absorbs the force completely'], correct: 1, solution: "Newton's Third Law: For every action, there is an equal and opposite reaction. The wall pushes back with the same magnitude force but in the opposite direction." },
];

let currentQ = 0;
let selectedOpt = -1;
let answered = false;
let activeTopicKey = null;

// ---- Left sidebar ----
function buildLeft() {
  return `
  <nav class="sm-left">
    <div class="sm-left-toggle" id="smToggle">
      <i data-lucide="panel-left-close" width="16" height="16"></i>
      <span>Hide menu</span>
    </div>
    <div class="sm-left-section">
      <div class="sm-left-section-label">Course</div>
      <a href="#/resources" class="sm-nav-item"><i data-lucide="folder" width="16" height="16"></i><span>Course Resources</span></a>
      <a href="#/predictors" class="sm-nav-item"><i data-lucide="bar-chart-3" width="16" height="16"></i><span>Strengths &amp; Weaknesses</span></a>
    </div>
    <div class="sm-left-section">
      <div class="sm-left-section-label">Revision</div>
      <a href="#/notes" class="sm-nav-item"><i data-lucide="book-open" width="16" height="16"></i><span>Study Guides</span></a>
    </div>
    <div class="sm-left-section">
      <div class="sm-left-section-label">Exam Practice</div>
      <div class="sm-nav-item active"><i data-lucide="help-circle" width="16" height="16"></i><span>Question Bank</span></div>
      <a href="#/mock-tests" class="sm-nav-item"><i data-lucide="target" width="16" height="16"></i><span>Mock Tests</span></a>
      <a href="#/flashcards" class="sm-nav-item"><i data-lucide="layers" width="16" height="16"></i><span>Flashcards</span></a>
      <a href="#/formula-sheets" class="sm-nav-item"><i data-lucide="calculator" width="16" height="16"></i><span>Formula Sheets</span></a>
      <a href="#/mind-maps" class="sm-nav-item"><i data-lucide="brain" width="16" height="16"></i><span>Mind Maps</span></a>
    </div>
    <div class="sm-left-bottom">
      <div class="sm-streak-card">
        <div class="streak-num">🔥 12</div>
        <div class="streak-label">Day Streak</div>
      </div>
    </div>
  </nav>`;
}

// ---- Center topic tree ----
function buildCenter() {
  const total = CURRICULUM.reduce((s, u) => s + u.questions, 0);
  let tree = '';
  CURRICULUM.forEach((unit, ui) => {
    let chapters = '';
    unit.chapters.forEach((ch, ci) => {
      let topics = '';
      ch.topics.forEach((t, ti) => {
        const key = `${ui}-${ci}-${ti}`;
        topics += `
          <div class="sm-topic${activeTopicKey===key?' active':''}" data-topic="${key}">
            <span class="sm-topic-dot ${t.dot}"></span>
            <span class="sm-topic-name">${t.name}</span>
            <span class="sm-topic-count">${t.count}</span>
          </div>`;
      });
      chapters += `
        <div class="sm-chapter${ci===0&&ui===0?' open':''}" data-ch="${ui}-${ci}">
          <div class="sm-chapter-header">
            <span class="sm-ch-dot"></span>
            <span class="sm-ch-name">${ch.name}</span>
            <i data-lucide="chevron-down" width="14" height="14" class="sm-ch-chevron"></i>
          </div>
          <div class="sm-chapter-body"${ci===0&&ui===0?' style="max-height:600px"':''}>
            ${topics}
          </div>
        </div>`;
    });
    tree += `
      <div class="sm-unit${ui===0?' open':''}" data-unit="${ui}">
        <div class="sm-unit-header">
          <span class="sm-unit-dot"></span>
          <div class="sm-unit-info">
            <h4>${unit.unit}</h4>
            <p>${unit.topics} Topics · ${unit.questions} questions</p>
          </div>
          <i data-lucide="chevron-down" width="16" height="16" class="sm-unit-chevron"></i>
        </div>
        <div class="sm-unit-body"${ui===0?' style="max-height:2000px"':''}>
          ${chapters}
        </div>
      </div>`;
  });

  return `
  <div class="sm-center">
    <div class="sm-center-header">
      <h3>Exam Questions</h3>
      <div class="sm-badge"><i data-lucide="atom" width="12" height="12"></i> JEE Physics</div>
    </div>
    <div class="sm-view-all">
      <span>View all topics</span>
      <i data-lucide="arrow-right" width="14" height="14"></i>
    </div>
    <div class="sm-tree" id="smTree">${tree}</div>
  </div>`;
}

// ---- Right panel: Question view ----
function buildQuestionView() {
  const q = QUESTIONS[currentQ];
  const total = QUESTIONS.length;

  const qNums = QUESTIONS.map((qq, i) => {
    let cls = '';
    if (i === currentQ) cls = 'current';
    else if (i < currentQ) cls = 'answered';
    return `<div class="sm-q-num ${cls}" data-qi="${i}">${i + 1}</div>`;
  }).join('');

  const opts = q.options.map((o, i) => {
    let cls = '';
    if (answered) {
      if (i === q.correct) cls = 'correct';
      else if (i === selectedOpt && i !== q.correct) cls = 'incorrect';
    } else if (i === selectedOpt) {
      cls = 'selected';
    }
    return `
      <div class="sm-q-option ${cls}" data-oi="${i}">
        <span class="sm-q-option-letter">${String.fromCharCode(65 + i)}</span>
        <span>${o}</span>
      </div>`;
  }).join('');

  const choosePills = q.options.map((_, i) => {
    let cls = i === selectedOpt ? 'selected' : '';
    return `<div class="sm-choose-pill ${cls}" data-ci="${i}">${String.fromCharCode(65 + i)}</div>`;
  }).join('');

  return `
  <div class="sm-right" id="smRight">
    <div class="sm-breadcrumb sm-animate">
      <a href="#/">🏠</a> <span class="sep">›</span>
      <a href="#/exams/jee">JEE Physics</a> <span class="sep">›</span>
      <span>Exam Questions</span>
    </div>

    <div class="sm-content-header sm-animate">
      <h1>Newton's Laws of Motion</h1>
      <div class="sm-content-meta">
        <span>45 mins</span>
        <span class="dot"></span>
        <span>${total} questions</span>
      </div>
      <div class="sm-action-row">
        <button class="btn btn-primary btn-sm"><i data-lucide="download" width="14" height="14"></i> Download PDFs</button>
        <button class="btn btn-outline btn-sm">All answers</button>
      </div>
    </div>

    <div class="sm-diff-tabs" id="smDiffTabs">
      <div class="sm-diff-tab active" data-diff="all">All</div>
      <div class="sm-diff-tab" data-diff="easy">Easy</div>
      <div class="sm-diff-tab" data-diff="medium">Medium</div>
      <div class="sm-diff-tab" data-diff="hard">Hard</div>
    </div>

    <div class="sm-q-nav" id="smQNav">${qNums}</div>

    <div class="sm-q-card sm-animate" id="smQCard">
      <div class="sm-q-card-top">
        <div class="sm-q-card-num">${currentQ + 1}</div>
        ${answered && selectedOpt === q.correct ? '<i data-lucide="check-circle" width="16" height="16" style="color:var(--success)"></i>' : ''}
        ${answered && selectedOpt !== q.correct ? '<i data-lucide="x-circle" width="16" height="16" style="color:var(--error)"></i>' : ''}
        <div class="sm-q-pts">
          <span>${q.pts} point</span>
          <button class="sm-q-save-btn" id="smSaveBtn"><i data-lucide="bookmark" width="14" height="14"></i> Save</button>
        </div>
      </div>
      <div class="sm-q-body">
        <div class="sm-q-text">${q.text}</div>
        <div class="sm-q-options" id="smOptions">${opts}</div>
      </div>
      <div class="sm-choose-row">
        <div>
          <div class="sm-choose-label">Choose your answer</div>
          <div class="sm-choose-pills" id="smChoosePills" style="margin-top:6px">${choosePills}</div>
        </div>
        <button class="sm-submit-btn" id="smSubmitBtn" ${selectedOpt < 0 ? 'disabled' : ''}>${answered ? 'Submitted ✓' : 'Submit answer'}</button>
      </div>
      <div class="sm-q-bottom">
        <span class="sm-q-bottom-link">Stuck? <a href="#/notes" style="margin-left:4px">View related notes</a></span>
        <div class="sm-q-bottom-right">
          <button class="sm-view-answer-btn" id="smViewAnswer">${answered ? 'Hide answer' : 'View answer'}</button>
        </div>
      </div>
    </div>

    <div class="sm-solution${answered ? ' visible' : ''}" id="smSolution">
      <h4><i data-lucide="check-circle" width="14" height="14"></i> Correct Answer: ${String.fromCharCode(65 + q.correct)}</h4>
      <p>${q.solution}</p>
    </div>

    <div class="sm-feedback">
      <span>Was this exam question helpful?</span>
      <button class="sm-feedback-btn"><i data-lucide="thumbs-up" width="12" height="12"></i> Yes</button>
      <button class="sm-feedback-btn"><i data-lucide="thumbs-down" width="12" height="12"></i> No</button>
    </div>

    <div class="sm-nav-buttons">
      <button class="sm-nav-btn" id="smPrev" ${currentQ === 0 ? 'style="visibility:hidden"' : ''}><i data-lucide="arrow-left" width="14" height="14"></i> Previous</button>
      <button class="sm-nav-btn" id="smNext" ${currentQ === total - 1 ? 'style="visibility:hidden"' : ''}>Next <i data-lucide="arrow-right" width="14" height="14"></i></button>
    </div>

    <div class="sm-related">
      <h4>Related Resources</h4>
      <div class="sm-related-item"><i data-lucide="book-open"></i> Newton's Laws — Study Guide</div>
      <div class="sm-related-item"><i data-lucide="layers"></i> Mechanics Flashcard Deck</div>
      <div class="sm-related-item"><i data-lucide="calculator"></i> Mechanics Formula Sheet</div>
      <div class="sm-related-item"><i data-lucide="bot"></i> Ask AI Tutor about this topic</div>
    </div>

    <button class="sm-ai-float" id="smAiFloat"><i data-lucide="bot" width="14" height="14"></i> Help me understand</button>
  </div>`;
}

// ---- Main render ----
export function renderQuestionBank() {
  currentQ = 0; selectedOpt = -1; answered = false; activeTopicKey = '0-1-0';
  return `<div class="sm-shell" id="smShell">${buildLeft()}${buildCenter()}${buildQuestionView()}</div>`;
}

// ---- Re-render right panel only ----
function refreshRight() {
  const right = document.getElementById('smRight');
  if (!right) return;
  const shell = document.getElementById('smShell');
  const temp = document.createElement('div');
  temp.innerHTML = buildQuestionView();
  const newRight = temp.querySelector('.sm-right');
  right.replaceWith(newRight);
  if (window.lucide) window.lucide.createIcons();
  bindQuestionHandlers();
}

// ---- Event binding ----
function bindQuestionHandlers() {
  // Option click
  document.querySelectorAll('#smOptions .sm-q-option').forEach(opt => {
    makeClickable(opt, () => {
      if (answered) return;
      selectedOpt = parseInt(opt.getAttribute('data-oi'));
      refreshRight();
    });
  });

  // Choose pills
  document.querySelectorAll('#smChoosePills .sm-choose-pill').forEach(pill => {
    makeClickable(pill, () => {
      if (answered) return;
      selectedOpt = parseInt(pill.getAttribute('data-ci'));
      refreshRight();
    });
  });

  // Submit
  const submitBtn = document.getElementById('smSubmitBtn');
  if (submitBtn) submitBtn.addEventListener('click', () => {
    if (selectedOpt < 0 || answered) return;
    answered = true;
    refreshRight();
  });

  // View answer
  const viewBtn = document.getElementById('smViewAnswer');
  if (viewBtn) viewBtn.addEventListener('click', () => {
    const sol = document.getElementById('smSolution');
    if (sol) {
      if (!answered) { answered = true; }
      sol.classList.toggle('visible');
      viewBtn.textContent = sol.classList.contains('visible') ? 'Hide answer' : 'View answer';
    }
  });

  // Prev / Next
  const prevBtn = document.getElementById('smPrev');
  const nextBtn = document.getElementById('smNext');
  if (prevBtn) prevBtn.addEventListener('click', () => { if (currentQ > 0) { currentQ--; selectedOpt = -1; answered = false; refreshRight(); } });
  if (nextBtn) nextBtn.addEventListener('click', () => { if (currentQ < QUESTIONS.length - 1) { currentQ++; selectedOpt = -1; answered = false; refreshRight(); } });

  // Q num nav
  document.querySelectorAll('#smQNav .sm-q-num').forEach(qn => {
    makeClickable(qn, () => {
      currentQ = parseInt(qn.getAttribute('data-qi'));
      selectedOpt = -1; answered = false;
      refreshRight();
    });
  });

  // Difficulty tabs
  document.querySelectorAll('#smDiffTabs .sm-diff-tab').forEach(tab => {
    makeClickable(tab, () => {
      document.querySelectorAll('#smDiffTabs .sm-diff-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // Save btn
  const saveBtn = document.getElementById('smSaveBtn');
  if (saveBtn) saveBtn.addEventListener('click', (e) => { e.stopPropagation(); saveBtn.classList.toggle('saved'); });
}

export function initQuestionBank() {
  // Left sidebar toggle
  const toggle = document.getElementById('smToggle');
  const shell = document.getElementById('smShell');
  if (toggle && shell) {
    makeClickable(toggle, () => {
      shell.classList.toggle('left-expanded');
    });
  }

  // Unit expand/collapse
  document.querySelectorAll('.sm-unit-header').forEach(header => {
    makeClickable(header, () => {
      const unit = header.closest('.sm-unit');
      const body = unit.querySelector('.sm-unit-body');
      if (unit.classList.contains('open')) {
        body.style.maxHeight = '0';
        unit.classList.remove('open');
      } else {
        body.style.maxHeight = body.scrollHeight + 'px';
        unit.classList.add('open');
      }
    });
  });

  // Chapter expand/collapse
  document.querySelectorAll('.sm-chapter-header').forEach(header => {
    makeClickable(header, (e) => {
      if (e) e.stopPropagation();
      const ch = header.closest('.sm-chapter');
      const body = ch.querySelector('.sm-chapter-body');
      if (ch.classList.contains('open')) {
        body.style.maxHeight = '0';
        ch.classList.remove('open');
      } else {
        body.style.maxHeight = body.scrollHeight + 'px';
        ch.classList.add('open');
        // Ensure parent unit body adjusts
        const parentBody = ch.closest('.sm-unit-body');
        if (parentBody) parentBody.style.maxHeight = parentBody.scrollHeight + body.scrollHeight + 'px';
      }
    });
  });

  // Topic click -> load in right panel
  document.querySelectorAll('.sm-topic').forEach(topic => {
    makeClickable(topic, () => {
      document.querySelectorAll('.sm-topic').forEach(t => t.classList.remove('active'));
      topic.classList.add('active');
      activeTopicKey = topic.getAttribute('data-topic');
      currentQ = 0; selectedOpt = -1; answered = false;
      refreshRight();
    });
  });

  // Question handlers
  bindQuestionHandlers();
  refreshIcons();
}
