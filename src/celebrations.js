// ============================================
// LMSDoors Celebration & Notification System
// ============================================
import { playSound } from './gamification.js';

// ============================================
// CONFETTI
// ============================================
let confettiCanvas = null;
let confettiCtx = null;
let confettiParticles = [];
let confettiAnimId = null;

function initConfettiCanvas() {
  confettiCanvas = document.getElementById('confettiCanvas');
  if (!confettiCanvas) {
    confettiCanvas = document.createElement('canvas');
    confettiCanvas.id = 'confettiCanvas';
    confettiCanvas.style.cssText = 'position:fixed;inset:0;z-index:9999;pointer-events:none';
    document.body.appendChild(confettiCanvas);
  }
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  confettiCtx = confettiCanvas.getContext('2d');
}

export function fireConfetti(duration = 3000) {
  initConfettiCanvas();
  const colors = ['#5B4CFF', '#7C6BFF', '#10B981', '#F59E0B', '#EF4444', '#EC4899', '#3B82F6', '#FFD700'];
  const count = 120;
  confettiParticles = [];
  
  for (let i = 0; i < count; i++) {
    confettiParticles.push({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * 100,
      w: Math.random() * 8 + 4,
      h: Math.random() * 4 + 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 3 + 2,
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
      opacity: 1,
    });
  }
  
  const startTime = Date.now();
  
  function animate() {
    const elapsed = Date.now() - startTime;
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    
    for (const p of confettiParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.05; // gravity
      p.rotation += p.rotSpeed;
      if (elapsed > duration - 1000) p.opacity = Math.max(0, 1 - (elapsed - (duration - 1000)) / 1000);
      
      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate((p.rotation * Math.PI) / 180);
      confettiCtx.globalAlpha = p.opacity;
      confettiCtx.fillStyle = p.color;
      confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      confettiCtx.restore();
    }
    
    if (elapsed < duration) {
      confettiAnimId = requestAnimationFrame(animate);
    } else {
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      cancelAnimationFrame(confettiAnimId);
    }
  }
  
  if (confettiAnimId) cancelAnimationFrame(confettiAnimId);
  animate();
}

// ============================================
// XP POPUP — Floating "+25 XP" toast
// ============================================
export function showXPPopup(amount, reason = '') {
  playSound('xp');
  
  const popup = document.createElement('div');
  popup.className = 'gm-xp-popup';
  popup.innerHTML = `
    <span class="gm-xp-amount">+${amount} XP</span>
    ${reason ? `<span class="gm-xp-reason">${reason}</span>` : ''}
  `;
  
  // Position near top-right
  const container = document.getElementById('xpPopupContainer') || document.body;
  container.appendChild(popup);
  
  // Trigger animation
  requestAnimationFrame(() => popup.classList.add('show'));
  
  setTimeout(() => {
    popup.classList.add('hide');
    setTimeout(() => popup.remove(), 400);
  }, 2000);
}

// ============================================
// ACHIEVEMENT POPUP — Modal card
// ============================================
export function showAchievementPopup(achievement) {
  playSound('achievement');
  
  const overlay = document.createElement('div');
  overlay.className = 'gm-achievement-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Achievement unlocked');
  overlay.innerHTML = `
    <div class="gm-achievement-card">
      <div class="gm-achievement-glow"></div>
      <div class="gm-achievement-icon">${achievement.icon}</div>
      <div class="gm-achievement-label">Achievement Unlocked!</div>
      <h3 class="gm-achievement-name">${achievement.name}</h3>
      <p class="gm-achievement-desc">${achievement.desc}</p>
      <div class="gm-achievement-xp">+${achievement.xp} XP</div>
      <button class="gm-achievement-btn" onclick="this.closest('.gm-achievement-overlay').remove()">Awesome! 🎉</button>
    </div>
  `;
  
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
  
  const escHandler = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);
  if (window.lucide) window.lucide.createIcons();
  
  // Auto-dismiss after 5s
  setTimeout(() => {
    if (overlay.parentNode) {
      overlay.classList.remove('show');
      setTimeout(() => overlay.remove(), 400);
    }
  }, 5000);
}

// ============================================
// LEVEL UP — Full-screen celebration
// ============================================
export function showLevelUp(newLevel) {
  playSound('levelup');
  fireConfetti(4000);
  
  const overlay = document.createElement('div');
  overlay.className = 'gm-levelup-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Level up');
  overlay.innerHTML = `
    <div class="gm-levelup-card">
      <div class="gm-levelup-burst"></div>
      <div class="gm-levelup-ring">
        <span class="gm-levelup-icon">${newLevel.icon}</span>
      </div>
      <div class="gm-levelup-label">LEVEL UP!</div>
      <h2 class="gm-levelup-level">Level ${newLevel.level}</h2>
      <h3 class="gm-levelup-name">${newLevel.name}</h3>
      <p class="gm-levelup-desc">Congratulations! You've reached a new level. Keep going!</p>
      <button class="gm-levelup-btn" onclick="this.closest('.gm-levelup-overlay').remove()">Continue →</button>
    </div>
  `;
  
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
  const escHandler = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);
  if (window.lucide) window.lucide.createIcons();
}

// ============================================
// STREAK MILESTONE
// ============================================
export function showStreakMilestone(days) {
  playSound('achievement');
  
  const overlay = document.createElement('div');
  overlay.className = 'gm-achievement-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Streak milestone');
  overlay.innerHTML = `
    <div class="gm-achievement-card gm-streak-card">
      <div class="gm-streak-flame">🔥</div>
      <div class="gm-achievement-label">Streak Milestone!</div>
      <h3 class="gm-achievement-name">${days}-Day Streak!</h3>
      <p class="gm-achievement-desc">You've been studying for ${days} days straight. Incredible dedication!</p>
      <div class="gm-achievement-xp">+${days * 5} XP Bonus</div>
      <button class="gm-achievement-btn" onclick="this.closest('.gm-achievement-overlay').remove()">Keep Burning! 🔥</button>
    </div>
  `;
  
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
  const escHandler = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);
  if (window.lucide) window.lucide.createIcons();
}

// ============================================
// CHAPTER / SUBJECT COMPLETION
// ============================================
export function showChapterComplete(chapterName) {
  playSound('levelup');
  fireConfetti(2500);
  showXPPopup(250, `Chapter Complete: ${chapterName}`);
}

export function showMissionComplete(chapterName) {
  playSound('levelup');
  fireConfetti(4000);
  
  const overlay = document.createElement('div');
  overlay.className = 'gm-levelup-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Mission complete');
  overlay.innerHTML = `
    <div class="gm-levelup-card" style="background: linear-gradient(135deg, white, var(--primary-50))">
      <div class="gm-levelup-burst"></div>
      <div class="gm-levelup-ring" style="border-color:var(--primary)">
        <span class="gm-levelup-icon">🚀</span>
      </div>
      <div class="gm-levelup-label" style="color:var(--primary)">MISSION ACCOMPLISHED!</div>
      <h2 class="gm-levelup-level" style="color:var(--primary-dark)">${chapterName}</h2>
      <h3 class="gm-levelup-name">All objectives completed</h3>
      <p class="gm-levelup-desc">Incredible work! You've mastered this topic and earned a massive XP bonus.</p>
      <div class="gm-achievement-xp">+100 XP Bonus</div>
      <button class="gm-levelup-btn" onclick="this.closest('.gm-levelup-overlay').remove()">Continue Your Journey →</button>
    </div>
  `;
  
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
  const escHandler = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);
  if (window.lucide) window.lucide.createIcons();
}

export function showSubjectComplete(subjectName) {
  playSound('levelup');
  fireConfetti(4000);
  
  const overlay = document.createElement('div');
  overlay.className = 'gm-levelup-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Subject complete');
  overlay.innerHTML = `
    <div class="gm-levelup-card">
      <div class="gm-levelup-burst"></div>
      <div class="gm-levelup-ring" style="border-color:#10B981">
        <span class="gm-levelup-icon">🎓</span>
      </div>
      <div class="gm-levelup-label" style="color:#10B981">SUBJECT COMPLETE!</div>
      <h2 class="gm-levelup-level" style="color:#10B981">${subjectName}</h2>
      <h3 class="gm-levelup-name">All chapters mastered!</h3>
      <p class="gm-levelup-desc">You've completed every chapter in ${subjectName}. Amazing work!</p>
      <div class="gm-achievement-xp">+1000 XP</div>
      <button class="gm-levelup-btn" onclick="this.closest('.gm-levelup-overlay').remove()">Celebrate! 🎉</button>
    </div>
  `;
  
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
  const escHandler = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);
  if (window.lucide) window.lucide.createIcons();
}

// ============================================
// MOOD CHECK MODAL
// ============================================
export function showMoodCheck(callback) {
  const moods = [
    { id: 'confident', emoji: '😊', label: 'Confident' },
    { id: 'good', emoji: '🙂', label: 'Good' },
    { id: 'average', emoji: '😐', label: 'Average' },
    { id: 'stressed', emoji: '😞', label: 'Stressed' },
    { id: 'burnt_out', emoji: '😩', label: 'Burnt Out' },
  ];
  
  const overlay = document.createElement('div');
  overlay.className = 'gm-achievement-overlay gm-mood-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Mood check');
  overlay.innerHTML = `
    <div class="gm-achievement-card gm-mood-card">
      <div class="gm-achievement-icon">💙</div>
      <h3 class="gm-achievement-name">How are you feeling today?</h3>
      <p class="gm-achievement-desc">We want to help you study at your best pace. No judgement.</p>
      <div class="gm-mood-grid">
        ${moods.map(m => `
          <button class="gm-mood-btn" data-mood="${m.id}">
            <span class="gm-mood-emoji">${m.emoji}</span>
            <span class="gm-mood-label">${m.label}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;
  
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
  const escHandler = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);
  if (window.lucide) window.lucide.createIcons();
  
  overlay.querySelectorAll('.gm-mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const mood = btn.getAttribute('data-mood');
      overlay.classList.remove('show');
      setTimeout(() => overlay.remove(), 400);
      if (callback) callback(mood);
    });
  });
}

// ============================================
// DAILY REWARD POPUP
// ============================================
export function showDailyReward(reward) {
  playSound('achievement');
  
  const overlay = document.createElement('div');
  overlay.className = 'gm-achievement-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Daily reward');
  overlay.innerHTML = `
    <div class="gm-achievement-card">
      <div class="gm-achievement-icon">🎁</div>
      <div class="gm-achievement-label">Daily Login Reward!</div>
      <h3 class="gm-achievement-name">${reward.label}</h3>
      <p class="gm-achievement-desc">Day ${reward.consecutiveDays} of your login streak. Come back tomorrow for more!</p>
      <div class="gm-daily-reward-track">
        ${[1,2,3,4,5,6,7].map(d => `
          <div class="gm-reward-day ${d <= reward.consecutiveDays ? 'claimed' : ''} ${d === reward.consecutiveDays ? 'current' : ''}">
            <span>${d <= reward.consecutiveDays ? '✓' : d}</span>
            <small>Day ${d}</small>
          </div>
        `).join('')}
      </div>
      <button class="gm-achievement-btn" onclick="this.closest('.gm-achievement-overlay').remove()">Claim! 🎁</button>
    </div>
  `;
  
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
  const escHandler = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);
  if (window.lucide) window.lucide.createIcons();
}

// ============================================
// SPIN WHEEL ANIMATION
// ============================================
export function showSpinWheel(result, callback) {
  playSound('spin');
  
  const prizes = ['10 XP', '25 XP', '50 XP', '100 XP', '2x XP', 'Freeze', '200 XP!', '15 XP'];
  const colors = ['#5B4CFF', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#3B82F6', '#EC4899', '#06B6D4'];
  
  const overlay = document.createElement('div');
  overlay.className = 'gm-achievement-overlay gm-spin-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Spin wheel');
  overlay.innerHTML = `
    <div class="gm-spin-card">
      <h3 style="text-align:center;margin-bottom:16px;font-size:18px">🎰 Daily Spin Wheel</h3>
      <div class="gm-wheel-container">
        <div class="gm-wheel-pointer">▼</div>
        <div class="gm-wheel" id="spinWheel">
          ${prizes.map((p, i) => `
            <div class="gm-wheel-segment" style="--i:${i};--color:${colors[i]}">
              <span>${p}</span>
            </div>
          `).join('')}
        </div>
      </div>
      <button class="gm-spin-btn" id="spinBtn">SPIN! 🎲</button>
    </div>
  `;
  
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
  const escHandler = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);
  if (window.lucide) window.lucide.createIcons();
  
  document.getElementById('spinBtn').addEventListener('click', function() {
    this.disabled = true;
    this.textContent = 'Spinning...';
    const wheel = document.getElementById('spinWheel');
    const segAngle = 360 / prizes.length;
    const targetAngle = 360 * 5 + (result.index * segAngle) + segAngle / 2;
    wheel.style.transition = 'transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)';
    wheel.style.transform = `rotate(${targetAngle}deg)`;
    
    setTimeout(() => {
      playSound('achievement');
      fireConfetti(2000);
      overlay.querySelector('.gm-spin-card').innerHTML = `
        <div style="text-align:center;padding:20px">
          <div style="font-size:48px;margin-bottom:12px">🎉</div>
          <h3 style="margin-bottom:8px">You Won!</h3>
          <div style="font-size:24px;font-weight:800;color:var(--primary);margin-bottom:16px">${result.label}</div>
          <button class="gm-achievement-btn" onclick="this.closest('.gm-achievement-overlay').remove()">Collect! ✨</button>
        </div>
      `;
      if (callback) callback(result);
    }, 4200);
  });
}

// ============================================
// WEEKLY CHEST
// ============================================
export function showWeeklyChest(reward) {
  playSound('achievement');
  fireConfetti(3000);
  
  const overlay = document.createElement('div');
  overlay.className = 'gm-achievement-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Weekly chest');
  overlay.innerHTML = `
    <div class="gm-achievement-card">
      <div class="gm-chest-icon">🎁</div>
      <div class="gm-achievement-label">Weekly Reward Chest!</div>
      <h3 class="gm-achievement-name">${reward.label}</h3>
      <p class="gm-achievement-desc">You've been consistent this week. Here's your reward!</p>
      <button class="gm-achievement-btn" onclick="this.closest('.gm-achievement-overlay').remove()">Claim Reward! 🎁</button>
    </div>
  `;
  
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('show'));
  const escHandler = (e) => { if (e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', escHandler); } };
  document.addEventListener('keydown', escHandler);
  if (window.lucide) window.lucide.createIcons();
}

// ============================================
// TOAST NOTIFICATION (non-blocking)
// ============================================
export function showToast(message, type = 'info', duration = 3000) {
  const container = document.querySelector('.toast-container') || document.body;
  const toast = document.createElement('div');
  toast.className = `gm-toast gm-toast-${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}
