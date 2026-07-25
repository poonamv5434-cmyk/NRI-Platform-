// ============================================
// LMSDoors — Live Classes & Webinars Hub
import { addXP, playSound } from '../gamification.js';
import { showXPPopup } from '../celebrations.js';
import { refreshIcons, safeGet, safeSet, makeClickable, showEmptyState, showErrorState } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

export function renderLiveClasses() {
  return `
    <div style="max-width:1200px;margin:0 auto;padding:12px">
      <!-- Title Header -->
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;background:linear-gradient(135deg, var(--primary-50), var(--bg-secondary));padding:20px;border-radius:var(--radius-lg);border:1px solid var(--border-light)">
        <div>
          <h2 style="font-size:24px;font-weight:800">📺 Live Learning Hub</h2>
          <p style="font-size:13px;color:var(--text-secondary);margin-top:4px">
            Join live masterclasses, ask doubts in real-time, participate in live polls, and access previous archives.
          </p>
        </div>
        <div>
          <span style="font-size:11px;background:var(--error-light);color:var(--error-dark);padding:4px 12px;border-radius:var(--radius-full);font-weight:700;display:inline-flex;align-items:center;gap:4px">
            <span style="width:6px;height:6px;background:var(--error);border-radius:50%"></span> 1 Class Live Now
          </span>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 340px;gap:24px" id="liveHubGrid">
        <!-- Left: Masterclass List -->
        <div>
          <!-- Live Now Widget -->
          <div class="cw-card" style="border:2px solid var(--error-dark);background:rgba(239,68,68,0.02);padding:20px;margin-bottom:24px;position:relative">
            <div style="display:flex;justify-content:space-between;align-items:start;margin-bottom:12px">
              <div>
                <span style="font-size:11px;font-weight:700;color:var(--error-dark);text-transform:uppercase;letter-spacing:1px">🔴 Live Stream Room</span>
                <strong style="font-size:18px;display:block;margin-top:4px;margin-bottom:6px">Physics: Rotational Mechanics (JEE Advanced Level)</strong>
                <span style="font-size:12px;color:var(--text-secondary)">By Prof. Anand Verma • 185 students active</span>
              </div>
              <button class="btn btn-primary" id="btnJoinLive" style="background:var(--error-dark);border-color:var(--error-dark);display:flex;align-items:center;gap:6px">
                <i data-lucide="video" width="16" height="16"></i> Join Room
              </button>
            </div>
            <p style="font-size:12px;color:var(--text-secondary);line-height:1.5">
              Today we are covering advanced torque calculations, moment of inertia derivations, and previous year JEE Advanced multi-correct problems.
            </p>
          </div>

          <!-- Schedule list -->
          <h3 style="font-size:16px;font-weight:700;margin-bottom:14px">Upcoming Live Classes</h3>
          <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:24px">
            ${[
              {title:'Chemistry: Coordination Compounds & Isomerism',time:'Tomorrow 4:00 PM',teacher:'Dr. Sameer Patel',badge:'Organic'},
              {title:'Math: Vector Triple Product & 3D Geometry',time:'July 25, 2:00 PM',teacher:'Prof. Manoj Sharma',badge:'Algebra'},
              {title:'English: SAT Reading Reading Comprehension Strategy',time:'July 27, 6:00 PM',teacher:'Sarah Johnson',badge:'SAT'},
            ].map(l=>`
            <div class="cw-card" style="padding:16px;display:flex;justify-content:space-between;align-items:center">
              <div>
                <strong style="font-size:14px;display:block">${l.title}</strong>
                <span style="font-size:12px;color:var(--text-tertiary);margin-top:2px">${l.teacher} • ${l.time}</span>
              </div>
              <button class="btn btn-outline btn-sm" onclick="alert('Session reminder set!')">Remind Me</button>
            </div>`).join('')}
          </div>
        </div>

        <!-- Right Sidebar: Archives -->
        <div>
          <div class="cw-card">
            <h3 style="font-size:14px;font-weight:700;margin-bottom:12px">📁 Past Class Recordings</h3>
            <div style="display:flex;flex-direction:column;gap:10px">
              ${[
                {title:'Electrostatics & Gauss Law',subject:'Physics'},
                {title:'Chemical Kinetics & Catalysts',subject:'Chemistry'},
                {title:'Limits, Continuity & Differentiability',subject:'Math'},
              ].map(r=>`
              <div style="padding:10px;background:var(--bg);border:1px solid var(--border-light);border-radius:8px;cursor:pointer" onclick="window.location.hash='#/lesson/1'">
                <strong style="font-size:12px;display:block">${r.title}</strong>
                <span style="font-size:11px;color:var(--primary);font-weight:700;margin-top:4px;display:block">Watch Recording →</span>
              </div>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Live Room Simulator View (Hidden by default) -->
      <div id="liveRoomView" style="display:none;grid-template-columns:1fr 340px;gap:24px">
        <!-- Video Stream Player -->
        <div>
          <div class="cw-card" style="padding:0;overflow:hidden;background:#000;border:none;position:relative;aspect-ratio:16/9;display:flex;align-items:center;justify-content:center">
            <div style="position:absolute;inset:0;background:radial-gradient(circle, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.8) 100%), url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&auto=format&fit=crop&q=80');background-size:cover;background-position:center;opacity:0.7"></div>
            
            <div style="position:absolute;top:16px;left:16px;z-index:2;display:flex;gap:8px">
              <span style="background:var(--error);color:white;font-size:10px;font-weight:700;padding:2px 8px;border-radius:4px">LIVE</span>
              <span style="background:rgba(0,0,0,0.6);color:white;font-size:10px;padding:2px 8px;border-radius:4px">185 viewers</span>
            </div>

            <!-- Simulated whiteboard text -->
            <div style="position:relative;z-index:2;text-align:left;color:white;padding:24px;width:100%;height:100%;display:flex;flex-direction:column;justify-content:center">
              <h3 style="font-size:20px;color:white;font-family:monospace;margin-bottom:12px">WHITEBOARD: Rotational Kinematics</h3>
              <p style="font-family:monospace;font-size:13px;color:#00ffcc">
                Torque (&tau;) = r x F = I &bull; &alpha;<br>
                Angular Acceleration (&alpha;) = d&omega;/dt = &tau; / I<br>
                For Solid Sphere: I = 2/5 &bull; M &bull; R&sup2;<br>
                For Hollow Sphere: I = 2/3 &bull; M &bull; R&sup2;
              </p>
            </div>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:16px">
            <div>
              <strong style="font-size:16px">Physics: Rotational Mechanics (Advanced)</strong>
              <span style="font-size:12px;color:var(--text-tertiary);display:block">Prof. Anand Verma is writing on the whiteboard</span>
            </div>
            <button class="btn btn-outline btn-sm" id="btnLeaveLive">Leave Room</button>
          </div>
        </div>

        <!-- Chat & Poll Sidebar -->
        <div style="display:flex;flex-direction:column;gap:20px">
          <!-- Live Poll Widget -->
          <div class="cw-card" id="livePollCard" style="border:1px solid var(--primary-200);background:linear-gradient(135deg, white, var(--primary-50))">
            <h4 style="font-size:12px;font-weight:700;color:var(--primary);margin-bottom:8px">📊 LIVE POLL</h4>
            <p style="font-size:12px;font-weight:600;margin-bottom:10px">Which has greater Moment of Inertia for same Mass & Radius?</p>
            <div style="display:flex;flex-direction:column;gap:8px">
              <button class="btn btn-outline btn-sm text-left poll-btn" data-correct="true">Hollow Sphere (2/3 MR&sup2;)</button>
              <button class="btn btn-outline btn-sm text-left poll-btn" data-correct="false">Solid Sphere (2/5 MR&sup2;)</button>
            </div>
          </div>

          <!-- Live Chat simulator -->
          <div class="cw-card" style="flex:1;display:flex;flex-direction:column;padding:16px;height:300px">
            <h4 style="font-size:12px;font-weight:700;margin-bottom:12px">💬 Live Class Chat</h4>
            <div style="flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:8px;font-size:11px" id="liveChatMessages">
              <div><strong>Karan Mehta:</strong> Sir, why is hollow sphere's moment of inertia larger?</div>
              <div><strong>Prof. Anand:</strong> Because the mass is distributed further away from the axis of rotation!</div>
              <div><strong>Rahul Sharma:</strong> Ah, makes sense. Thanks sir!</div>
            </div>
            <div style="display:flex;gap:6px;margin-top:12px">
              <input type="text" id="liveChatInput" placeholder="Send chat..." style="flex:1;padding:8px 12px;border:1px solid var(--border);border-radius:8px;font-size:11px" />
              <button class="btn btn-primary btn-sm" id="btnSendChat" style="padding:8px 12px"><i data-lucide="send" width="12" height="12"></i></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initLiveClasses() {
  try {
    const btnJoinLive = document.getElementById('btnJoinLive');
  const btnLeaveLive = document.getElementById('btnLeaveLive');
  const liveHubGrid = document.getElementById('liveHubGrid');
  const liveRoomView = document.getElementById('liveRoomView');

  if (btnJoinLive && liveHubGrid && liveRoomView) {
    btnJoinLive.addEventListener('click', () => {
      liveHubGrid.style.display = 'none';
      liveRoomView.style.display = 'grid';
    });
  }

  if (btnLeaveLive && liveHubGrid && liveRoomView) {
    btnLeaveLive.addEventListener('click', () => {
      liveRoomView.style.display = 'none';
      liveHubGrid.style.display = 'grid';
    });
  }

  // Poll responses
  const pollBtns = document.querySelectorAll('.poll-btn');
  pollBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const isCorrect = btn.getAttribute('data-correct') === 'true';
      if (isCorrect) {
        btn.style.background = 'var(--success-light)';
        btn.style.borderColor = 'var(--success)';
        btn.style.color = 'var(--success-dark)';
        btn.style.fontWeight = '700';
        addXP(50);
        showXPPopup(50, btn);
        playSound('claimed');
        alert('Correct answer in live poll! +50 XP gained.');
      } else {
        btn.style.background = 'var(--error-light)';
        btn.style.borderColor = 'var(--error)';
        btn.style.color = 'var(--error-dark)';
        playSound('wrong');
        alert('Wrong answer. Think about mass distribution!');
      }
    });
  });

  // Chat simulator
  const btnSendChat = document.getElementById('btnSendChat');
  const chatInput = document.getElementById('liveChatInput');
  const chatMessages = document.getElementById('liveChatMessages');

  if (btnSendChat && chatInput && chatMessages) {
    btnSendChat.addEventListener('click', () => {
      const val = chatInput.value.trim();
      if (!val) return;
      
      const div = document.createElement('div');
      div.innerHTML = `<strong>Me:</strong> ${val}`;
      chatMessages.appendChild(div);
      chatInput.value = '';
      chatMessages.scrollTop = chatMessages.scrollHeight;

      // Simulated auto-reply
      setTimeout(() => {
        const reply = document.createElement('div');
        reply.innerHTML = `<strong>Prof. Anand:</strong> Interesting question, we'll dive into that derivation next!`;
        chatMessages.appendChild(reply);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        if (typeof playSound !== 'undefined') playSound('claimed');
      }, 1500);
    });
  }

  refreshIcons();
  } catch(err) {
    console.error("Live classes init error:", err);
  }
}
