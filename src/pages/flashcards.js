// Flashcards Page - Quizlet Style
import { refreshIcons, showEmptyState } from '../services/ui-utils.js';

const decks = [
  { name: 'JEE Physics: Mechanics', cards: 20, mastered: 60, color: 'var(--primary-100)' },
  { name: 'JEE Physics: Thermodynamics', cards: 15, mastered: 45, color: 'var(--info-light)' },
  { name: 'JEE Chemistry: Organic', cards: 25, mastered: 30, color: 'var(--success-light)' },
  { name: 'NEET Biology: Genetics', cards: 30, mastered: 55, color: 'var(--warning-light)' },
  { name: 'SAT Math: Algebra', cards: 18, mastered: 80, color: 'var(--error-light)' },
  { name: 'AP Physics: Kinematics', cards: 22, mastered: 70, color: '#E0E7FF' },
];

const flashcardData = [
  { front: "What is Newton's Second Law of Motion?", back: "F = ma — The net force acting on an object is equal to the product of its mass and acceleration. The direction of force is the same as the direction of acceleration." },
  { front: "What is the SI unit of electric current?", back: "Ampere (A) — Defined as the flow of one coulomb of charge per second through a conductor." },
  { front: "What is the IUPAC name of CH₃COOH?", back: "Ethanoic Acid — Commonly known as acetic acid, it is a carboxylic acid with the functional group -COOH." },
  { front: "State the First Law of Thermodynamics", back: "Energy can neither be created nor destroyed, only transformed from one form to another. ΔU = Q - W, where ΔU is change in internal energy, Q is heat added, W is work done." },
  { front: "What is the derivative of sin(x)?", back: "d/dx [sin(x)] = cos(x) — This is a fundamental differentiation formula used extensively in calculus." },
];

let currentCard = 0;

export function renderFlashcards() {
  return `
  <div class="flashcards-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">Flashcards</h1>
        <p class="page-description">Master concepts with spaced repetition and active recall</p>
      </div>
    </div>

    <div class="study-modes" style="margin-bottom:32px">
      <button class="study-mode-btn active" data-mode="learn"><i data-lucide="brain" width="16" height="16"></i> Learn</button>
      <button class="study-mode-btn" data-mode="write"><i data-lucide="pen-tool" width="16" height="16"></i> Write</button>
      <button class="study-mode-btn" data-mode="match"><i data-lucide="puzzle" width="16" height="16"></i> Match</button>
      <button class="study-mode-btn" data-mode="test"><i data-lucide="file-check" width="16" height="16"></i> Test</button>
    </div>

    <div style="text-align:center;margin-bottom:16px">
      <h4 style="color:var(--text-secondary);font-weight:500">JEE Physics — Mechanics</h4>
      <p class="text-sm text-tertiary">20 cards · by LMSDoors</p>
    </div>

    <div class="flashcard-container">
      <div class="flashcard" id="flashcard">
        <div class="flashcard-face">
          <span class="flashcard-label">Question</span>
          <div class="flashcard-text" id="flashcardFront">${flashcardData[0].front}</div>
          <p style="position:absolute;bottom:20px;font-size:var(--text-xs);color:var(--text-tertiary)">Click to flip</p>
        </div>
        <div class="flashcard-face flashcard-back">
          <span class="flashcard-label" style="color:var(--primary)">Answer</span>
          <div class="flashcard-text" id="flashcardBack">${flashcardData[0].back}</div>
        </div>
      </div>
    </div>

    <div class="flashcard-controls">
      <button class="flashcard-nav" id="prevCard"><i data-lucide="arrow-left" width="18" height="18"></i></button>
      <span class="flashcard-counter" id="cardCounter">1 / ${flashcardData.length}</span>
      <button class="flashcard-nav" id="nextCard"><i data-lucide="arrow-right" width="18" height="18"></i></button>
    </div>

    <div style="max-width:600px;margin:24px auto 0">
      <div class="progress"><div class="progress-bar" id="flashProgress" style="width:20%"></div></div>
      <p style="text-align:center;font-size:var(--text-xs);color:var(--text-tertiary);margin-top:8px">
        <kbd style="background:var(--gray-100);padding:2px 6px;border-radius:4px;font-size:10px">Space</kbd> to flip · 
        <kbd style="background:var(--gray-100);padding:2px 6px;border-radius:4px;font-size:10px">←</kbd> 
        <kbd style="background:var(--gray-100);padding:2px 6px;border-radius:4px;font-size:10px">→</kbd> to navigate
      </p>
    </div>

    <section class="section" style="margin-top:48px">
      <div class="section-header"><h2>Your Decks</h2><a href="#" class="btn btn-secondary btn-sm"><i data-lucide="plus" width="14" height="14"></i> Create Deck</a></div>
      <div class="grid grid-3">
        ${decks.map((d, i) => `
          <div class="card card-hover-lift animate-fadeInUp stagger-${i+1}" style="cursor:pointer">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
              <div style="width:40px;height:40px;border-radius:10px;background:${d.color};display:flex;align-items:center;justify-content:center"><i data-lucide="layers" width="18" height="18"></i></div>
              <div><h4 style="font-size:var(--text-sm)">${d.name}</h4><p style="font-size:var(--text-xs);color:var(--text-tertiary)">${d.cards} cards</p></div>
            </div>
            <div class="progress progress-sm"><div class="progress-bar" style="width:${d.mastered}%"></div></div>
            <p style="font-size:var(--text-xs);color:var(--text-tertiary);margin-top:6px">${d.mastered}% mastered</p>
          </div>
        `).join('')}
      </div>
    </section>
  </div>`;
}

export function initFlashcards() {
  currentCard = 0;
  const card = document.getElementById('flashcard');
  const front = document.getElementById('flashcardFront');
  const back = document.getElementById('flashcardBack');
  const counter = document.getElementById('cardCounter');
  const progress = document.getElementById('flashProgress');

  function updateCard() {
    if(card) card.classList.remove('flipped');
    setTimeout(() => {
      if(front) front.textContent = flashcardData[currentCard].front;
      if(back) back.textContent = flashcardData[currentCard].back;
      if(counter) counter.textContent = `${currentCard + 1} / ${flashcardData.length}`;
      if(progress) progress.style.width = `${((currentCard + 1) / flashcardData.length) * 100}%`;
    }, 150);
  }

  if(card) card.addEventListener('click', () => card.classList.toggle('flipped'));
  
  const prev = document.getElementById('prevCard');
  const next = document.getElementById('nextCard');
  if(prev) prev.addEventListener('click', () => { if(currentCard > 0) { currentCard--; updateCard(); }});
  if(next) next.addEventListener('click', () => { if(currentCard < flashcardData.length - 1) { currentCard++; updateCard(); }});

  if (window._flashcardKeydownHandler) {
    document.removeEventListener('keydown', window._flashcardKeydownHandler);
  }
  
  window._flashcardKeydownHandler = (e) => {
    if(e.code === 'Space' && document.getElementById('flashcard')) { e.preventDefault(); document.getElementById('flashcard').classList.toggle('flipped'); }
    if(e.code === 'ArrowLeft' && currentCard > 0) { currentCard--; updateCard(); }
    if(e.code === 'ArrowRight' && currentCard < flashcardData.length - 1) { currentCard++; updateCard(); }
  };
  document.addEventListener('keydown', window._flashcardKeydownHandler);

  document.querySelectorAll('.study-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.study-mode-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  refreshIcons();
}
