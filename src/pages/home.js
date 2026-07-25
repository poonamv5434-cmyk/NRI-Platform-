// ============================================
// LMSDoors — Landing Page (Premium NRI Education)
// ============================================

import { refreshIcons, safeGet, makeClickable } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

export function renderHome() {
  let state = null;
  try {
    state = window.getState ? window.getState() : (typeof getState !== 'undefined' ? getState() : null);
  } catch (e) { console.error('Failed to get state', e); }
  const exam = state?.onboarding?.exam || 'jee';
  
  let targetDesc = "Top Indian Colleges";
  let targetSub = "JEE, NEET, DASA, CIWG and NRI Admissions";
  
  if (exam === 'sat') {
    targetDesc = "Top US Universities";
    targetSub = "SAT, AP, and International Admissions";
  } else if (exam === 'neet') {
    targetDesc = "Top Medical Colleges";
    targetSub = "NEET, AIIMS, and Medical Admissions";
  }

  return `<div class="lp" style="max-width:1200px;margin:0 auto">
    <!-- Hero Section -->
    <div class="layout-main-sidebar hero-section-container" style="align-items:center;margin-bottom:48px;position:relative;overflow:hidden;border-radius:24px;background:var(--bg-secondary)">
      <canvas id="hero3dCanvas" style="position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:0.45"></canvas>
      <div style="position:relative;z-index:1">
        <div style="display:inline-flex;align-items:center;gap:6px;background:var(--primary-100);color:var(--primary);padding:6px 16px;border-radius:var(--radius-full);font-size:12px;font-weight:700;margin-bottom:20px">⭐ Phase B: AI Personalized Homepage</div>
        <h1 style="font-size:42px;font-weight:900;line-height:1.1;letter-spacing:-.03em;margin-bottom:16px">Your Gateway to <br><span style="color:var(--primary)">${targetDesc}</span></h1>
        <p style="font-size:15px;color:var(--text-secondary);line-height:1.7;margin-bottom:24px">${targetSub} —<br>All the tools and guidance you need in one place.</p>
        <div style="display:flex;gap:0;margin-bottom:20px">
          <div style="display:flex;align-items:center;gap:8px;flex:1;min-width:0;padding:12px 16px;background:white;border:1.5px solid var(--border);border-radius:14px 0 0 14px;font-size:13px">
            <i data-lucide="search" width="16" height="16" style="color:var(--text-tertiary)"></i>
            <input type="text" placeholder="Search for exams, colleges..." style="border:none;background:none;outline:none;width:100%;min-width:0;font-size:13px">
          </div>
          <button aria-label="Search" style="padding:12px 24px;background:var(--primary);color:white;border:none;border-radius:0 14px 14px 0;cursor:pointer;font-weight:700;font-size:14px;flex-shrink:0"><i data-lucide="search" width="16" height="16"></i></button>
        </div>
        <div style="display:flex;align-items:center;flex-wrap:wrap;gap:8px;font-size:12px;color:var(--text-tertiary)">
          <div style="display:flex">
            ${[1,2,3,4,5].map(()=>`<div style="width:24px;height:24px;border-radius:50%;background:var(--gradient-primary);border:2px solid white;margin-left:-6px;display:flex;align-items:center;justify-content:center;color:white;font-size:8px;font-weight:700">U</div>`).join('')}
          </div>
          Trusted by <strong style="color:var(--text-primary)">50,000+</strong> NRI students worldwide
        </div>
      </div>
      <div style="position:relative;z-index:1">
        <div class="cw-card" style="padding:20px">
          <div style="display:flex;flex-direction:column;gap:14px">
            ${[
              {val:'1000+',label:'Top Colleges',icon:'building-2'},
              {val:'15+',label:'Entrance Exams',icon:'file-text'},
              {val:'50K+',label:'Students Guided',icon:'users'},
              {val:'98%',label:'Success Rate',icon:'trending-up'},
            ].map(s=>`
            <div style="display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:12px;background:var(--bg)">
               <div style="width:36px;height:36px;border-radius:10px;background:var(--primary-100);color:var(--primary);display:flex;align-items:center;justify-content:center"><i data-lucide="${s.icon}" width="16" height="16"></i></div>
               <div><strong style="font-size:20px;font-weight:800">${s.val}</strong><span style="font-size:11px;color:var(--text-tertiary);display:block">${s.label}</span></div>
            </div>`).join('')}
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Tools -->
    <div class="grid-responsive-5" style="gap:12px;margin-bottom:40px">
      ${[
        {icon:'search',label:'College Predictor',desc:'Predict your best colleges'},
        {icon:'bar-chart-3',label:'Rank Predictor',desc:'Estimate your rank'},
        {icon:'grid-3x3',label:'Cutoff & Seat Matrix',desc:'Check cutoffs and seats'},
        {icon:'bot',label:'AI Study Planner',desc:'Personalized study plan'},
        {icon:'headphones',label:'Counselling Support',desc:'Expert guidance'},
      ].map(t=>`
      <div class="cw-card" tabindex="0" role="button" aria-label="${t.label}" style="padding:16px;text-align:center;cursor:pointer;transition:all .15s" onmouseover="this.style.borderColor='var(--primary-200)'" onmouseout="this.style.borderColor='var(--border-light)'">
        <div style="width:44px;height:44px;border-radius:14px;background:var(--primary-100);color:var(--primary);display:flex;align-items:center;justify-content:center;margin:0 auto 8px"><i data-lucide="${t.icon}" width="20" height="20"></i></div>
        <strong style="font-size:13px;display:block">${t.label}</strong>
        <span style="font-size:11px;color:var(--text-tertiary)">${t.desc}</span>
      </div>`).join('')}
    </div>

    <!-- Popular Exams -->
    <div class="cw-card-header" style="margin-bottom:16px"><h3 class="cw-card-title" style="font-size:18px">Popular Exams</h3><a class="cw-link">View All Exams →</a></div>
    <div style="display:flex;gap:14px;margin-bottom:40px;overflow-x:auto;padding-bottom:4px">
      ${[
        {name:'JEE Main',cat:'Engineering',icon:'⚛️',route:'#/exams/jee'},
        {name:'JEE Advanced',cat:'Engineering',icon:'🔬',route:'#/exams/jee'},
        {name:'NEET',cat:'Medical',icon:'🩺',route:'#/exams/neet'},
        {name:'BITSAT',cat:'Engineering',icon:'🏛️',route:'#/exams/bitsat'},
        {name:'VITEEE',cat:'Engineering',icon:'📐',route:'#/exams/viteee'},
        {name:'COMEDK',cat:'Engineering',icon:'🎯',route:'#/exams/comedk'},
        {name:'More Exams',cat:'View all exams',icon:'📋',route:'#/exams'},
      ].map(e=>`
      <a href="${e.route}" style="min-width:120px;padding:16px;border:1px solid var(--border-light);border-radius:16px;text-align:center;text-decoration:none;color:inherit;transition:all .15s;background:white;flex-shrink:0" onmouseover="this.style.borderColor='var(--primary-200)'" onmouseout="this.style.borderColor='var(--border-light)'">
        <span style="font-size:28px;display:block;margin-bottom:6px">${e.icon}</span>
        <strong style="font-size:13px;display:block">${e.name}</strong>
        <span style="font-size:11px;color:var(--text-tertiary)">${e.cat}</span>
        <div style="margin-top:6px;font-size:12px;color:var(--primary);font-weight:600">Explore →</div>
      </a>`).join('')}
    </div>

    <!-- 3-column: Colleges + Study Materials + Testimonials -->
    <div class="grid-responsive-3" style="gap:24px;margin-bottom:40px">
      <!-- Top Colleges -->
      <div>
        <div class="cw-card-header"><h3 class="cw-card-title" style="font-size:16px">Top Colleges for NRI Students</h3><a class="cw-link">View All Colleges →</a></div>
        <div style="display:flex;gap:10px;margin-top:10px;overflow-x:auto">
          ${[
            {name:'IIT Bombay',loc:'Mumbai',rank:'#1'},
            {name:'IIT Delhi',loc:'New Delhi',rank:'#2'},
            {name:'NIT Trichy',loc:'Trichy',rank:'#9'},
          ].map(c=>`
          <div style="min-width:120px;padding:12px;border:1px solid var(--border-light);border-radius:12px;background:white;flex-shrink:0">
            <span style="font-size:11px;color:var(--primary);font-weight:700;display:block">${c.rank} NIRF</span>
            <strong style="font-size:13px;display:block;margin:4px 0">${c.name}</strong>
            <span style="font-size:10px;color:var(--text-tertiary)">${c.loc}</span>
          </div>`).join('')}
        </div>
      </div>

      <!-- Study Materials -->
      <div>
        <div class="cw-card-header"><h3 class="cw-card-title" style="font-size:16px">Explore Study Materials</h3><a class="cw-link">View All →</a></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">
          ${[
            {icon:'book-open',label:'Notes',count:'20K+ Notes'},
            {icon:'layers',label:'Flashcards',count:'15K+ Cards'},
            {icon:'clipboard-list',label:'PYQs',count:'10+ Years'},
            {icon:'file-check',label:'Mock Tests',count:'5K+ Tests'},
            {icon:'brain',label:'Mind Maps',count:'2K+ Maps'},
            {icon:'file-text',label:'Formula Sheets',count:'1K+ Sheets'},
          ].map(m=>`
          <div style="display:flex;align-items:center;gap:8px;padding:10px;border-radius:10px;border:1px solid var(--border-light);font-size:12px">
            <div style="width:28px;height:28px;border-radius:8px;background:var(--primary-100);color:var(--primary);display:flex;align-items:center;justify-content:center;flex-shrink:0"><i data-lucide="${m.icon}" width="14" height="14"></i></div>
            <div><strong>${m.label}</strong><span style="display:block;font-size:10px;color:var(--text-tertiary)">${m.count}</span></div>
          </div>`).join('')}
        </div>
      </div>

      <!-- Testimonials -->
      <div>
        <div class="cw-card-header"><h3 class="cw-card-title" style="font-size:16px">What Our Students Say</h3></div>
        <div class="cw-card" style="margin-top:10px;padding:20px">
          <div style="font-size:32px;color:var(--primary);margin-bottom:8px">"</div>
          <p style="font-size:13px;line-height:1.7;color:var(--text-secondary);margin-bottom:14px">NRI Education made my admission journey so much easier. The DASA guides and cutoff data are super accurate!</p>
          <div style="display:flex;align-items:center;gap:10px">
            <div style="width:36px;height:36px;border-radius:50%;background:var(--gradient-primary);color:white;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700">RS</div>
            <div><strong style="font-size:13px">Riya Sharma</strong><div style="font-size:11px;color:var(--text-tertiary)">Admitted to IIT Delhi</div></div>
          </div>
          <div style="display:flex;gap:2px;margin-top:8px">${'⭐'.repeat(5)}</div>
        </div>
      </div>
    </div>

    <!-- Trust Badges -->
    <div class="grid-responsive-4" style="gap:16px;margin-bottom:40px">
      ${[
        {icon:'headphones',label:'Expert Counsellors',desc:'24/7 Guidance'},
        {icon:'refresh-cw',label:'Updated Data',desc:'Real-time Updates'},
        {icon:'shield',label:'Secure & Reliable',desc:'100% Trusted Platform'},
        {icon:'globe',label:'Global Community',desc:'Students from 25+ Countries'},
      ].map(b=>`
      <div style="display:flex;align-items:center;gap:12px;padding:16px 20px;background:var(--primary-50);border-radius:14px">
        <div style="width:36px;height:36px;border-radius:10px;background:var(--primary);color:white;display:flex;align-items:center;justify-content:center;flex-shrink:0"><i data-lucide="${b.icon}" width="16" height="16"></i></div>
        <div><strong style="font-size:13px">${b.label}</strong><span style="display:block;font-size:11px;color:var(--text-secondary)">${b.desc}</span></div>
      </div>`).join('')}
    </div>

    <!-- Final CTA -->
    <div style="display:flex;align-items:center;justify-content:space-between;background:var(--gradient-hero);border-radius:20px;padding:28px 36px;color:white;margin-bottom:20px">
      <div><strong style="font-size:18px;display:block;margin-bottom:4px">Start Your Journey Today!</strong><span style="font-size:13px;opacity:.8">Create your free account and unlock everything.</span></div>
      <button class="cw-btn-primary" style="background:white;color:var(--primary)">Sign Up Free →</button>
    </div>
  </div>`;
}

export function initHome() {
  const canvas = document.getElementById('hero3dCanvas');
  if (!canvas || typeof THREE === 'undefined' || window.innerWidth < 768) return;

  let animationFrameId;
  
  // Three.js Scene Setup
  const scene = new THREE.Scene();
  const width = canvas.clientWidth || 800;
  const height = canvas.clientHeight || 400;
  
  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
  camera.position.z = 30;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(width, height, false);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Particles
  const particleCount = 280;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const angles = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    // Generate wave pattern positions
    const x = (Math.random() - 0.5) * 60;
    const z = (Math.random() - 0.5) * 30;
    const y = Math.sin(x * 0.1) * 3;
    
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;
    angles[i] = Math.random() * Math.PI * 2;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  // Soft purple/blue glow particles
  const material = new THREE.PointsMaterial({
    color: 0x7c6bff,
    size: 0.6,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  // Mouse Parallax movement tracking
  let mouseX = 0;
  let mouseY = 0;
  const handleMouseMove = (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 8;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 8;
  };
  window.addEventListener('mousemove', handleMouseMove);

  // Animation Loop
  let clock = new THREE.Clock();
  const animate = () => {
    animationFrameId = requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Wave movement
    const pos = particles.geometry.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
      const x = pos[i * 3];
      // Dynamic sine waves modifying y-axis positions
      pos[i * 3 + 1] = Math.sin(x * 0.08 + elapsedTime + angles[i]) * 2.5 + Math.cos(pos[i * 3 + 2] * 0.05 + elapsedTime) * 1.5;
    }
    particles.geometry.attributes.position.needsUpdate = true;

    // Soft mouse float ease rotation
    particles.rotation.y += (mouseX - particles.rotation.y) * 0.05;
    particles.rotation.x += (mouseY - particles.rotation.x) * 0.05;

    renderer.render(scene, camera);
  };
  animate();

  // Resize handler
  const handleResize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  window.addEventListener('resize', handleResize);

  // Auto clean up variables to prevent render loop memory leaks
  const cleanUp = () => {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('hashchange', cleanUp);
    
    // Dispose objects
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
  window.addEventListener('hashchange', cleanUp);
  
  refreshIcons();
}
