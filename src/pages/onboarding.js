// ============================================
// LMSDoors — Student Onboarding (#/onboarding)
// ============================================
import { getState, saveState } from '../gamification.js';
import { refreshIcons, makeClickable } from '../services/ui-utils.js';

export function renderOnboarding() {
  const state = getState();
  return `<div class="lp" style="max-width:600px;margin:40px auto;padding:24px">
    <div class="cw-card" id="onboardingWizardCard" style="padding:32px;position:relative;overflow:hidden">
      <!-- Steps Tracker -->
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:32px">
        <span style="font-size:11px;font-weight:700;color:var(--primary);text-transform:uppercase;letter-spacing:1px" id="wizardStepText">Step 1 of 4</span>
        <div style="width:120px;height:6px;background:var(--gray-200);border-radius:3px">
          <div id="wizardStepProgress" style="width:25%;height:100%;background:var(--primary);border-radius:3px;transition:width 0.3s ease"></div>
        </div>
      </div>

      <!-- Step 1: Goal/Exam Selection -->
      <div class="wizard-step" id="step1">
        <h2 style="font-size:24px;font-weight:800;margin-bottom:8px">What is your target exam?</h2>
        <p style="color:var(--text-secondary);font-size:13px;margin-bottom:24px">We will customize your daily study goals and concepts specifically for this syllabus.</p>
        <div style="display:flex;flex-direction:column;gap:12px">
          <button class="btn btn-outline btn-block select-exam-btn active" data-exam="jee" style="justify-content:flex-start;padding:16px;text-align:left">⚛️ JEE Main & Advanced (Engineering)</button>
          <button class="btn btn-outline btn-block select-exam-btn" data-exam="neet" style="justify-content:flex-start;padding:16px;text-align:left">🧬 NEET UG (Medical Admissions)</button>
          <button class="btn btn-outline btn-block select-exam-btn" data-exam="sat" style="justify-content:flex-start;padding:16px;text-align:left">📝 SAT & Advanced Placement (International)</button>
        </div>
      </div>

      <!-- Step 2: Rank Target & Level -->
      <div class="wizard-step" id="step2" style="display:none">
        <h2 style="font-size:24px;font-weight:800;margin-bottom:8px">Select your rank target</h2>
        <p style="color:var(--text-secondary);font-size:13px;margin-bottom:24px">Set a realistic or ambitious benchmark to align your mock score metrics.</p>
        <div style="display:flex;flex-direction:column;gap:16px">
          <div>
            <label for="inputTargetRank" style="font-size:11px;font-weight:700;color:var(--text-secondary);text-transform:uppercase;display:block;margin-bottom:6px">Target Rank</label>
            <input type="number" id="inputTargetRank" class="form-control" value="1000" style="width:100%;padding:12px;border:1.5px solid var(--border);border-radius:10px" />
          </div>
          <div>
            <label for="selectStudyHours" style="font-size:11px;font-weight:700;color:var(--text-secondary);text-transform:uppercase;display:block;margin-bottom:6px">Study Hours per Day</label>
            <select id="selectStudyHours" class="form-control" style="width:100%;padding:12px;border:1.5px solid var(--border);border-radius:10px">
              <option value="2-4">2-4 Hours (Standard)</option>
              <option value="4-6">4-6 Hours (Intense)</option>
              <option value="6-8">6-8 Hours (Extreme)</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Step 3: Learning Style -->
      <div class="wizard-step" id="step3" style="display:none">
        <h2 style="font-size:24px;font-weight:800;margin-bottom:8px">Your learning preference</h2>
        <p style="color:var(--text-secondary);font-size:13px;margin-bottom:24px">How do you retain complex scientific concepts best?</p>
        <div style="display:flex;flex-direction:column;gap:12px">
          <button class="btn btn-outline btn-block select-style-btn active" data-style="visual" style="justify-content:flex-start;padding:16px;text-align:left">🧠 Visual concept mapping & notes</button>
          <button class="btn btn-outline btn-block select-style-btn" data-style="practice" style="justify-content:flex-start;padding:16px;text-align:left">📝 Solving questions & mock tests</button>
          <button class="btn btn-outline btn-block select-style-btn" data-style="retention" style="justify-content:flex-start;padding:16px;text-align:left">🃏 Spaced-repetition & flashcards</button>
        </div>
      </div>

      <!-- Step 4: AI Generation -->
      <div class="wizard-step" id="step4" style="display:none;text-align:center">
        <div style="font-size:48px;margin-bottom:16px;animation:float 3s infinite">✨</div>
        <h2 style="font-size:24px;font-weight:800;margin-bottom:8px">Creating your study path</h2>
        <p style="color:var(--text-secondary);font-size:13px;margin-bottom:24px">AI is structuring your syllabus and custom daily milestones...</p>
        <div style="width:100%;height:8px;background:var(--gray-200);border-radius:4px;overflow:hidden">
          <div id="aiPlanLoadingBar" style="width:0%;height:100%;background:var(--primary);border-radius:4px"></div>
        </div>
      </div>

      <!-- Controls -->
      <div style="display:flex;justify-content:space-between;margin-top:32px" id="wizardControls">
        <button class="btn btn-ghost" id="btnWizardBack" style="visibility:hidden">Back</button>
        <button class="btn btn-primary" id="btnWizardNext">Next Step</button>
      </div>
    </div>
  </div>`;
}

export function initOnboarding() {
  let step = 1;
  const state = getState();
  
  const stepText = document.getElementById('wizardStepText');
  const stepProgress = document.getElementById('wizardStepProgress');
  const btnBack = document.getElementById('btnWizardBack');
  const btnNext = document.getElementById('btnWizardNext');
  
  const step1 = document.getElementById('step1');
  const step2 = document.getElementById('step2');
  const step3 = document.getElementById('step3');
  const step4 = document.getElementById('step4');

  let chosenExam = 'jee';
  let chosenStyle = 'visual';

  // Step 1 buttons selection
  document.querySelectorAll('.select-exam-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.select-exam-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      chosenExam = btn.getAttribute('data-exam');
    });
  });

  // Step 3 buttons selection
  document.querySelectorAll('.select-style-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.select-style-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      chosenStyle = btn.getAttribute('data-style');
    });
  });

  // Controls
  btnBack.addEventListener('click', () => {
    if (step > 1 && step < 4) {
      step--;
      updateStep();
    }
  });

  btnNext.addEventListener('click', () => {
    if (step < 3) {
      step++;
      updateStep();
    } else if (step === 3) {
      step++;
      updateStep();
      // Animate fake plan generation loading
      let percent = 0;
      const interval = setInterval(() => {
        percent += 4;
        const loadingBar = document.getElementById('aiPlanLoadingBar');
        if (loadingBar) loadingBar.style.width = percent + '%';
        if (percent >= 100) {
          clearInterval(interval);
          // Save parameters to State
          try {
            state.onboarding = state.onboarding || {};
            state.onboarding.completed = true;
            state.onboarding.exam = chosenExam;
            state.onboarding.targetRank = document.getElementById('inputTargetRank')?.value || '1000';
            state.onboarding.learningStyle = chosenStyle;
            saveState();
          } catch(e) {
            console.error(e);
          }
          
          window.location.hash = '#/dashboard';
        }
      }, 80);
    }
  });

  function updateStep() {
    stepText.textContent = `Step ${step} of 4`;
    stepProgress.style.width = (step / 4) * 100 + '%';
    
    btnBack.style.visibility = (step === 1 || step === 4) ? 'hidden' : 'visible';
    btnNext.textContent = (step === 3) ? 'Generate Plan' : 'Next Step';
    if (step === 4) btnNext.style.display = 'none';

    step1.style.display = (step === 1) ? 'block' : 'none';
    step2.style.display = (step === 2) ? 'block' : 'none';
    step3.style.display = (step === 3) ? 'block' : 'none';
    step4.style.display = (step === 4) ? 'block' : 'none';
  }
  
  refreshIcons();
}
