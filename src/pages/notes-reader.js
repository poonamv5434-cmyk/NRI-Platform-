// ============================================
// LMSDoors — Study Materials: Notes / Study Guides
// SaveMyExams-inspired three-panel layout
// Left Nav + Center Topic Tree + Right Rich Content
// ============================================
import { refreshIcons, makeClickable } from '../services/ui-utils.js';


const NOTES_TREE = [
  { unit: 'Unit 1: Mechanics', topics: 2, guides: 7, chapters: [
    { name: 'Kinematics & Vectors', topics: [
      { name: 'Scalars & Vectors', dot: 'purple' },
      { name: 'Motion in a Straight Line', dot: 'blue' },
      { name: 'Projectile Motion', dot: 'gray' },
    ]},
    { name: "Newton's Laws of Motion", topics: [
      { name: 'Force & Inertia', dot: 'purple' },
      { name: 'F = ma and Applications', dot: 'blue' },
      { name: 'Friction & Inclined Planes', dot: 'purple' },
    ]},
    { name: 'Work, Energy & Power', topics: [
      { name: 'Work-Energy Theorem', dot: 'green' },
      { name: 'Conservation of Energy', dot: 'gray' },
    ]},
  ]},
  { unit: 'Unit 2: Waves & Oscillations', topics: 3, guides: 11, chapters: [
    { name: 'Simple Harmonic Motion', topics: [
      { name: 'SHM Equations', dot: 'purple' },
      { name: 'Pendulums & Springs', dot: 'blue' },
      { name: 'Energy in SHM', dot: 'green' },
    ]},
    { name: 'Wave Motion', topics: [
      { name: 'Transverse & Longitudinal Waves', dot: 'purple' },
      { name: 'Wave Equations', dot: 'blue' },
    ]},
  ]},
  { unit: 'Unit 3: Electrostatics', topics: 2, guides: 8, chapters: [
    { name: "Coulomb's Law & Electric Field", topics: [
      { name: 'Electric Charge & Coulomb\'s Law', dot: 'purple' },
      { name: 'Electric Field Lines', dot: 'blue' },
      { name: 'Gauss\'s Law', dot: 'green' },
    ]},
    { name: 'Capacitors', topics: [
      { name: 'Capacitance & Parallel Plates', dot: 'purple' },
      { name: 'Combinations of Capacitors', dot: 'blue' },
    ]},
  ]},
  { unit: 'Unit 4: Optics', topics: 3, guides: 9, chapters: [
    { name: 'Ray Optics', topics: [
      { name: 'Reflection & Mirrors', dot: 'purple' },
      { name: 'Refraction & Lenses', dot: 'blue' },
    ]},
    { name: 'Wave Optics', topics: [
      { name: 'Interference & Diffraction', dot: 'green' },
      { name: "Young's Double Slit", dot: 'purple' },
    ]},
  ]},
  { unit: 'Unit 5: Modern Physics', topics: 3, guides: 6, chapters: [
    { name: 'Photoelectric Effect', topics: [
      { name: 'Einstein\'s Photoelectric Equation', dot: 'purple' },
      { name: 'Work Function & Threshold', dot: 'blue' },
    ]},
    { name: 'Atomic Models', topics: [
      { name: 'Bohr Model & Hydrogen Spectra', dot: 'green' },
    ]},
  ]},
];

let activeNote = '0-1-0';

function buildNotesLeft() {
  return `
  <nav class="sm-left">
    <div class="sm-left-toggle" id="smNotesToggle">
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
      <div class="sm-nav-item active"><i data-lucide="book-open" width="16" height="16"></i><span>Study Guides</span></div>
    </div>
    <div class="sm-left-section">
      <div class="sm-left-section-label">Exam Practice</div>
      <a href="#/question-bank" class="sm-nav-item"><i data-lucide="help-circle" width="16" height="16"></i><span>Question Bank</span></a>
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

function buildNotesCenter() {
  let tree = '';
  NOTES_TREE.forEach((unit, ui) => {
    let chapters = '';
    unit.chapters.forEach((ch, ci) => {
      let topics = '';
      ch.topics.forEach((t, ti) => {
        const key = `${ui}-${ci}-${ti}`;
        topics += `<div class="sm-topic${activeNote === key ? ' active' : ''}" data-note="${key}"><span class="sm-topic-dot ${t.dot}"></span><span class="sm-topic-name">${t.name}</span></div>`;
      });
      chapters += `
        <div class="sm-chapter${ui===0&&ci===1?' open':''}" data-nch="${ui}-${ci}">
          <div class="sm-chapter-header">
            <span class="sm-ch-dot"></span>
            <span class="sm-ch-name">${ch.name}</span>
            <i data-lucide="chevron-down" width="14" height="14" class="sm-ch-chevron"></i>
          </div>
          <div class="sm-chapter-body"${ui===0&&ci===1?' style="max-height:600px"':''}>
            ${topics}
          </div>
        </div>`;
    });
    tree += `
      <div class="sm-unit${ui===0?' open':''}" data-nunit="${ui}">
        <div class="sm-unit-header">
          <span class="sm-unit-dot"></span>
          <div class="sm-unit-info">
            <h4>${unit.unit}</h4>
            <p>${unit.topics} Topics · ${unit.guides} Study Guides</p>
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
      <h3>Study Guides</h3>
      <div class="sm-badge"><i data-lucide="atom" width="12" height="12"></i> JEE Physics</div>
    </div>
    <div class="sm-view-all">
      <span>View all topics</span>
      <i data-lucide="arrow-right" width="14" height="14"></i>
    </div>
    <div class="sm-tree" id="smNotesTree">${tree}</div>
  </div>`;
}

function buildNotesContent() {
  return `
  <div class="sm-right" id="smNotesRight">
    <div class="sm-breadcrumb sm-animate">
      <a href="#/">🏠</a> <span class="sep">›</span>
      <a href="#/exams/jee">JEE Physics</a> <span class="sep">›</span>
      <span>Study Guides</span>
    </div>

    <div class="sm-content-header sm-animate">
      <h1>Force, Inertia &amp; Newton's First Law</h1>
      <div class="sm-action-row">
        <button class="btn btn-primary btn-sm"><i data-lucide="download" width="14" height="14"></i> Download PDF</button>
      </div>
    </div>

    <div class="sm-notes-content sm-animate">
      <div class="sm-notes-author">
        <div class="sm-notes-avatar">LM</div>
        <div class="sm-notes-author-info">
          <span>Written by: <strong>LMSDoors Physics Team</strong></span>
          <small>Reviewed by: Dr. Ananya Sharma · Updated on 15 January 2025</small>
        </div>
      </div>

      <div class="sm-notes-body">
        <h2>Force and Inertia</h2>
        <ul>
          <li>A <strong>force</strong> is a push or pull that can change the state of motion of an object</li>
          <li>Forces are <strong>vector quantities</strong> — they have both magnitude and direction</li>
          <li>The SI unit of force is the <strong>Newton (N)</strong>, where 1 N = 1 kg·m/s²</li>
          <li><strong>Inertia</strong> is the tendency of an object to resist changes in its state of motion
            <ul>
              <li>An object at rest tends to stay at rest</li>
              <li>An object in motion tends to stay in motion with the same velocity</li>
            </ul>
          </li>
          <li>The <strong>mass</strong> of an object is a quantitative measure of its inertia</li>
        </ul>

        <div class="sm-notes-callout">
          <strong>Key Concept:</strong> Inertia is not a force — it is a property of matter. The greater the mass, the greater the inertia, and the harder it is to change the object's state of motion.
        </div>

        <h2>Newton's First Law of Motion</h2>
        <p>Newton's First Law states that an object will remain in its state of rest or uniform motion in a straight line unless acted upon by a <strong>net external force</strong>.</p>

        <div class="sm-notes-formula">F<sub>net</sub> = 0 → v = constant (or zero)</div>

        <p>This law is often called the <strong>Law of Inertia</strong>. It defines what a force does — it changes the velocity of an object, either in magnitude (speed up or slow down) or direction.</p>

        <h3>Examples of Newton's First Law</h3>

        <table class="sm-notes-table">
          <thead><tr><th>Scenario</th><th>At Rest → Motion</th><th>Motion → Rest</th></tr></thead>
          <tbody>
            <tr><td>Passenger in a car</td><td>Jerks backward when car starts</td><td>Jerks forward when car brakes</td></tr>
            <tr><td>Coin on cardboard</td><td>Coin stays when card is flicked</td><td>—</td></tr>
            <tr><td>Satellite in space</td><td>—</td><td>Continues moving forever (no friction)</td></tr>
          </tbody>
        </table>

        <h3>Equilibrium of Forces</h3>
        <p>When the net force on an object is zero, the object is said to be in <strong>equilibrium</strong>. There are two types:</p>
        <ul>
          <li><strong>Static equilibrium:</strong> Object is at rest and remains at rest (e.g., a book on a table)</li>
          <li><strong>Dynamic equilibrium:</strong> Object moves with constant velocity (e.g., a car cruising at constant speed on a highway)</li>
        </ul>

        <div class="sm-notes-example">
          <h4>Worked Example</h4>
          <p>A 5 kg box rests on a horizontal table. The normal force from the table acts upward, and the weight acts downward. Since the box is in static equilibrium:</p>
          <p style="text-align:center;font-weight:700;margin-top:8px">N = mg = 5 × 9.8 = 49 N upward</p>
          <p>The net force is zero, so the box remains at rest — consistent with Newton's First Law.</p>
        </div>

        <h2>Free Body Diagrams</h2>
        <p>A <strong>free body diagram (FBD)</strong> is a simplified representation of an object showing all forces acting on it. Drawing FBDs correctly is essential for solving mechanics problems.</p>
        <ul>
          <li>Represent the object as a dot or simple shape</li>
          <li>Draw all forces as arrows pointing <strong>away</strong> from the object</li>
          <li>Label each force with its name and magnitude (if known)</li>
          <li>Include the direction of acceleration (if any)</li>
        </ul>

        <div class="sm-notes-callout">
          <strong>Exam Tip:</strong> Always draw a free body diagram before solving any force problem. Many JEE questions can be solved quickly just by correctly identifying all forces and applying Newton's laws.
        </div>

        <h2>Summary</h2>
        <ul>
          <li>Force is a vector quantity measured in Newtons</li>
          <li>Inertia is the resistance to change in motion — proportional to mass</li>
          <li>Newton's First Law: no net force → no change in velocity</li>
          <li>Equilibrium occurs when F<sub>net</sub> = 0 (static or dynamic)</li>
          <li>Free body diagrams are essential tools for analyzing forces</li>
        </ul>
      </div>
    </div>

    <div class="sm-related">
      <h4>Related Study Guides</h4>
      <div class="sm-related-item"><i data-lucide="book-open"></i> F = ma and Applications</div>
      <div class="sm-related-item"><i data-lucide="book-open"></i> Friction & Inclined Planes</div>
      <div class="sm-related-item"><i data-lucide="book-open"></i> Work-Energy Theorem</div>
      <div class="sm-related-item"><i data-lucide="help-circle"></i> Newton's Laws — Practice Questions</div>
    </div>

    <button class="sm-ai-float" id="smNotesAi"><i data-lucide="bot" width="14" height="14"></i> Help me understand</button>
  </div>`;
}

export function renderNotesReader() {
  activeNote = '0-1-0';
  return `<div class="sm-shell" id="smNotesShell">${buildNotesLeft()}${buildNotesCenter()}${buildNotesContent()}</div>`;
}

export function initNotesReader() {
  // Left sidebar toggle
  const toggle = document.getElementById('smNotesToggle');
  const shell = document.getElementById('smNotesShell');
  if (toggle && shell) {
    makeClickable(toggle, () => shell.classList.toggle('left-expanded'));
  }

  // Unit expand/collapse
  document.querySelectorAll('#smNotesShell .sm-unit-header').forEach(header => {
    makeClickable(header, () => {
      const unit = header.closest('.sm-unit');
      const body = unit.querySelector('.sm-unit-body');
      if (unit.classList.contains('open')) {
        body.style.maxHeight = '0'; unit.classList.remove('open');
      } else {
        body.style.maxHeight = body.scrollHeight + 'px'; unit.classList.add('open');
      }
    });
  });

  // Chapter expand/collapse
  document.querySelectorAll('#smNotesShell .sm-chapter-header').forEach(header => {
    makeClickable(header, (e) => {
      if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
      const ch = header.closest('.sm-chapter');
      const body = ch.querySelector('.sm-chapter-body');
      if (ch.classList.contains('open')) {
        body.style.maxHeight = '0'; ch.classList.remove('open');
      } else {
        body.style.maxHeight = body.scrollHeight + 'px'; ch.classList.add('open');
        const parentBody = ch.closest('.sm-unit-body');
        if (parentBody) parentBody.style.maxHeight = (parentBody.scrollHeight + body.scrollHeight) + 'px';
      }
    });
  });

  // Topic click
  document.querySelectorAll('#smNotesShell .sm-topic').forEach(topic => {
    makeClickable(topic, () => {
      document.querySelectorAll('#smNotesShell .sm-topic').forEach(t => t.classList.remove('active'));
      topic.classList.add('active');
      activeNote = topic.getAttribute('data-note');
      // Scroll right panel to top
      const right = document.getElementById('smNotesRight');
      if (right) right.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  refreshIcons();
}
