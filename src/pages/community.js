// ============================================
// LMSDoors — Community Page
import { refreshIcons, safeGet, safeSet, makeClickable, showEmptyState, showErrorState } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

const discussions = [
  {
    title: 'Best strategy for JEE Main January attempt?',
    body: 'I have 3 months left for JEE Main January session. Currently scoring around 150 in mock tests. What strategy should I follow to reach 200+?',
    votes: 45,
    answers: 23,
    author: 'Arjun M.',
    avatar: 'AM',
    time: '2h ago',
    tags: ['JEE', 'Strategy'],
    category: 'jee',
    views: 1240
  },
  {
    title: 'DASA 2025 cutoff predictions for NIT Trichy CSE',
    body: 'Based on last 3 years trend, what could be the expected DASA cutoff for NIT Trichy CSE branch? My SAT score is 1480.',
    votes: 32,
    answers: 15,
    author: 'Priya K.',
    avatar: 'PK',
    time: '5h ago',
    tags: ['DASA', 'NIT'],
    category: 'dasa',
    views: 890
  },
  {
    title: 'How to prepare for NEET Biology in 3 months?',
    body: 'I am weak in Biology and need to cover the entire syllabus in 3 months. Can someone share a realistic study plan with chapter priorities?',
    votes: 28,
    answers: 19,
    author: 'Sneha R.',
    avatar: 'SR',
    time: '8h ago',
    tags: ['NEET', 'Biology'],
    category: 'neet',
    views: 2100
  },
  {
    title: 'SAT vs JEE: Which is harder?',
    body: 'I am an NRI student trying to decide between SAT and JEE preparation. Which exam is objectively more difficult and which gives better college options?',
    votes: 56,
    answers: 34,
    author: 'Rohan D.',
    avatar: 'RD',
    time: '12h ago',
    tags: ['SAT', 'JEE', 'Discussion'],
    category: 'general',
    views: 3400
  },
  {
    title: 'CIWG documentation help needed — passport endorsement issue',
    body: 'My passport does not have the Gulf country endorsement anymore since we moved back to India. Can I still apply under CIWG? What documents are needed?',
    votes: 12,
    answers: 8,
    author: 'Fatima S.',
    avatar: 'FS',
    time: '1d ago',
    tags: ['CIWG', 'Documents'],
    category: 'ciwg',
    views: 560
  }
];

const leaderboard = [
  { name: 'Prof. Sharma', points: 4520, avatar: 'PS', badge: '🥇' },
  { name: 'Ananya T.', points: 3890, avatar: 'AT', badge: '🥈' },
  { name: 'Vikram S.', points: 3240, avatar: 'VS', badge: '🥉' },
  { name: 'Dr. Patel', points: 2980, avatar: 'DP', badge: '' },
  { name: 'Riya M.', points: 2650, avatar: 'RM', badge: '' },
];

export function renderCommunity() {
  return `
    <div class="community-page">
      <!-- Header -->
      <div class="section-header" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--space-6);">
        <div>
          <h3>Community</h3>
          <p style="margin-top: var(--space-2);">Connect with fellow students, ask questions, and share your knowledge.</p>
        </div>
        <button class="btn btn-primary">
          <i data-lucide="plus" width="16" height="16"></i>
          Ask Question
        </button>
      </div>

      <!-- Stats Bar -->
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-4); margin-bottom: var(--space-6);">
        <div class="card" style="padding: var(--space-4); text-align: center;">
          <div style="font-size: var(--text-2xl); font-weight: 800; color: var(--primary);">12,450</div>
          <div style="font-size: var(--text-xs); color: var(--text-tertiary);">Members</div>
        </div>
        <div class="card" style="padding: var(--space-4); text-align: center;">
          <div style="font-size: var(--text-2xl); font-weight: 800; color: var(--primary);">3,200</div>
          <div style="font-size: var(--text-xs); color: var(--text-tertiary);">Discussions</div>
        </div>
        <div class="card" style="padding: var(--space-4); text-align: center;">
          <div style="font-size: var(--text-2xl); font-weight: 800; color: var(--primary);">15,800</div>
          <div style="font-size: var(--text-xs); color: var(--text-tertiary);">Answers</div>
        </div>
      </div>

      <!-- Category Tabs -->
      <div class="tabs" style="margin-bottom: var(--space-6);">
        <div class="tab active" data-community-tab="all">All</div>
        <div class="tab" data-community-tab="jee">JEE</div>
        <div class="tab" data-community-tab="neet">NEET</div>
        <div class="tab" data-community-tab="dasa">DASA</div>
        <div class="tab" data-community-tab="ciwg">CIWG</div>
        <div class="tab" data-community-tab="general">General</div>
      </div>

      <!-- Content Layout -->
      <div style="display: grid; grid-template-columns: 1fr 300px; gap: var(--space-8);">
        <!-- Discussion List -->
        <div>
          ${discussions.map((d, i) => `
            <div class="discussion-item" data-disc-category="${d.category}">
              <div class="discussion-votes">
                <button class="discussion-vote-btn vote-up-btn" data-vote="${i}">
                  <i data-lucide="chevron-up" width="18" height="18"></i>
                </button>
                <span class="discussion-count" id="voteCount-${i}">${d.votes}</span>
                <button class="discussion-vote-btn vote-down-btn" data-vote="${i}">
                  <i data-lucide="chevron-down" width="18" height="18"></i>
                </button>
              </div>
              <div style="flex: 1;">
                <h6 style="font-size: var(--text-base); font-weight: 600; margin-bottom: var(--space-2); cursor: pointer; transition: color 0.15s;"
                    onmouseover="this.style.color='var(--primary)'" onmouseout="this.style.color='var(--text-primary)'">${d.title}</h6>
                <p style="font-size: var(--text-sm); color: var(--text-tertiary); margin-bottom: var(--space-3); line-clamp: 2;">${d.body}</p>
                <div style="display: flex; align-items: center; gap: var(--space-4); flex-wrap: wrap;">
                  <div style="display: flex; align-items: center; gap: var(--space-2);">
                    <div style="width: 24px; height: 24px; border-radius: 50%; background: var(--gradient-primary); display: flex; align-items: center; justify-content: center; color: white; font-size: 9px; font-weight: 700;">${d.avatar}</div>
                    <span style="font-size: var(--text-xs); font-weight: 500;">${d.author}</span>
                    <span style="font-size: var(--text-xs); color: var(--text-tertiary);">· ${d.time}</span>
                  </div>
                  <div style="display: flex; align-items: center; gap: var(--space-2); font-size: var(--text-xs); color: var(--text-tertiary);">
                    <i data-lucide="message-square" width="12" height="12"></i>
                    ${d.answers} answers
                  </div>
                  <div style="display: flex; align-items: center; gap: var(--space-2); font-size: var(--text-xs); color: var(--text-tertiary);">
                    <i data-lucide="eye" width="12" height="12"></i>
                    ${d.views.toLocaleString()} views
                  </div>
                  <div style="display: flex; gap: var(--space-1); margin-left: auto;">
                    ${d.tags.map(t => `<span class="tag" style="font-size: 10px; padding: 2px 8px;">${t}</span>`).join('')}
                  </div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>

        <!-- Leaderboard Sidebar -->
        <div>
          <div class="card" style="padding: var(--space-5);">
            <h6 style="font-size: var(--text-sm); font-weight: 700; margin-bottom: var(--space-4); display: flex; align-items: center; gap: var(--space-2);">
              <i data-lucide="trophy" width="16" height="16" style="color: var(--warning);"></i>
              Top Contributors
            </h6>
            <div style="display: flex; flex-direction: column; gap: var(--space-3);">
              ${leaderboard.map((l, i) => `
                <div style="display: flex; align-items: center; gap: var(--space-3); padding: var(--space-2) 0; ${i < leaderboard.length - 1 ? 'border-bottom: 1px solid var(--border-light);' : ''}">
                  <span style="font-size: var(--text-sm); font-weight: 700; color: var(--text-tertiary); min-width: 20px;">${l.badge || (i + 1)}</span>
                  <div style="width: 32px; height: 32px; border-radius: 50%; background: var(--gradient-primary); display: flex; align-items: center; justify-content: center; color: white; font-size: 10px; font-weight: 700;">${l.avatar}</div>
                  <div style="flex: 1;">
                    <div style="font-size: var(--text-sm); font-weight: 600;">${l.name}</div>
                    <div style="font-size: var(--text-xs); color: var(--text-tertiary);">${l.points.toLocaleString()} points</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Trending Tags -->
          <div class="card" style="padding: var(--space-5); margin-top: var(--space-4);">
            <h6 style="font-size: var(--text-sm); font-weight: 700; margin-bottom: var(--space-4); display: flex; align-items: center; gap: var(--space-2);">
              <i data-lucide="trending-up" width="16" height="16" style="color: var(--primary);"></i>
              Trending Tags
            </h6>
            <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);">
              <span class="tag tag-active">JEE 2025</span>
              <span class="tag">DASA Cutoff</span>
              <span class="tag">NEET Bio</span>
              <span class="tag">NIT CSE</span>
              <span class="tag">CIWG Docs</span>
              <span class="tag">SAT Math</span>
              <span class="tag">Mock Tests</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initCommunity() {
  try {
    // Vote button handlers
  document.querySelectorAll('.vote-up-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.getAttribute('data-vote');
      const counter = document.getElementById(`voteCount-${idx}`);
      if (counter) {
        const current = parseInt(counter.textContent);
        counter.textContent = current + 1;
        btn.style.color = 'var(--primary)';
      }
    });
  });

  document.querySelectorAll('.vote-down-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.getAttribute('data-vote');
      const counter = document.getElementById(`voteCount-${idx}`);
      if (counter) {
        const current = parseInt(counter.textContent);
        counter.textContent = current - 1;
        btn.style.color = 'var(--error)';
      }
    });
  });

  // Tab filtering
  document.querySelectorAll('[data-community-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-community-tab]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-community-tab');
      document.querySelectorAll('.discussion-item').forEach(item => {
        if (filter === 'all' || item.getAttribute('data-disc-category') === filter) {
          item.style.display = 'flex';
          item.style.animation = 'fadeInUp 0.3s ease';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  refreshIcons();
  } catch(err) {
    console.error("Community init error:", err);
  }
}
