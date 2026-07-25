// ============================================
// LMSDoors — AI Tutor Page
// ============================================
import { refreshIcons, safeGet, makeClickable } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

const sampleResponses = [
  `Great question! Let me break this down for you.\n\nThe key concept here involves understanding the relationship between force and energy. Remember that Work = Force × Displacement × cos(θ).\n\nWhen solving problems like these, always start by identifying the forces acting on the object, then apply Newton's second law to find acceleration.\n\nWould you like me to walk through a specific numerical example?`,

  `That's a fundamental concept in organic chemistry!\n\nThe mechanism involves three steps:\n1. **Electrophilic addition** — the carbocation intermediate forms\n2. **Nucleophilic attack** — the nucleophile attacks the carbocation\n3. **Deprotonation** — the final product is formed\n\nMarkovnikov's rule helps predict the major product: the hydrogen adds to the carbon with more hydrogens.\n\nShall I explain the stereochemistry aspect too?`,

  `Here's a structured approach to solve this type of problem:\n\n**Step 1:** Identify the given values and what needs to be found\n**Step 2:** Choose the appropriate formula\n**Step 3:** Substitute and solve\n\nFor this specific topic, remember the formula:\nΔG = ΔH - TΔS\n\nThis tells us whether a reaction is spontaneous at a given temperature.\n\nDo you want me to solve a practice problem on this topic?`
];

export function renderAITutor() {
  return `
    <div class="ai-tutor-page">
      <!-- Header -->
      <div class="section-header" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-6);">
        <div>
          <div style="display: flex; align-items: center; gap: var(--space-3);">
            <h3>AI Tutor</h3>
            <span class="badge badge-primary" style="display: flex; align-items: center; gap: 4px;">
              <i data-lucide="sparkles" width="12" height="12"></i>
              Powered by AI
            </span>
          </div>
          <p style="margin-top: var(--space-2);">Your personal study assistant for JEE, NEET, SAT and more. Ask any doubt, get instant explanations.</p>
        </div>
        <!-- 3D Orb Visualizer -->
        <div style="position:relative;width:70px;height:70px;flex-shrink:0;overflow:hidden;border-radius:50%;background:rgba(91,76,255,0.05);border:1px solid var(--primary-200)">
          <canvas id="aiOrbCanvas" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas>
        </div>
      </div>

      <!-- Feature Cards Row -->
      <div class="grid-responsive-4" style="gap: var(--space-4); margin-bottom: var(--space-8);">
        <div class="card" style="padding: var(--space-4); text-align: center; cursor: pointer;" tabindex="0" role="button" aria-label="Doubt Solver">
          <div class="card-icon purple" style="margin: 0 auto var(--space-3);">
            <i data-lucide="message-circle-question" width="20" height="20"></i>
          </div>
          <h6 style="font-size: var(--text-sm); font-weight: 600;">Doubt Solver</h6>
          <p style="font-size: var(--text-xs); color: var(--text-tertiary); margin-top: 4px;">Ask any question</p>
        </div>
        <div class="card" style="padding: var(--space-4); text-align: center; cursor: pointer;" tabindex="0" role="button" aria-label="Doubt Solver">
          <div class="card-icon blue" style="margin: 0 auto var(--space-3);">
            <i data-lucide="image" width="20" height="20"></i>
          </div>
          <h6 style="font-size: var(--text-sm); font-weight: 600;">Image Upload</h6>
          <p style="font-size: var(--text-xs); color: var(--text-tertiary); margin-top: 4px;">Scan & solve</p>
        </div>
        <div class="card" style="padding: var(--space-4); text-align: center; cursor: pointer;" tabindex="0" role="button" aria-label="Doubt Solver">
          <div class="card-icon green" style="margin: 0 auto var(--space-3);">
            <i data-lucide="calendar-check" width="20" height="20"></i>
          </div>
          <h6 style="font-size: var(--text-sm); font-weight: 600;">Study Planner</h6>
          <p style="font-size: var(--text-xs); color: var(--text-tertiary); margin-top: 4px;">Personalized plans</p>
        </div>
        <div class="card" style="padding: var(--space-4); text-align: center; cursor: pointer;" tabindex="0" role="button" aria-label="Doubt Solver">
          <div class="card-icon orange" style="margin: 0 auto var(--space-3);">
            <i data-lucide="lightbulb" width="20" height="20"></i>
          </div>
          <h6 style="font-size: var(--text-sm); font-weight: 600;">Recommendations</h6>
          <p style="font-size: var(--text-xs); color: var(--text-tertiary); margin-top: 4px;">Smart suggestions</p>
        </div>
      </div>

      <!-- Chat Interface -->
      <div class="chat-container" style="background: white; border: 1px solid var(--border); border-radius: var(--radius-xl); overflow: hidden; height: auto; max-height: none;">
        <!-- Chat Messages -->
        <div class="chat-messages" id="chatMessages" style="padding: var(--space-6); max-height: 480px; overflow-y: auto;">
          <!-- AI Welcome -->
          <div class="chat-message ai">
            <div class="chat-avatar" style="background: var(--primary-100); color: var(--primary);">
              <i data-lucide="bot" width="14" height="14"></i>
            </div>
            <div class="chat-bubble">Hello! I'm your AI study assistant. Ask me any doubt about JEE, NEET, or any exam. I can explain concepts, solve problems, and create study plans for you.</div>
          </div>

          <!-- User Message -->
          <div class="chat-message user">
            <div class="chat-avatar" style="background: var(--gradient-primary); color: white;">RS</div>
            <div class="chat-bubble">Can you explain the concept of electromagnetic induction?</div>
          </div>

          <!-- AI Response -->
          <div class="chat-message ai">
            <div class="chat-avatar" style="background: var(--primary-100); color: var(--primary);">
              <i data-lucide="bot" width="14" height="14"></i>
            </div>
            <div class="chat-bubble">
              <strong>Electromagnetic Induction</strong> is the process by which a changing magnetic flux through a conductor induces an electromotive force (EMF).<br><br>
              <strong>Faraday's Law:</strong> ε = −dΦ/dt<br><br>
              This means the induced EMF is equal to the negative rate of change of magnetic flux. The negative sign represents Lenz's Law — the induced current opposes the change that produces it.<br><br>
              <strong>Key factors that affect induced EMF:</strong><br>
              • Rate of change of magnetic flux<br>
              • Number of turns in the coil<br>
              • Strength of the magnetic field<br>
              • Area of the coil<br><br>
              Would you like me to walk through a numerical problem on this topic?
            </div>
          </div>

          <!-- User Message -->
          <div class="chat-message user">
            <div class="chat-avatar" style="background: var(--gradient-primary); color: white;">RS</div>
            <div class="chat-bubble">What are the applications of electromagnetic induction?</div>
          </div>

          <!-- AI Response -->
          <div class="chat-message ai">
            <div class="chat-avatar" style="background: var(--primary-100); color: var(--primary);">
              <i data-lucide="bot" width="14" height="14"></i>
            </div>
            <div class="chat-bubble">
              Electromagnetic induction has many important real-world applications:<br><br>
              <strong>1. Electric Generators</strong> — Convert mechanical energy to electrical energy using rotating coils in magnetic fields<br><br>
              <strong>2. Transformers</strong> — Step up or step down AC voltage for power transmission and distribution<br><br>
              <strong>3. Induction Motors</strong> — Used in fans, pumps, compressors — the workhorse of industry<br><br>
              <strong>4. Induction Cooktops</strong> — Generate eddy currents in cookware for efficient heating<br><br>
              <strong>5. Wireless Charging</strong> — Your phone charger uses mutual induction between coils<br><br>
              <strong>6. Metal Detectors</strong> — Detect metallic objects using changes in induced current<br><br>
              This topic carries 2–3 questions in JEE Main every year. Should I share some previous year questions?
            </div>
          </div>
        </div>

        <!-- Quick Action Prompt Chips -->
        <div style="padding: 10px 20px; background: var(--bg-secondary); border-top: 1px solid var(--border); display: flex; gap: 8px; overflow-x: auto; white-space: nowrap">
          <button class="btn btn-outline btn-xs btn-prompt-action" data-prompt="Explain this concept simply using a real-world analogy.">💡 Explain Simply</button>
          <button class="btn btn-outline btn-xs btn-prompt-action" data-prompt="Provide a rigorous academic deep dive and derivation of this topic.">🔬 Explain Deeply</button>
          <button class="btn btn-outline btn-xs btn-prompt-action" data-prompt="Generate 5 multiple choice practice questions on this topic.">📝 Generate 5 MCQs</button>
          <button class="btn btn-outline btn-xs btn-prompt-action" data-prompt="Show a summary of all formulas and definitions for this chapter.">📐 Formula Sheet</button>
        </div>

        <!-- Chat Input Area -->
        <div class="chat-input-area" style="padding: var(--space-4) var(--space-6); border-top: 1px solid var(--border); display: flex; align-items: center; gap: 12px">
          <button class="header-icon-btn" id="btnUploadImage" title="Upload doubt image or PDF" style="flex-shrink: 0; color: var(--text-secondary)">
            <i data-lucide="paperclip" width="18" height="18"></i>
          </button>
          <textarea class="chat-input" id="chatInput" rows="1" placeholder="Ask your doubt here..." style="resize: none; flex: 1; min-height: 38px; max-height: 120px"></textarea>
          <button class="header-icon-btn" id="btnVoiceMode" title="Voice Doubt Input" style="flex-shrink: 0; color: var(--text-secondary)">
            <i data-lucide="mic" id="micNormal" width="18" height="18"></i>
            <i data-lucide="mic-off" id="micActive" width="18" height="18" style="display:none; color:var(--error)"></i>
          </button>
          <button class="btn btn-primary" id="chatSendBtn" style="flex-shrink: 0">
            <i data-lucide="send" width="16" height="16"></i>
          </button>
        </div>
      </div>

      <!-- Suggested Questions -->
      <div style="margin-top: var(--space-5); display: flex; flex-wrap: wrap; gap: var(--space-2);">
        <span style="font-size: var(--text-xs); color: var(--text-tertiary); padding: 6px 0;">Try asking:</span>
        <button class="chip suggested-q">Explain Newton's Laws of Motion</button>
        <button class="chip suggested-q">What is the difference between SN1 and SN2 reactions?</button>
        <button class="chip suggested-q">Solve: ∫ x²·sin(x) dx</button>
        <button class="chip suggested-q">Create a 30-day JEE study plan</button>
        <button class="chip suggested-q">NEET Biology: Human Reproduction summary</button>
      </div>
    </div>
  `;
}

export function initAITutor() {
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const chatSendBtn = document.getElementById('chatSendBtn');
  let responseIndex = 0;

  function addMessage(text, isUser) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-message ${isUser ? 'user' : 'ai'}`;
    msgDiv.style.animation = 'fadeInUp 0.3s ease';

    if (isUser) {
      msgDiv.innerHTML = `
        <div class="chat-avatar" style="background: var(--gradient-primary); color: white;">RS</div>
        <div class="chat-bubble">${text}</div>
      `;
    } else {
      msgDiv.innerHTML = `
        <div class="chat-avatar" style="background: var(--primary-100); color: var(--primary);">
          <i data-lucide="bot" width="14" height="14"></i>
        </div>
        <div class="chat-bubble">${text.replace(/\n/g, '<br>')}</div>
      `;
    }
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    refreshIcons();
  }

  function showTypingIndicator() {
    const typing = document.createElement('div');
    typing.className = 'chat-message ai';
    typing.id = 'typingIndicator';
    typing.style.animation = 'fadeInUp 0.3s ease';
    typing.innerHTML = `
      <div class="chat-avatar" style="background: var(--primary-100); color: var(--primary);">
        <i data-lucide="bot" width="14" height="14"></i>
      </div>
      <div class="chat-bubble" style="display: flex; gap: 4px; align-items: center; padding: 16px 20px;">
        <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--text-tertiary); animation: pulse 1s infinite;"></span>
        <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--text-tertiary); animation: pulse 1s infinite 0.2s;"></span>
        <span style="width: 6px; height: 6px; border-radius: 50%; background: var(--text-tertiary); animation: pulse 1s infinite 0.4s;"></span>
      </div>
    `;
    chatMessages.appendChild(typing);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    refreshIcons();
  }

  function removeTypingIndicator() {
    const typing = document.getElementById('typingIndicator');
    if (typing) typing.remove();
  }

  function handleSend() {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, true);
    chatInput.value = '';

    showTypingIndicator();

    setTimeout(() => {
      removeTypingIndicator();
      const response = sampleResponses[responseIndex % sampleResponses.length];
      addMessage(response, false);
      responseIndex++;
    }, 1500);
  }

  if (chatSendBtn) {
    chatSendBtn.addEventListener('click', handleSend);
  }

  if (chatInput) {
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    });
    // Auto-resize textarea
    chatInput.addEventListener('input', () => {
      chatInput.style.height = 'auto';
      chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
    });
  }

  // Suggested questions
  document.querySelectorAll('.suggested-q').forEach(chip => {
    chip.addEventListener('click', () => {
      chatInput.value = chip.textContent;
      handleSend();
    });
  });

  // Prompt action chips
  document.querySelectorAll('.btn-prompt-action').forEach(chip => {
    chip.addEventListener('click', () => {
      const prompt = chip.getAttribute('data-prompt');
      chatInput.value = prompt;
      handleSend();
    });
  });

  // Voice Mode Simulator
  const btnVoice = document.getElementById('btnVoiceMode');
  const micNormal = document.getElementById('micNormal');
  const micActive = document.getElementById('micActive');
  let isVoiceActive = false;

  if (btnVoice) {
    btnVoice.addEventListener('click', () => {
      isVoiceActive = !isVoiceActive;
      if (isVoiceActive) {
        micNormal.style.display = 'none';
        micActive.style.display = 'block';
        chatInput.placeholder = "Listening... Speak your academic doubt now.";
        if (typeof playSound !== 'undefined') playSound('claimed');
      } else {
        micNormal.style.display = 'block';
        micActive.style.display = 'none';
        chatInput.placeholder = "Ask your doubt here...";
        if (typeof playSound !== 'undefined') playSound('claimed');
      }
    });
  }

  // Image Doubt Uploader Simulator
  const btnUpload = document.getElementById('btnUploadImage');
  if (btnUpload) {
    btnUpload.addEventListener('click', () => {
      alert("Simulating Photo Doubt solver: Choose an image or PDF containing your exam question.");
    });
  }

  refreshIcons();

  // Render 3D AI Orb Visualizer (Three.js)
  const canvas = document.getElementById('aiOrbCanvas');
  if (canvas && typeof THREE !== 'undefined' && window.innerWidth > 768) {
    let animationFrameId;
    let typingGlow = 1.0;
    
    // Listen to input keystrokes
    if (chatInput) {
      chatInput.addEventListener('input', () => {
        typingGlow = 2.4;
      });
    }

    const scene = new THREE.Scene();
    const width = 70;
    const height = 70;
    
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x7c6bff, 1.5, 10);
    pointLight.position.set(2, 2, 2);
    scene.add(pointLight);

    // Glowing morphing wireframe sphere
    const geometry = new THREE.SphereGeometry(1.5, 24, 24);
    const material = new THREE.MeshPhongMaterial({
      color: 0x5b4cff,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
      shininess: 100
    });

    const orb = new THREE.Mesh(geometry, material);
    scene.add(orb);

    // Animation Loop
    let clock = new THREE.Clock();
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      
      // Keystroke decay interpolation
      typingGlow += (1.0 - typingGlow) * 0.05;
      
      const speedMultiplier = isVoiceActive ? 3.0 : typingGlow;
      
      orb.rotation.y += 0.01 * speedMultiplier;
      orb.rotation.x += 0.005 * speedMultiplier;
      
      // Dynamic morph wave scaling
      const baseScale = 1.0 + Math.sin(elapsed * 2 * speedMultiplier) * 0.08;
      orb.scale.set(baseScale, baseScale, baseScale);
      
      // Change color based on status
      if (isVoiceActive) {
        material.color.setHex(0xef4444); // Red/pink for recording
      } else if (typingGlow > 1.2) {
        material.color.setHex(0x10b981); // Green while active typing
      } else {
        material.color.setHex(0x5b4cff); // Default branding purple
      }

      renderer.render(scene, camera);
    };
    animate();

    const cleanUp = () => {
      cancelAnimationFrame(animationFrameId);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      window.removeEventListener('hashchange', cleanUp);
    };
    window.addEventListener('hashchange', cleanUp);
  }
}
