// ============================================
// LMSDoors — AI Intelligence & Admission Hub
// ============================================
import { getProfile, checkEligibility, getRequiredDocuments, getCountry, COLLEGES } from '../data/admission-data.js';
import { refreshIcons, makeClickable } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

export function renderAIHub(id, sub) {
  const activeTab = sub || id || 'dashboard';

  return `
  <div style="max-width:1100px;margin:0 auto;padding:20px">
    <div class="page-header" style="margin-bottom:24px">
      <h1 class="page-title">AI Intelligence & Admission Hub</h1>
      <p class="page-description">Your personalized AI-driven admission counsellor, daily brief, and smart analysis tools</p>
    </div>
    
    <div class="admission-tabs" id="aiTabs" style="margin-bottom:24px">
      <a href="#/ai-hub/dashboard" class="admission-tab ${activeTab === 'dashboard' ? 'active' : ''}" style="text-decoration:none">AI Dashboard</a>
      <a href="#/ai-hub/mentor" class="admission-tab ${activeTab === 'mentor' ? 'active' : ''}" style="text-decoration:none">AI Counsellor</a>
      <a href="#/ai-hub/daily-brief" class="admission-tab ${activeTab === 'daily-brief' ? 'active' : ''}" style="text-decoration:none">Daily Brief</a>
      <a href="#/ai-hub/scholarship" class="admission-tab ${activeTab === 'scholarship' ? 'active' : ''}" style="text-decoration:none">Scholarship Advisor</a>
      <a href="#/ai-hub/eligibility" class="admission-tab ${activeTab === 'eligibility' ? 'active' : ''}" style="text-decoration:none">Eligibility Checker</a>
    </div>

    <div id="aiHubContent">
      ${renderAIHubContent(activeTab)}
    </div>
  </div>`;
}

function renderAIHubContent(tab) {
  const profile = getProfile();
  const country = getCountry(profile.country) || { flag: '🌍', name: profile.country || 'Not Set' };
  const citizenship = profile.citizenship ? profile.citizenship.toUpperCase() : 'Not Set';
  const admission = profile.admissionType ? profile.admissionType.toUpperCase() : 'DASA/CIWG';

  switch (tab) {
    case 'dashboard':
      return `
        <div class="grid grid-3" style="gap:20px;margin-bottom:24px">
          <div class="card card-flat" style="background:var(--primary-50)">
            <h3 style="color:var(--primary)">Target Exam Focus</h3>
            <p style="font-size:var(--text-sm);color:var(--text-secondary);margin:8px 0">Weak area identified in <strong style="color:var(--primary)">Thermodynamics</strong>.</p>
            <a href="#/ai-tutor" class="btn btn-primary btn-sm">Fix Weak Area</a>
          </div>
          <div class="card card-flat" style="background:var(--success-light)">
            <h3 style="color:var(--success)">Predicted Rank</h3>
            <p style="font-size:var(--text-sm);color:var(--text-secondary);margin:8px 0">Trending towards <strong style="color:var(--success)">AIR ${profile.jeeRank || '12,500'}</strong> based on mock performance.</p>
            <a href="#/predictors" class="btn btn-success btn-sm">View Rank Analysis</a>
          </div>
          <div class="card card-flat" style="background:var(--warning-light)">
            <h3 style="color:var(--warning)">Admission Profile</h3>
            <p style="font-size:var(--text-sm);color:var(--text-secondary);margin:8px 0">Country: <strong>${country.flag} ${country.name}</strong> | Category: <strong>${citizenship}</strong></p>
            <a href="#/admission-assistant" class="btn btn-warning btn-sm" style="color:white">Update Profile</a>
          </div>
        </div>
        <div class="card card-flat">
          <h3 style="margin-bottom:16px"><i data-lucide="sparkles" width="18" height="18"></i> AI Admission Recommendations</h3>
          <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px">
            <li style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--background-secondary);border-radius:8px">
              <div style="color:var(--primary)"><i data-lucide="bot"></i></div>
              <div style="flex:1"><strong>Complete Document Upload</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Upload remaining required documents for ${country.name} to avoid registration delays.</p></div>
              <a href="#/documents" class="btn btn-outline btn-sm">Go to Vault</a>
            </li>
            <li style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--background-secondary);border-radius:8px">
              <div style="color:var(--success)"><i data-lucide="laptop"></i></div>
              <div style="flex:1"><strong>Simulate Choice Preferences</strong><p style="font-size:var(--text-xs);color:var(--text-tertiary)">Use the DASA simulator to test branch allotment chances for AIR ${profile.jeeRank || '15,000'}.</p></div>
              <a href="#/dasa/simulator" class="btn btn-outline btn-sm">Run Simulator</a>
            </li>
          </ul>
        </div>
      `;

    case 'mentor':
      return `
        <div class="cw-card">
          <h3 class="cw-card-title"><i data-lucide="bot" width="20" height="20"></i> AI Admission Counsellor</h3>
          <p class="cw-subtitle">Ask questions about DASA, CIWG, eligibility, document attestation, and college choices based on your current profile (${country.flag} ${country.name}, ${citizenship}).</p>
          
          <div style="display:flex;gap:8px;margin:16px 0;flex-wrap:wrap">
            <button class="chip prompt-chip" data-prompt="Am I eligible for DASA or CIWG scheme?">Am I eligible for DASA or CIWG?</button>
            <button class="chip prompt-chip" data-prompt="What documents are required for my country?">What documents are required?</button>
            <button class="chip prompt-chip" data-prompt="Which colleges can I get with my rank?">Which colleges can I get?</button>
            <button class="chip prompt-chip" data-prompt="How do I register for DASA 2027?">How do I register?</button>
            <button class="chip prompt-chip" data-prompt="What should I do next in my timeline?">What should I do next?</button>
          </div>

          <div style="min-height:220px;padding:16px;background:var(--background-secondary);border-radius:12px;margin-bottom:16px" id="counsellorMessages">
            <div style="display:flex;gap:12px;margin-bottom:16px">
              <div style="width:36px;height:36px;background:var(--primary);color:white;border-radius:50%;display:flex;align-items:center;justify-content:center"><i data-lucide="bot" width="20" height="20"></i></div>
              <div style="flex:1;background:white;padding:12px 16px;border-radius:12px;box-shadow:var(--shadow-xs)">
                Hello! I am your AI Admission Counsellor. I see your active profile is configured for <strong>${country.flag} ${country.name}</strong> (${citizenship}) aiming for <strong>${admission}</strong> admissions.<br><br>
                How can I assist your college search, document checklist, or application strategy today? Click any suggestion above or type below.
              </div>
            </div>
          </div>

          <div style="display:flex;gap:8px">
            <input type="text" id="counsellorInput" placeholder="Ask anything about admissions, eligibility, documents, colleges..." class="input" style="flex:1">
            <button class="btn btn-primary" id="counsellorSend"><i data-lucide="send" width="16" height="16"></i> Ask</button>
          </div>
        </div>
      `;

    case 'daily-brief':
      return `
        <div class="cw-card">
          <h3 class="cw-card-title"><i data-lucide="newspaper" width="20" height="20"></i> Daily AI Brief & Action Plan</h3>
          <p class="cw-subtitle">Personalized daily guidance generated on ${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>

          <div class="grid grid-2" style="gap:16px;margin-top:20px">
            <div style="padding:16px;background:var(--primary-50);border-radius:12px">
              <strong style="color:var(--primary);font-size:15px">🎯 Today's Priority #1: Document Verification</strong>
              <p style="font-size:13px;color:var(--text-secondary);margin:8px 0">Your passport and Class 12 marksheet require attestation notes check for ${country.name}. Ensure you have scanned clear copies.</p>
              <a href="#/documents" class="cw-link">Manage Documents →</a>
            </div>
            <div style="padding:16px;background:var(--success-light);border-radius:12px">
              <strong style="color:var(--success);font-size:15px">📊 Preference Strategy Alert</strong>
              <p style="font-size:13px;color:var(--text-secondary);margin:8px 0">NIT Trichy CSE cutoff trended upwards by 5% in 2026. Keep NIT Surathkal and NIT Warangal in your moderate list.</p>
              <a href="#/colleges/compare" class="cw-link">Compare NITs →</a>
            </div>
          </div>
        </div>
      `;

    case 'scholarship':
      return `
        <div class="cw-card">
          <h3 class="cw-card-title"><i data-lucide="award" width="20" height="20"></i> AI Scholarship Advisor</h3>
          <p class="cw-subtitle">Financial aid and tuition waiver opportunities for international and Gulf-based students.</p>

          <div style="display:flex;flex-direction:column;gap:12px;margin-top:16px">
            ${COLLEGES.filter(c => c.scholarships && c.scholarships.length).map(c => `
              <div style="padding:16px;border:1px solid var(--border-light);border-radius:12px;display:flex;justify-content:space-between;align-items:center">
                <div>
                  <strong>${c.shortName}</strong> <span class="badge badge-info" style="margin-left:6px">${c.type}</span>
                  <p style="font-size:13px;color:var(--text-secondary);margin:4px 0">Available Financial Aid: ${c.scholarships.join(', ')}</p>
                </div>
                <a href="#/colleges/${c.id}" class="btn btn-outline btn-sm">Explore College</a>
              </div>
            `).join('')}
          </div>
        </div>
      `;

    case 'eligibility':
      const eligDasa = checkEligibility('dasa', profile.citizenship || 'nri');
      const eligCiwg = checkEligibility('ciwg', profile.citizenship || 'nri');
      return `
        <div class="cw-card">
          <h3 class="cw-card-title"><i data-lucide="shield-check" width="20" height="20"></i> Instant AI Eligibility Checker</h3>
          <p class="cw-subtitle">Automated evaluation based on Citizenship (${citizenship}) and Country (${country.name}).</p>

          <div class="grid grid-2" style="gap:20px;margin-top:20px">
            <div style="padding:16px;border:2px solid ${eligDasa.eligible ? 'var(--success)' : 'var(--border-light)'};border-radius:12px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
                <strong style="font-size:16px">DASA Scheme</strong>
                <span class="badge ${eligDasa.eligible ? 'badge-success' : 'badge-neutral'}">${eligDasa.eligible ? 'ELIGIBLE' : 'NOT APPLICABLE'}</span>
              </div>
              <ul style="padding-left:18px;font-size:13px;color:var(--text-secondary)">
                ${eligDasa.conditions.map(c => `<li style="margin-bottom:4px">${c}</li>`).join('')}
              </ul>
            </div>

            <div style="padding:16px;border:2px solid ${eligCiwg.eligible ? 'var(--success)' : 'var(--border-light)'};border-radius:12px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
                <strong style="font-size:16px">CIWG Scheme</strong>
                <span class="badge ${eligCiwg.eligible ? 'badge-success' : 'badge-neutral'}">${eligCiwg.eligible ? 'ELIGIBLE' : 'NOT APPLICABLE'}</span>
              </div>
              <ul style="padding-left:18px;font-size:13px;color:var(--text-secondary)">
                ${eligCiwg.conditions.map(c => `<li style="margin-bottom:4px">${c}</li>`).join('')}
              </ul>
            </div>
          </div>
          <div style="margin-top:20px;text-align:center">
            <a href="#/admission-assistant" class="btn btn-primary"><i data-lucide="edit" width="16" height="16"></i> Change Profile Settings</a>
          </div>
        </div>
      `;

    default:
      return '';
  }
}

export function initAIHub(id, sub) {
  refreshIcons();

  // Counsellor interactive chat logic
  const input = document.getElementById('counsellorInput');
  const sendBtn = document.getElementById('counsellorSend');
  const msgContainer = document.getElementById('counsellorMessages');

  if (sendBtn && input && msgContainer) {
    const handleSend = (textQuery) => {
      const q = textQuery || input.value.trim();
      if (!q) return;

      // Add user message
      msgContainer.innerHTML += `
        <div style="display:flex;gap:12px;margin-bottom:16px;justify-content:flex-end">
          <div style="background:var(--primary);color:white;padding:12px 16px;border-radius:12px;max-width:80%;box-shadow:var(--shadow-xs)">
            ${q}
          </div>
        </div>
      `;
      if (!textQuery) input.value = '';

      // Generate AI Answer
      const profile = getProfile();
      const country = getCountry(profile.country) || { name: 'your country' };
      let answer = "I've analyzed your query regarding admissions. Based on current DASA/CIWG guidelines, make sure your Class 12 marksheets and passport validity meet the criteria.";
      const lower = q.toLowerCase();
      if (lower.includes('eligible') || lower.includes('eligibility')) {
        answer = `For your citizenship (${profile.citizenship ? profile.citizenship.toUpperCase() : 'NRI'}) and location (${country.name}), you can apply via ${profile.citizenship === 'ciwg' ? 'CIWG scheme (15% reserved quota in DASA seats)' : 'DASA scheme'}. Minimum 60% aggregate in Class 12 with Math & Physics is required.`;
      } else if (lower.includes('document') || lower.includes('required')) {
        answer = `Required documents for ${country.name}: Passport, Class 10 & 12 Marksheets, JEE Scorecard, Residence Proof/Visa, Passport size photos. Make sure attestation requirements for ${country.name} are completed before registration.`;
      } else if (lower.includes('college') || lower.includes('get')) {
        answer = `Based on your target rank, top choices include NIT Trichy, NIT Surathkal, NIT Warangal, and IIIT Hyderabad. You can use our <a href="#/colleges/compare" class="cw-link">College Comparison Tool</a> to compare fees and placements side by side.`;
      } else if (lower.includes('register')) {
        answer = `DASA/CIWG 2027 registration begins in March 2027 on the official DASA portal. You will need your JEE Main Application Number and AIR rank to complete registration.`;
      }

      setTimeout(() => {
        msgContainer.innerHTML += `
          <div style="display:flex;gap:12px;margin-bottom:16px">
            <div style="width:36px;height:36px;background:var(--primary);color:white;border-radius:50%;display:flex;align-items:center;justify-content:center"><i data-lucide="bot" width="20" height="20"></i></div>
            <div style="flex:1;background:white;padding:12px 16px;border-radius:12px;box-shadow:var(--shadow-xs)">
              ${answer}
            </div>
          </div>
        `;
        msgContainer.scrollTop = msgContainer.scrollHeight;
        refreshIcons();
      }, 300);
    };

    sendBtn.addEventListener('click', () => handleSend());
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleSend(); });

    document.querySelectorAll('.prompt-chip').forEach(chip => {
      makeClickable(chip, () => {
        handleSend(chip.getAttribute('data-prompt'));
      });
    });
  }
}
