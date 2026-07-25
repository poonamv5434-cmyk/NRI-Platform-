// ============================================
// LMSDoors — Courses Page
// ============================================
import { refreshIcons, makeClickable } from '../services/ui-utils.js';


const coursesData = [
  {
    id: 'jee-complete',
    title: 'JEE Complete Course 2025',
    instructor: 'Prof. Sharma',
    rating: 4.8,
    reviews: 2340,
    lessons: 120,
    duration: '180 hrs',
    price: '₹4,999',
    badge: 'Bestseller',
    badgeClass: 'badge-warning',
    gradient: 'linear-gradient(135deg, #6C4CF1, #9F7AFF)',
    icon: 'atom',
    category: 'jee'
  },
  {
    id: 'neet-biology',
    title: 'NEET Biology Masterclass',
    instructor: 'Dr. Patel',
    rating: 4.9,
    reviews: 1850,
    lessons: 85,
    duration: '120 hrs',
    price: '₹3,999',
    badge: 'Bestseller',
    badgeClass: 'badge-success',
    gradient: 'linear-gradient(135deg, #10B981, #3B82F6)',
    icon: 'heart-pulse',
    category: 'neet'
  },
  {
    id: 'sat-math',
    title: 'SAT Math Bootcamp',
    instructor: 'Sarah Johnson',
    rating: 4.7,
    reviews: 980,
    lessons: 60,
    duration: '80 hrs',
    price: '₹2,999',
    badge: 'New',
    badgeClass: 'badge-info',
    gradient: 'linear-gradient(135deg, #3B82F6, #06B6D4)',
    icon: 'calculator',
    category: 'sat'
  },
  {
    id: 'jee-physics',
    title: 'JEE Physics Foundation',
    instructor: 'Prof. Verma',
    rating: 4.8,
    reviews: 1560,
    lessons: 90,
    duration: '135 hrs',
    price: '₹3,499',
    badge: 'Bestseller',
    badgeClass: 'badge-warning',
    gradient: 'linear-gradient(135deg, #F59E0B, #EF4444)',
    icon: 'zap',
    category: 'jee'
  },
  {
    id: 'dasa-guide',
    title: 'DASA Application Guide',
    instructor: 'Admissions Team',
    rating: 4.9,
    reviews: 620,
    lessons: 15,
    duration: '12 hrs',
    price: 'FREE',
    badge: 'Free',
    badgeClass: 'badge-success',
    gradient: 'linear-gradient(135deg, #8B5CF6, #A855F7)',
    icon: 'graduation-cap',
    category: 'dasa'
  },
  {
    id: 'ap-calculus',
    title: 'AP Calculus BC',
    instructor: 'Dr. Williams',
    rating: 4.6,
    reviews: 430,
    lessons: 45,
    duration: '65 hrs',
    price: '₹2,499',
    badge: 'New',
    badgeClass: 'badge-info',
    gradient: 'linear-gradient(135deg, #EF4444, #F97316)',
    icon: 'sigma',
    category: 'ap'
  }
];

function renderStars(rating) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  let html = '';
  for (let i = 0; i < full; i++) html += '<i data-lucide="star" width="12" height="12" style="fill: var(--warning); color: var(--warning);"></i>';
  if (hasHalf) html += '<i data-lucide="star-half" width="12" height="12" style="fill: var(--warning); color: var(--warning);"></i>';
  const remaining = 5 - full - (hasHalf ? 1 : 0);
  for (let i = 0; i < remaining; i++) html += '<i data-lucide="star" width="12" height="12" style="color: var(--gray-300);"></i>';
  return html;
}

export function renderCourses() {
  return `
    <div class="courses-page">
      <!-- Header -->
      <div class="section-header" style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--space-6);">
        <div>
          <h3>Courses</h3>
          <p style="margin-top: var(--space-2);">Master every exam with expert-led courses designed for top scores.</p>
        </div>
        <a href="#/membership" class="btn btn-primary">
          <i data-lucide="crown" width="16" height="16"></i>
          Get Premium
        </a>
      </div>

      <!-- Filter Tabs -->
      <div class="tabs" style="margin-bottom: var(--space-8);">
        <div class="tab active" data-course-filter="all">All Courses</div>
        <div class="tab" data-course-filter="jee">JEE</div>
        <div class="tab" data-course-filter="neet">NEET</div>
        <div class="tab" data-course-filter="sat">SAT</div>
        <div class="tab" data-course-filter="ap">AP</div>
        <div class="tab" data-course-filter="dasa">DASA</div>
      </div>

      <!-- Course Grid -->
      <div class="course-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: var(--space-6); margin-bottom: var(--space-12);">
        ${coursesData.map(course => `
          <div class="course-card" data-category="${course.category}" style="background: white; border: 1px solid var(--border); border-radius: var(--radius-lg); overflow: hidden; transition: all var(--transition-base); cursor: pointer;">
            <div style="height: 160px; background: ${course.gradient}; display: flex; align-items: center; justify-content: center; position: relative;">
              <i data-lucide="${course.icon}" width="48" height="48" style="color: rgba(255,255,255,0.9);"></i>
              <span class="badge ${course.badgeClass}" style="position: absolute; top: 12px; left: 12px;">${course.badge}</span>
            </div>
            <div style="padding: var(--space-5);">
              <h6 style="font-size: var(--text-base); font-weight: 600; margin-bottom: var(--space-2);">${course.title}</h6>
              <p style="font-size: var(--text-xs); color: var(--text-tertiary); margin-bottom: var(--space-3);">by ${course.instructor}</p>
              <div style="display: flex; align-items: center; gap: var(--space-2); margin-bottom: var(--space-3);">
                <div style="display: flex; gap: 1px;">${renderStars(course.rating)}</div>
                <span style="font-size: var(--text-xs); font-weight: 600;">${course.rating}</span>
                <span style="font-size: var(--text-xs); color: var(--text-tertiary);">(${course.reviews.toLocaleString()})</span>
              </div>
              <div style="display: flex; align-items: center; gap: var(--space-4); font-size: var(--text-xs); color: var(--text-tertiary); margin-bottom: var(--space-4);">
                <span style="display: flex; align-items: center; gap: 4px;">
                  <i data-lucide="play-circle" width="12" height="12"></i>
                  ${course.lessons} lessons
                </span>
                <span style="display: flex; align-items: center; gap: 4px;">
                  <i data-lucide="clock" width="12" height="12"></i>
                  ${course.duration}
                </span>
              </div>
              <div style="display: flex; align-items: center; justify-content: space-between; padding-top: var(--space-3); border-top: 1px solid var(--border-light);">
                <span style="font-size: var(--text-xl); font-weight: 800; color: ${course.price === 'FREE' ? 'var(--success)' : 'var(--text-primary)'};">${course.price}</span>
                <button class="btn btn-primary btn-sm">Enroll Now</button>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- My Courses Section -->
      <div style="margin-top: var(--space-8);">
        <h4 style="margin-bottom: var(--space-6);">My Courses</h4>
        <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(400px, 1fr)); gap: var(--space-5);">
          <div class="card" style="padding: var(--space-5);">
            <div style="display: flex; gap: var(--space-4);">
              <div style="width: 72px; height: 72px; border-radius: var(--radius-md); background: linear-gradient(135deg, #6C4CF1, #9F7AFF); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <i data-lucide="atom" width="28" height="28" style="color: white;"></i>
              </div>
              <div style="flex: 1;">
                <h6 style="font-size: var(--text-sm); font-weight: 600; margin-bottom: var(--space-1);">JEE Complete Course 2025</h6>
                <p style="font-size: var(--text-xs); color: var(--text-tertiary); margin-bottom: var(--space-3);">Prof. Sharma · 42 of 120 lessons completed</p>
                <div style="display: flex; align-items: center; gap: var(--space-3);">
                  <div class="progress" style="flex: 1;"><div class="progress-bar" style="width: 35%;"></div></div>
                  <span style="font-size: var(--text-xs); font-weight: 600; color: var(--primary);">35%</span>
                </div>
              </div>
            </div>
            <div style="margin-top: var(--space-4); display: flex; gap: var(--space-2);">
              <button class="btn btn-primary btn-sm" style="flex: 1;">Continue Learning</button>
              <button class="btn btn-outline btn-sm">
                <i data-lucide="bookmark" width="14" height="14"></i>
              </button>
            </div>
          </div>

          <div class="card" style="padding: var(--space-5);">
            <div style="display: flex; gap: var(--space-4);">
              <div style="width: 72px; height: 72px; border-radius: var(--radius-md); background: linear-gradient(135deg, #10B981, #3B82F6); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <i data-lucide="heart-pulse" width="28" height="28" style="color: white;"></i>
              </div>
              <div style="flex: 1;">
                <h6 style="font-size: var(--text-sm); font-weight: 600; margin-bottom: var(--space-1);">NEET Biology Masterclass</h6>
                <p style="font-size: var(--text-xs); color: var(--text-tertiary); margin-bottom: var(--space-3);">Dr. Patel · 68 of 85 lessons completed</p>
                <div style="display: flex; align-items: center; gap: var(--space-3);">
                  <div class="progress" style="flex: 1;"><div class="progress-bar" style="width: 80%; background: var(--gradient-success);"></div></div>
                  <span style="font-size: var(--text-xs); font-weight: 600; color: var(--success);">80%</span>
                </div>
              </div>
            </div>
            <div style="margin-top: var(--space-4); display: flex; gap: var(--space-2);">
              <button class="btn btn-primary btn-sm" style="flex: 1;">Continue Learning</button>
              <button class="btn btn-outline btn-sm">
                <i data-lucide="bookmark" width="14" height="14"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initCourses() {
  // Tab filtering
  document.querySelectorAll('[data-course-filter]').forEach(tab => {
    makeClickable(tab, () => {
      document.querySelectorAll('[data-course-filter]').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-course-filter');
      document.querySelectorAll('.course-card').forEach(card => {
        if (filter === 'all' || card.getAttribute('data-category') === filter) {
          card.style.display = 'block';
          card.style.animation = 'fadeInUp 0.3s ease';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Hover effects
  document.querySelectorAll('.course-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-4px)';
      card.style.boxShadow = '0 8px 30px rgba(108, 76, 241, 0.12)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
      card.style.boxShadow = 'none';
    });
  });

  refreshIcons();
}
