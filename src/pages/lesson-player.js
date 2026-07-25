// ============================================
// LMSDoors — Premium Lesson Player
// ============================================
import { addXP, playSound } from '../gamification.js';
import { showXPPopup } from '../celebrations.js';
import { refreshIcons } from '../services/ui-utils.js';

export function renderLessonPlayer(id) {
  const lessonId = id || "1";
  const lessons = {
    "1": { title: "Wave Optics — Young's Double Slit Experiment", subject: "Physics", duration: "25:40" },
    "2": { title: "Organic Chemistry — Alcohols & Ethers", subject: "Chemistry", duration: "18:15" },
    "3": { title: "Calculus — Fundamental Theorems of Derivatives", subject: "Math", duration: "32:50" }
  };

  const activeLesson = lessons[lessonId] || lessons["1"];

  return `
    <div style="max-width:1200px;margin:0 auto;padding:12px">
      <!-- Back Link & Title -->
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px">
        <a href="#/courses" style="font-size:12px;color:var(--text-tertiary);display:flex;align-items:center;gap:4px">
          <i data-lucide="arrow-left" width="14" height="14"></i> Back to Courses
        </a>
        <span style="color:var(--text-tertiary)">•</span>
        <span style="font-size:12px;color:var(--primary);font-weight:700">${activeLesson.subject}</span>
      </div>

      <div style="display:grid;grid-template-columns:1fr 360px;gap:24px">
        <!-- Left: Player + Tabs -->
        <div>
          <!-- Video Player Shell -->
          <div class="cw-card" style="padding:0;overflow:hidden;background:#000;border:none;box-shadow:var(--shadow-lg);position:relative;aspect-ratio:16/9;display:flex;align-items:center;justify-content:center">
            <div style="position:absolute;inset:0;background:radial-gradient(circle, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.8) 100%), url('https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1200&auto=format&fit=crop&q=80');background-size:cover;background-position:center;opacity:0.65"></div>
            
            <!-- Player HUD / Controls Simulator -->
            <div style="position:relative;z-index:2;text-align:center;color:white">
              <button id="btnPlayVideo" style="width:72px;height:72px;border-radius:50%;background:rgba(255,255,255,0.25);backdrop-filter:blur(8px);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;border:2px solid white;transition:all var(--transition-fast)" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                <i data-lucide="play" width="32" height="32" fill="white" style="margin-left:4px"></i>
              </button>
              <h4 style="font-size:18px;font-weight:700;text-shadow:0 2px 4px rgba(0,0,0,0.8)">${activeLesson.title}</h4>
              <span style="font-size:12px;opacity:0.8">Duration: ${activeLesson.duration}</span>
            </div>

            <!-- Video Progress Bar -->
            <div style="position:absolute;bottom:0;left:0;width:100%;height:6px;background:rgba(255,255,255,0.2);cursor:pointer">
              <div style="width:40%;height:100%;background:var(--primary);position:relative">
                <div style="position:absolute;right:-4px;top:-3px;width:12px;height:12px;border-radius:50%;background:white;box-shadow:0 2px 4px rgba(0,0,0,0.4)"></div>
              </div>
            </div>
          </div>

          <!-- Video Options / Actions -->
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:16px;margin-bottom:24px">
            <h2 style="font-size:18px;font-weight:800">${activeLesson.title}</h2>
            <div style="display:flex;gap:8px">
              <button class="btn btn-outline btn-sm" id="btnBookmarkLesson" style="display:flex;align-items:center;gap:6px">
                <i data-lucide="bookmark" width="14" height="14"></i> Bookmark
              </button>
              <button class="btn btn-primary btn-sm" id="btnCompleteLesson" style="display:flex;align-items:center;gap:6px">
                <i data-lucide="check-circle" width="14" height="14"></i> Mark Completed
              </button>
            </div>
          </div>

          <!-- Lesson Tabs (AI Summary, Transcript, Notes, Resources) -->
          <div class="cw-card" style="padding:0">
            <div style="display:flex;border-bottom:1px solid var(--border-light);background:var(--bg-secondary);border-radius:var(--radius-lg) var(--radius-lg) 0 0">
              <button class="lesson-tab active" data-tab="summary" style="padding:14px 20px;font-weight:700;font-size:13px;border-bottom:2px solid var(--primary);color:var(--primary)">✨ AI Summary</button>
              <button class="lesson-tab" data-tab="notes" style="padding:14px 20px;font-weight:600;font-size:13px;color:var(--text-secondary)">📝 Class Notes</button>
              <button class="lesson-tab" data-tab="discussion" style="padding:14px 20px;font-weight:600;font-size:13px;color:var(--text-secondary)">💬 Q&A Discussion</button>
            </div>

            <!-- Tab Content: AI Summary -->
            <div class="lesson-tab-pane" id="pane-summary" style="padding:20px;font-size:13px;line-height:1.7">
              <h4 style="font-size:14px;font-weight:700;margin-bottom:8px">Key Takeaways & Formulas</h4>
              <p style="margin-bottom:12px;color:var(--text-secondary)">
                This lesson covers the wave nature of light using the classic double-slit experiment. In this experiment, coherent light passing through two closely spaced slits produces an interference pattern of bright and dark fringes on a screen.
              </p>
              <div style="background:var(--primary-50);padding:14px;border-radius:10px;border:1px solid var(--primary-100);font-family:monospace;margin-bottom:12px">
                Fringe Width (&beta;) = &lambda;D / d<br>
                Where:<br>
                &bull; &lambda; = Wavelength of light<br>
                &bull; D = Distance between slit and screen<br>
                &bull; d = Distance between the two slits
              </div>
              <button class="btn btn-sm btn-outline" id="btnDownloadSummary">📥 Download PDF Handout</button>
            </div>

            <!-- Tab Content: Class Notes -->
            <div class="lesson-tab-pane" id="pane-notes" style="padding:20px;font-size:13px;line-height:1.7;display:none">
              <h4 style="font-size:14px;font-weight:700;margin-bottom:8px">Young's Double Slit Experiment Derivation</h4>
              <p style="color:var(--text-secondary)">
                To find the path difference between the waves arriving at point P on the screen:<br>
                &Delta;x = d &bull; sin(&theta;) &approx; d &bull; y / D<br>
                For constructive interference (Bright Fringes): &Delta;x = n&lambda; &rArr; y_n = n&lambda;D / d.<br>
                For destructive interference (Dark Fringes): &Delta;x = (n + &frac12;)&lambda; &rArr; y_n = (n + &frac12;)&lambda;D / d.
              </p>
            </div>

            <!-- Tab Content: Discussion -->
            <div class="lesson-tab-pane" id="pane-discussion" style="padding:20px;display:none">
              <div style="display:flex;flex-direction:column;gap:12px">
                <div style="display:flex;gap:10px">
                  <div style="width:32px;height:32px;border-radius:50%;background:var(--gray-300);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:bold">AR</div>
                  <div style="flex:1">
                    <strong style="font-size:12px;display:block">Amit Roy</strong>
                    <p style="font-size:12px;color:var(--text-secondary);margin-top:2px">Does this formula hold if the entire apparatus is submerged in water?</p>
                  </div>
                </div>
                <div style="display:flex;gap:10px;margin-left:24px;border-left:2px solid var(--border-light);padding-left:12px">
                  <div style="width:28px;height:28px;border-radius:50%;background:var(--gradient-primary);display:flex;align-items:center;justify-content:center;color:white;font-size:10px;font-weight:bold">AI</div>
                  <div style="flex:1">
                    <strong style="font-size:11px;display:block">AI Tutor</strong>
                    <p style="font-size:11px;color:var(--text-secondary);margin-top:2px">Yes, but the wavelength decreases to &lambda;' = &lambda; / &mu; (where &mu; is the refractive index of water), so the fringe width decreases!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Lesson Playlist & Interactive Quiz -->
        <div style="display:flex;flex-direction:column;gap:20px">
          <!-- Quiz Trigger widget -->
          <div class="cw-card" id="lessonQuizCard" style="border:1px solid var(--primary-200);background:linear-gradient(135deg, white, var(--primary-50))">
            <h4 style="font-size:13px;font-weight:700;color:var(--primary);margin-bottom:8px">💡 Interactive Quick Check</h4>
            <p style="font-size:12px;margin-bottom:12px">Wavelength increases. What happens to the fringe width?</p>
            <div style="display:flex;flex-direction:column;gap:8px">
              <button class="btn btn-outline btn-sm btn-block text-left option-check" data-correct="true">Fringe width increases</button>
              <button class="btn btn-outline btn-sm btn-block text-left option-check" data-correct="false">Fringe width decreases</button>
              <button class="btn btn-outline btn-sm btn-block text-left option-check" data-correct="false">No change</button>
            </div>
          </div>

          <!-- Playlist -->
          <div class="cw-card">
            <h4 style="font-size:14px;font-weight:700;margin-bottom:12px">📚 Chapter Lessons</h4>
            <div style="display:flex;flex-direction:column;gap:8px">
              <a href="#/lesson/1" style="display:flex;align-items:center;justify-content:space-between;padding:10px;border-radius:8px;background:var(--bg-hover);border:1px solid var(--primary-200);text-decoration:none;color:inherit">
                <div style="font-size:12px"><strong>1. Young's Double Slit</strong></div>
                <span style="font-size:11px;color:var(--primary);font-weight:700">Playing</span>
              </a>
              <a href="#/lesson/2" style="display:flex;align-items:center;justify-content:space-between;padding:10px;border-radius:8px;border:1px solid var(--border-light);text-decoration:none;color:inherit">
                <div style="font-size:12px">2. Alcohols & Ethers</div>
                <span style="font-size:11px;color:var(--text-tertiary)">18 min</span>
              </a>
              <a href="#/lesson/3" style="display:flex;align-items:center;justify-content:space-between;padding:10px;border-radius:8px;border:1px solid var(--border-light);text-decoration:none;color:inherit">
                <div style="font-size:12px">3. Derivative Theorems</div>
                <span style="font-size:11px;color:var(--text-tertiary)">32 min</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initLessonPlayer() {
  // Tab Switching
  const tabs = document.querySelectorAll('.lesson-tab');
  const panes = document.querySelectorAll('.lesson-tab-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.style.borderBottom = 'none';
        t.style.color = 'var(--text-secondary)';
      });
      panes.forEach(p => p.style.display = 'none');

      tab.classList.add('active');
      tab.style.borderBottom = '2px solid var(--primary)';
      tab.style.color = 'var(--primary)';
      
      const pane = document.getElementById('pane-' + tab.getAttribute('data-tab'));
      if (pane) pane.style.display = 'block';
    });
  });

  // Quiz Options Check
  const options = document.querySelectorAll('.option-check');
  options.forEach(opt => {
    opt.addEventListener('click', () => {
      const isCorrect = opt.getAttribute('data-correct') === 'true';
      if (isCorrect) {
        opt.style.background = 'var(--success-light)';
        opt.style.borderColor = 'var(--success)';
        opt.style.color = 'var(--success-dark)';
        opt.style.fontWeight = '700';
        addXP(50);
        showXPPopup(50, opt);
        playSound('claimed');
        alert('Correct answer! +50 XP earned.');
      } else {
        opt.style.background = 'var(--error-light)';
        opt.style.borderColor = 'var(--error)';
        opt.style.color = 'var(--error-dark)';
        playSound('wrong');
        alert('Wrong answer. Try again!');
      }
    });
  });

  // Buttons Action
  const btnPlay = document.getElementById('btnPlayVideo');
  if (btnPlay) {
    btnPlay.addEventListener('click', () => {
      playSound('claimed');
      alert('Simulating premium high-resolution video stream playback...');
    });
  }

  const btnComplete = document.getElementById('btnCompleteLesson');
  if (btnComplete) {
    btnComplete.addEventListener('click', () => {
      addXP(100);
      showXPPopup(100, btnComplete);
      playSound('levelup');
      alert('Lesson Completed! +100 XP gained.');
    });
  }

  refreshIcons();
}
