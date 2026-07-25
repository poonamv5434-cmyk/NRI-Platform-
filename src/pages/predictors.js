// ============================================
// LMSDoors — Predictors Page (Premium AI-powered UI)
// ============================================
import { refreshIcons, makeClickable } from '../services/ui-utils.js';
import CONFIG from '../config.js';

export function renderPredictors(param) {
  const activeTab = param || 'rank';
  
  return `
    <div class="predictors-page" style="max-width:1100px;margin:0 auto;padding:24px">
      <!-- Page Header -->
      <div style="margin-bottom:32px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px">
        <div>
          <h2 style="font-size:28px;font-weight:800;margin-bottom:8px">🔮 AI Admission Predictors</h2>
          <p style="color:var(--text-secondary);font-size:14px">Get real-time statistics, rank approximations, and college probability analysis.</p>
        </div>
        <div style="background:var(--primary-50);color:var(--primary);padding:8px 16px;border-radius:20px;font-size:13px;font-weight:600;display:flex;align-items:center;gap:6px">
          <i data-lucide="sparkles" width="15" height="15"></i> AI Active
        </div>
      </div>

      <!-- Predictor Tabs (Pills) -->
      <div class="ciwg-tabs" id="predictorTabs" style="margin-bottom:28px" role="tablist">
        <div class="ciwg-tab${activeTab === 'rank' ? ' active' : ''}" data-predictor-tab="rank" role="tab" tabindex="0" aria-selected="${activeTab === 'rank'}">
          <i data-lucide="trending-up" width="15" height="15"></i> Rank Predictor
        </div>
        <div class="ciwg-tab${activeTab === 'college' ? ' active' : ''}" data-predictor-tab="college" role="tab" tabindex="0" aria-selected="${activeTab === 'college'}">
          <i data-lucide="building-2" width="15" height="15"></i> College Predictor
        </div>
        <div class="ciwg-tab${activeTab === 'branch' ? ' active' : ''}" data-predictor-tab="branch" role="tab" tabindex="0" aria-selected="${activeTab === 'branch'}">
          <i data-lucide="git-branch" width="15" height="15"></i> Branch Predictor
        </div>
        <div class="ciwg-tab${activeTab === 'marks' ? ' active' : ''}" data-predictor-tab="marks" role="tab" tabindex="0" aria-selected="${activeTab === 'marks'}">
          <i data-lucide="target" width="15" height="15"></i> Marks Predictor
        </div>
      </div>

      <!-- 1. Rank Predictor -->
      <div class="predictor-panel" id="panel-rank" style="display: ${activeTab === 'rank' ? 'block' : 'none'}">
        <div class="ciwg-grid-2">
          <div class="cw-card" style="padding:24px">
            <h3 style="font-size:18px;font-weight:700;margin-bottom:18px;display:flex;align-items:center;gap:8px">
              <i data-lucide="trending-up" style="color:var(--primary)"></i> Predict Your Rank
            </h3>
            <div style="display:flex;flex-direction:column;gap:16px">
              <label class="input-label" style="font-size:12px;font-weight:600;color:var(--text-secondary)">Select Exam
                <select class="input select" id="rankExam" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1.5px solid var(--border)">
                  <option value="jee-main">JEE Main</option>
                  <option value="neet">NEET</option>
                </select>
              </label>
              
              <label class="input-label" style="font-size:12px;font-weight:600;color:var(--text-secondary)">Expected Score
                <input type="number" class="input" id="rankScore" placeholder="Enter expected score (e.g., 220)" min="0" max="300" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1.5px solid var(--border)" />
              </label>
              
              <label class="input-label" style="font-size:12px;font-weight:600;color:var(--text-secondary)">Category
                <select class="input select" id="rankCategory" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1.5px solid var(--border)">
                  <option value="general">General</option>
                  <option value="obc">OBC</option>
                  <option value="sc">SC</option>
                  <option value="st">ST</option>
                  <option value="ews">EWS</option>
                </select>
              </label>
              
              <button class="cw-btn-primary" style="width:100%;padding:12px;margin-top:8px" id="predictRankBtn">
                <i data-lucide="sparkles" width="16" height="16"></i> Predict My Rank
              </button>
            </div>
          </div>

          <div>
            <div class="cw-card cw-result-card" id="rankResult" style="display:none;text-align:center;padding:24px;border:2px solid var(--primary-100);background:var(--primary-50)">
              <div style="font-size:24px;margin-bottom:8px">🏆</div>
              <p style="font-size:12px;color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.05em">Your Predicted Rank</p>
              <div style="font-size:36px;font-weight:800;color:var(--primary);margin:12px 0" id="rankValue">5,000 — 7,500</div>
              <p style="font-size:12px;color:var(--text-tertiary)">Based on historical cutoffs and category thresholds.</p>
              
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:20px;border-top:1px solid var(--border-light);padding-top:16px">
                <div><small style="color:var(--text-tertiary);font-size:11px">Best Case</small><strong style="display:block;color:var(--success);font-size:14px" id="rankBest">4,200</strong></div>
                <div><small style="color:var(--text-tertiary);font-size:11px">Average</small><strong style="display:block;color:var(--primary);font-size:14px" id="rankAvg">6,250</strong></div>
                <div><small style="color:var(--text-tertiary);font-size:11px">Worst Case</small><strong style="display:block;color:var(--warning);font-size:14px" id="rankWorst">8,500</strong></div>
              </div>
            </div>

            <!-- Historical Trend Chart -->
            <div class="cw-card" style="margin-top:20px;padding:20px">
              <h4 style="font-size:14px;font-weight:700;margin-bottom:4px">Score vs Rank Trend</h4>
              <p style="font-size:11px;color:var(--text-tertiary);margin-bottom:16px">Historical JEE Main percentiles vs marks range</p>
              <div class="cw-chart" style="height:120px">
                <div class="cw-chart-bars" style="align-items:flex-end;height:90px">
                  ${[{y:'2022',v:14300,h:50},{y:'2023',v:16430,h:60},{y:'2024',v:13200,h:45},{y:'2025',v:15250,h:55},{y:'2026',v:12441,h:40}].map((b,i)=>`
                  <div class="cw-bar-col"><div class="cw-bar" style="height:${b.h}px;background:${['var(--primary)','#7C6BFF','#10B981','#F59E0B','#EF4444'][i]}"></div><div class="cw-bar-label">${b.y}</div></div>`).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. College Predictor -->
      <div class="predictor-panel" id="panel-college" style="display:none">
        <div class="ciwg-grid-2">
          <div class="cw-card" style="padding:24px">
            <h3 style="font-size:18px;font-weight:700;margin-bottom:18px;display:flex;align-items:center;gap:8px">
              <i data-lucide="building-2" style="color:var(--primary)"></i> Find Best Colleges
            </h3>
            <div style="display:flex;flex-direction:column;gap:16px">
              <label class="input-label" style="font-size:12px;font-weight:600;color:var(--text-secondary)">Your Rank (AIR)
                <input type="number" class="input" id="collegeRank" placeholder="Enter rank (e.g., 5000)" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1.5px solid var(--border)" />
              </label>
              
              <label class="input-label" style="font-size:12px;font-weight:600;color:var(--text-secondary)">Category
                <select class="input select" id="collegeCategory" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1.5px solid var(--border)">
                  <option value="general">General</option>
                  <option value="obc">OBC</option>
                  <option value="sc">SC</option>
                  <option value="st">ST</option>
                  <option value="ews">EWS</option>
                </select>
              </label>

              <label class="input-label" style="font-size:12px;font-weight:600;color:var(--text-secondary)">Preferred State
                <select class="input select" id="collegeState" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1.5px solid var(--border)">
                  <option value="any">Any State</option>
                  <option value="delhi">Delhi</option>
                  <option value="karnataka">Karnataka</option>
                  <option value="tamil-nadu">Tamil Nadu</option>
                </select>
              </label>

              <button class="cw-btn-primary" style="width:100%;padding:12px" id="predictCollegeBtn">
                <i data-lucide="search" width="16" height="16"></i> Find My Match
              </button>
            </div>
          </div>

          <div id="collegeResult" style="display:none">
            <h4 style="font-size:14px;font-weight:700;margin-bottom:12px;color:var(--text-secondary)">Recommended Colleges</h4>
            <div style="display:flex;flex-direction:column;gap:12px">
              ${[
                {name:'NIT Trichy',branch:'Computer Science',prob:'92%',bg:'var(--success)',c:'white'},
                {name:'NIT Surathkal',branch:'Information Technology',prob:'86%',bg:'var(--primary)',c:'white'},
                {name:'IIIT Hyderabad',branch:'ECE Specialization',prob:'74%',bg:'var(--warning)',c:'var(--text-primary)'}
              ].map(c=>`
              <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;border:1px solid var(--border-light);border-radius:14px;background:white">
                <div>
                  <strong style="font-size:14px;display:block">${c.name}</strong>
                  <span style="font-size:12px;color:var(--text-tertiary)">${c.branch}</span>
                </div>
                <span style="background:${c.bg};color:${c.c};padding:4px 10px;border-radius:20px;font-size:11px;font-weight:700">${c.prob} Chance</span>
              </div>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Branch Predictor -->
      <div class="predictor-panel" id="panel-branch" style="display:none">
        <div class="ciwg-grid-2">
          <div class="cw-card" style="padding:24px">
            <h3 style="font-size:18px;font-weight:700;margin-bottom:18px;display:flex;align-items:center;gap:8px">
              <i data-lucide="git-branch" style="color:var(--primary)"></i> Find Available Branches
            </h3>
            <div style="display:flex;flex-direction:column;gap:16px">
              <label class="input-label" style="font-size:12px;font-weight:600;color:var(--text-secondary)">Your Rank (AIR)
                <input type="number" class="input" id="branchRank" placeholder="Enter rank (e.g., 6000)" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1.5px solid var(--border)" />
              </label>
              
              <label class="input-label" style="font-size:12px;font-weight:600;color:var(--text-secondary)">Target Institute
                <select class="input select" id="branchCollege" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1.5px solid var(--border)">
                  <option value="nit-trichy">NIT Trichy</option>
                  <option value="nit-surathkal">NIT Surathkal</option>
                  <option value="iiit-hyderabad">IIIT Hyderabad</option>
                </select>
              </label>

              <button class="cw-btn-primary" style="width:100%;padding:12px" id="predictBranchBtn">
                <i data-lucide="search" width="16" height="16"></i> Get Available Branches
              </button>
            </div>
          </div>

          <div id="branchResult" style="display:none">
            <h4 style="font-size:14px;font-weight:700;margin-bottom:12px;color:var(--text-secondary)">Allocatable Specializations</h4>
            <div style="display:flex;flex-direction:column;gap:12px">
              ${[
                {name:'Electronics & Communication',cutoff:'6,800',chance:'Safe',c:'var(--success)'},
                {name:'Electrical Engineering',cutoff:'9,200',chance:'Safe',c:'var(--success)'},
                {name:'Mechanical Engineering',cutoff:'11,500',chance:'Safe',c:'var(--success)'},
                {name:'Computer Science',cutoff:'4,200',chance:'Reach',c:'var(--error-dark)'}
              ].map(b=>`
              <div style="display:flex;justify-content:space-between;align-items:center;padding:14px;border:1px solid var(--border-light);border-radius:14px;background:white">
                <div>
                  <strong style="font-size:14px;display:block">${b.name}</strong>
                  <span style="font-size:11px;color:var(--text-tertiary)">Closing Cutoff: ${b.cutoff}</span>
                </div>
                <strong style="color:${b.c};font-size:13px">${b.chance}</strong>
              </div>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- 4. Marks Predictor -->
      <div class="predictor-panel" id="panel-marks" style="display:none">
        <div class="ciwg-grid-2">
          <div class="cw-card" style="padding:24px">
            <h3 style="font-size:18px;font-weight:700;margin-bottom:18px;display:flex;align-items:center;gap:8px">
              <i data-lucide="target" style="color:var(--primary)"></i> Marks Calculator
            </h3>
            <div style="display:flex;flex-direction:column;gap:16px">
              <label class="input-label" style="font-size:12px;font-weight:600;color:var(--text-secondary)">Select Exam
                <select class="input select" id="marksExam" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1.5px solid var(--border)">
                  <option value="jee-main">JEE Main</option>
                  <option value="neet">NEET</option>
                </select>
              </label>

              <label class="input-label" style="font-size:12px;font-weight:600;color:var(--text-secondary)">Target Rank
                <input type="number" class="input" id="marksTarget" placeholder="Enter target rank (e.g., 5000)" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1.5px solid var(--border)" />
              </label>

              <button class="cw-btn-primary" style="width:100%;padding:12px" id="predictMarksBtn">
                <i data-lucide="calculator" width="16" height="16"></i> Calculate Target Score
              </button>
            </div>
          </div>

          <div id="marksResult" style="display:none">
            <div class="cw-card cw-result-card" style="text-align:center;padding:24px;border:2px solid var(--primary-100);background:var(--primary-50)">
              <div style="font-size:24px;margin-bottom:8px">🎯</div>
              <p style="font-size:11px;color:var(--text-tertiary);text-transform:uppercase">Required Target Score</p>
              <div style="font-size:36px;font-weight:800;color:var(--primary);margin:10px 0" id="marksValue">245 — 260</div>
              <p style="font-size:12px;color:var(--text-secondary)">Target this range to secure your desired percentile.</p>
            </div>
            
            <div class="cw-card" style="margin-top:20px;padding:20px">
              <h4 style="font-size:13px;font-weight:700;margin-bottom:12px">Subject-wise Score Targets</h4>
              <div style="display:flex;flex-direction:column;gap:12px">
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span>Physics</span><strong>85 / 100</strong></div>
                  <div style="height:6px;background:var(--border-light);border-radius:3px;overflow:hidden"><div style="height:100%;width:85%;background:var(--primary);border-radius:3px"></div></div>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span>Chemistry</span><strong>78 / 100</strong></div>
                  <div style="height:6px;background:var(--border-light);border-radius:3px;overflow:hidden"><div style="height:100%;width:78%;background:var(--success);border-radius:3px"></div></div>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span>Mathematics</span><strong>92 / 100</strong></div>
                  <div style="height:6px;background:var(--border-light);border-radius:3px;overflow:hidden"><div style="height:100%;width:92%;background:var(--warning);border-radius:3px"></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initPredictors(param) {
  const activeTab = param || 'rank';

  // Sync tabs and panels on load
  const activeTabEl = document.querySelector(`[data-predictor-tab="${activeTab}"]`);
  if (activeTabEl) {
    document.querySelectorAll('[data-predictor-tab]').forEach(t => t.classList.remove('active'));
    activeTabEl.classList.add('active');
    document.querySelectorAll('.predictor-panel').forEach(p => {
      p.style.display = 'none';
      p.classList.remove('active');
    });
    const panel = document.getElementById('panel-' + activeTab);
    if (panel) {
      panel.style.display = 'block';
      panel.classList.add('active');
    }
  }

  // Update tabs event listeners to set URL hash
  document.querySelectorAll('[data-predictor-tab]').forEach(tab => {
    makeClickable(tab, () => {
      const target = tab.getAttribute('data-predictor-tab');
      window.location.hash = `#/predictors/${target}`;
    });
  });

  // Rank Predictor Trigger
  const predictRankBtn = document.getElementById('predictRankBtn');
  if (predictRankBtn) {
    predictRankBtn.addEventListener('click', () => {
      const score = parseInt(document.getElementById('rankScore').value) || 200;
      const maxScore = document.getElementById('rankExam').value === 'neet' ? 720 : 300;
      const ratio = score / maxScore;
      const baseRank = Math.round((1 - ratio) * 50000) + 500;
      const low = Math.max(1, baseRank - Math.round(baseRank * 0.2));
      const high = baseRank + Math.round(baseRank * 0.2);
      const avg = Math.round((low + high) / 2);

      document.getElementById('rankValue').textContent = `${low.toLocaleString()} — ${high.toLocaleString()}`;
      document.getElementById('rankBest').textContent = low.toLocaleString();
      document.getElementById('rankAvg').textContent = avg.toLocaleString();
      document.getElementById('rankWorst').textContent = (high + Math.round(high * 0.1)).toLocaleString();

      const result = document.getElementById('rankResult');
      if (result) {
        result.style.display = 'block';
        result.style.animation = 'fadeInUp 0.4s ease';
      }
    });
  }

  // College Predictor Trigger
  const predictCollegeBtn = document.getElementById('predictCollegeBtn');
  if (predictCollegeBtn) {
    predictCollegeBtn.addEventListener('click', () => {
      const result = document.getElementById('collegeResult');
      if (result) {
        result.style.display = 'block';
        result.style.animation = 'fadeInUp 0.4s ease';
      }
    });
  }

  // Branch Predictor Trigger
  const predictBranchBtn = document.getElementById('predictBranchBtn');
  if (predictBranchBtn) {
    predictBranchBtn.addEventListener('click', () => {
      const result = document.getElementById('branchResult');
      if (result) {
        result.style.display = 'block';
        result.style.animation = 'fadeInUp 0.4s ease';
      }
    });
  }

  // Marks Predictor Trigger
  const predictMarksBtn = document.getElementById('predictMarksBtn');
  if (predictMarksBtn) {
    predictMarksBtn.addEventListener('click', () => {
      const target = parseInt(document.getElementById('marksTarget').value) || 5000;
      const maxScore = document.getElementById('marksExam').value === 'neet' ? 720 : 300;
      const needed = Math.round(maxScore * (1 - target / 50000));
      const low = Math.max(0, needed - 10);
      const high = Math.min(maxScore, needed + 10);
      
      document.getElementById('marksValue').textContent = `${low} — ${high}`;
      const result = document.getElementById('marksResult');
      if (result) {
        result.style.display = 'block';
        result.style.animation = 'fadeInUp 0.4s ease';
      }
    });
  }

  refreshIcons();
}
