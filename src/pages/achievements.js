// ============================================
// LMSDoors — Achievements Page (#/achievements)
// ============================================
import {
  getState, getLevelProgress, LEVELS, ACHIEVEMENT_DEFS,
  isAchievementUnlocked, getAchievementProgress, getStats,
  getCertificates, getProfile, playSound,
} from '../gamification.js';
import { refreshIcons, safeGet, safeSet, makeClickable, showEmptyState, showErrorState } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

let filterCat = 'All';

export function renderAchievements() {
  const state = getState();
  const lp = getLevelProgress(state.xp.total);
  const stats = getStats();
  const certs = getCertificates();
  const profile = getProfile();
  const totalBadges = ACHIEVEMENT_DEFS.length;
  const unlockedCount = state.achievements.unlocked.length;

  const categories = ['All', ...new Set(ACHIEVEMENT_DEFS.map(a => a.cat))];

  return `<div class="gm-hub">
    <!-- Top Trophy Card -->
    <div class="cw-card" style="display:flex;align-items:center;justify-content:space-between;background:linear-gradient(135deg, rgba(254,243,199,0.5), rgba(253,230,138,0.5));border:1px solid #FDE68A;margin-bottom:24px;position:relative;overflow:hidden">
      <div style="position:relative;z-index:1;padding:8px">
        <h2 style="font-size:22px;font-weight:900;color:#92400E">Achievements & Milestones</h2>
        <p style="font-size:13px;color:#B45309;margin-top:4px">You have unlocked <strong>${unlockedCount}</strong> out of <strong>${totalBadges}</strong> badges. Keep learning to claim your certificate!</p>
      </div>
      <!-- 3D Trophy Canvas -->
      <div style="position:relative;width:80px;height:80px;margin-right:20px;flex-shrink:0">
        <canvas id="trophy3dCanvas" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas>
      </div>
    </div>

    <!-- Stats Bar -->
    <!-- Stats Bar -->
    <div class="gm-stats-bar">
      <div class="gm-stat-pill-bar"><span style="font-size:20px">🏅</span><div><strong>${unlockedCount}/${totalBadges}</strong><span>Badges Earned</span></div></div>
      <div class="gm-stat-pill-bar"><span style="font-size:20px">${lp.level.icon}</span><div><strong>Level ${lp.level.level}</strong><span>${lp.level.name}</span></div></div>
      <div class="gm-stat-pill-bar"><span style="font-size:20px">⭐</span><div><strong>${state.xp.total.toLocaleString()}</strong><span>Total XP</span></div></div>
      <div class="gm-stat-pill-bar"><span style="font-size:20px">🔥</span><div><strong>${state.streak.current} Days</strong><span>Current Streak</span></div></div>
      <div class="gm-stat-pill-bar"><span style="font-size:20px">📊</span><div><strong>${Math.round(unlockedCount/totalBadges*100)}%</strong><span>Completion</span></div></div>
    </div>

    <!-- Level Timeline -->
    <div class="cw-card" style="margin-bottom:24px">
      <h3 class="cw-card-title" style="margin-bottom:16px">🎖️ Level Journey</h3>
      <div class="gm-level-timeline">
        ${LEVELS.map(l => {
          const unlocked = state.xp.total >= l.xpRequired;
          const isCurrent = lp.level.level === l.level;
          return `<div class="gm-level-node ${unlocked ? 'unlocked' : ''} ${isCurrent ? 'current' : ''}">
            <div class="gm-level-icon">${l.icon}</div>
            <div class="gm-level-info"><strong>Lv.${l.level}</strong><span>${l.name}</span></div>
            <div class="gm-level-xp">${l.xpRequired.toLocaleString()} XP</div>
          </div>`;
        }).join('')}
      </div>
    </div>

    <!-- Filter Tabs -->
    <div class="gm-filter-tabs" id="achieveFilters">
      ${categories.map(c => `<button class="${filterCat === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('')}
    </div>

    <!-- Badge Grid -->
    <div class="gm-badge-grid" id="badgeGrid">
      ${ACHIEVEMENT_DEFS.map(a => {
        const unlocked = isAchievementUnlocked(a.id);
        const progress = getAchievementProgress(a.id);
        return `<div class="gm-badge-card ${unlocked ? 'unlocked' : 'locked'}" data-cat="${a.cat}">
          <div class="gm-badge-icon">${a.icon}</div>
          <strong class="gm-badge-name">${a.name}</strong>
          <p class="gm-badge-desc">${a.desc}</p>
          ${unlocked
            ? `<div class="gm-badge-earned">✓ Earned · +${a.xp} XP</div>`
            : progress
              ? `<div class="gm-badge-progress"><div style="width:${Math.round(progress.current/progress.target*100)}%"></div></div><span class="gm-badge-prog-text">${progress.current}/${progress.target}</span>`
              : `<div class="gm-badge-locked">🔒 Locked</div>`
          }
        </div>`;
      }).join('')}
    </div>

    <!-- Certificates -->
    ${certs.length > 0 ? `
    <div class="cw-card" style="margin-top:24px">
      <h3 class="cw-card-title" style="margin-bottom:16px">🏅 Certificates</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px">
        ${certs.map(c => `
        <div style="border:1px solid var(--border-light);border-radius:14px;padding:16px;text-align:center">
          <div style="font-size:32px;margin-bottom:8px">📜</div>
          <strong style="font-size:14px">${c.title}</strong>
          <p style="font-size:11px;color:var(--text-tertiary);margin:4px 0">${c.detail}</p>
          <span style="font-size:10px;color:var(--primary);font-weight:600">${new Date(c.date).toLocaleDateString()}</span>
        </div>`).join('')}
      </div>
    </div>` : ''}

    <!-- Avatar Customization -->
    <div class="cw-card" style="margin-top:24px">
      <h3 class="cw-card-title" style="margin-bottom:16px">🎭 Avatar Customization</h3>
      <p style="font-size:13px;color:var(--text-tertiary);margin-bottom:16px">Unlock new avatars by earning achievements and reaching milestones.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        ${[
          {id:'default',icon:'⭐',label:'Default',req:'Always available'},
          {id:'scholar',icon:'🎓',label:'Scholar',req:'Reach Level 10'},
          {id:'warrior',icon:'⚔️',label:'Warrior',req:'30-day streak'},
          {id:'champion',icon:'🏆',label:'Champion',req:'Reach Level 25'},
          {id:'legend',icon:'👑',label:'Legend',req:'Reach Level 50'},
          {id:'astronaut',icon:'🚀',label:'Astronaut',req:'Reach Level 75'},
          {id:'scientist',icon:'🔬',label:'Scientist',req:'500 questions'},
          {id:'wizard',icon:'🧙',label:'Wizard',req:'Complete all subjects'},
        ].map(a => {
          const unlocked = profile.unlockedAvatars.includes(a.id);
          const current = profile.avatar === a.id;
          return `<div style="text-align:center;padding:14px;border-radius:14px;border:2px solid ${current?'var(--primary)':'var(--border-light)'};opacity:${unlocked?1:0.4};min-width:80px;cursor:${unlocked?'pointer':'default'}">
            <div style="font-size:28px">${a.icon}</div>
            <strong style="font-size:11px;display:block">${a.label}</strong>
            <span style="font-size:9px;color:${unlocked?'var(--success)':'var(--text-tertiary)'}">${unlocked?(current?'Current':'Unlocked'):a.req}</span>
          </div>`;
        }).join('')}
      </div>
    </div>

    <!-- Theme Customization -->
    <div class="cw-card" style="margin-top:24px">
      <h3 class="cw-card-title" style="margin-bottom:16px">🎨 Unlockable Themes</h3>
      <div style="display:flex;gap:12px;flex-wrap:wrap">
        ${[
          {id:'default',label:'Default',color:'#5B4CFF',req:'Always available'},
          {id:'ocean',label:'Ocean',color:'#0EA5E9',req:'7-day streak'},
          {id:'forest',label:'Forest',color:'#059669',req:'Level 15'},
          {id:'sunset',label:'Sunset',color:'#F59E0B',req:'Level 20'},
          {id:'cherry',label:'Cherry',color:'#EC4899',req:'Level 30'},
          {id:'midnight',label:'Midnight',color:'#1E293B',req:'Level 40'},
        ].map(t => {
          const unlocked = profile.unlockedThemes.includes(t.id);
          const current = profile.theme === t.id;
          return `<div style="text-align:center;padding:14px;border-radius:14px;border:2px solid ${current?t.color:'var(--border-light)'};opacity:${unlocked?1:0.4};min-width:80px">
            <div style="width:36px;height:36px;border-radius:50%;background:${t.color};margin:0 auto 6px"></div>
            <strong style="font-size:11px;display:block">${t.label}</strong>
            <span style="font-size:9px;color:${unlocked?'var(--success)':'var(--text-tertiary)'}">${unlocked?(current?'Active':'Unlocked'):t.req}</span>
          </div>`;
        }).join('')}
      </div>
    </div>
  </div>`;
}

export function initAchievements() {
  try {
    // Filter tabs
  document.querySelectorAll('#achieveFilters button').forEach(btn => {
    btn.addEventListener('click', () => {
      filterCat = btn.getAttribute('data-cat');
      document.querySelectorAll('#achieveFilters button').forEach(b => b.classList.toggle('active', b === btn));
      document.querySelectorAll('.gm-badge-card').forEach(card => {
        const cat = card.getAttribute('data-cat');
        card.style.display = (filterCat === 'All' || cat === filterCat) ? '' : 'none';
      });
      playSound('click');
    });
  });

  // Render 3D Gold Trophy (Three.js)
  const canvas = document.getElementById('trophy3dCanvas');
  if (canvas && typeof THREE !== 'undefined' && window.innerWidth > 768) {
    let animationFrameId;

    const scene = new THREE.Scene();
    const width = 80;
    const height = 80;
    
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lights
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(4, 8, 4);
    scene.add(dirLight);

    const ambientLight = new THREE.AmbientLight(0xfff3d1, 0.6);
    scene.add(ambientLight);

    // Group to hold all parts of the trophy
    const trophyGroup = new THREE.Group();

    // Shiny Gold Material
    const goldMaterial = new THREE.MeshPhongMaterial({
      color: 0xd97706, // Amber/Gold base
      specular: 0xfef08a, // Soft bright yellow specularity
      shininess: 90,
      flatShading: true
    });

    // 1. Trophy Base (Cylinder)
    const baseGeo = new THREE.CylinderGeometry(0.7, 0.8, 0.3, 12);
    const baseMesh = new THREE.Mesh(baseGeo, goldMaterial);
    baseMesh.position.y = -1.2;
    trophyGroup.add(baseMesh);

    // 2. Trophy Stem (Cylinder)
    const stemGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.8, 8);
    const stemMesh = new THREE.Mesh(stemGeo, goldMaterial);
    stemMesh.position.y = -0.75;
    trophyGroup.add(stemMesh);

    // 3. Trophy Cup (Cylinder/Cone)
    const cupGeo = new THREE.CylinderGeometry(0.75, 0.35, 1.2, 12);
    const cupMesh = new THREE.Mesh(cupGeo, goldMaterial);
    cupMesh.position.y = 0.1;
    trophyGroup.add(cupMesh);

    // 4. Handles (Torus)
    const handleGeo = new THREE.TorusGeometry(0.35, 0.08, 6, 12);
    const leftHandle = new THREE.Mesh(handleGeo, goldMaterial);
    leftHandle.position.set(-0.7, 0.3, 0);
    leftHandle.rotation.y = Math.PI / 2;
    trophyGroup.add(leftHandle);

    const rightHandle = new THREE.Mesh(handleGeo, goldMaterial);
    rightHandle.position.set(0.7, 0.3, 0);
    rightHandle.rotation.y = Math.PI / 2;
    trophyGroup.add(rightHandle);

    scene.add(trophyGroup);

    // Animation Loop
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      // Rotate Group
      trophyGroup.rotation.y += 0.02;
      
      // Gentle floating up & down effect
      trophyGroup.position.y = Math.sin(Date.now() * 0.002) * 0.12;

      renderer.render(scene, camera);
    };
    animate();

    const cleanUp = () => {
      cancelAnimationFrame(animationFrameId);
      baseGeo.dispose();
      stemGeo.dispose();
      cupGeo.dispose();
      handleGeo.dispose();
      goldMaterial.dispose();
      renderer.dispose();
      window.removeEventListener('hashchange', cleanUp);
    };
    window.addEventListener('hashchange', cleanUp);
  }
  refreshIcons();
  } catch(err) {
    console.error("Achievements init error:", err);
  }
}
