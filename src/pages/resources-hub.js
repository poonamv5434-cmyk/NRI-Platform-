import { refreshIcons, showEmptyState } from '../services/ui-utils.js';

// Resources Hub Page
export function renderResourcesHub() {
  const resources = [
    { icon: 'book-open', name: 'Notes', desc: '2,500+ detailed notes across all subjects and chapters', count: '2,500+', color: 'var(--primary-100)', iconColor: 'var(--primary)', link: '#/notes' },
    { icon: 'layers', name: 'Flashcards', desc: '5,000+ flashcards for quick revision before exams', count: '5,000+', color: 'var(--info-light)', iconColor: 'var(--info)', link: '#/flashcards' },
    { icon: 'help-circle', name: 'Question Bank', desc: '10,000+ practice questions with detailed solutions', count: '10,000+', color: 'var(--success-light)', iconColor: 'var(--success)', link: '#/question-bank' },
    { icon: 'brain', name: 'Mind Maps', desc: 'Visual concept maps for better understanding', count: '800+', color: 'var(--warning-light)', iconColor: 'var(--warning)', link: '#/mind-maps' },
    { icon: 'calculator', name: 'Formula Sheets', desc: 'Quick reference formula sheets for all subjects', count: '200+', color: 'var(--error-light)', iconColor: 'var(--error)', link: '#/formula-sheets' },
    { icon: 'file-check', name: 'Mock Tests', desc: '100+ full-length and chapter-wise mock tests', count: '100+', color: '#E0E7FF', iconColor: '#4F46E5', link: '#/mock-tests' },
  ];
  return `
  <div class="resources-hub-page">
    <div class="hero animate-fadeIn" style="text-align:center">
      <div class="hero-blob hero-blob-1"></div>
      <div class="hero-blob hero-blob-2"></div>
      <div class="hero-grid"></div>
      <div class="hero-content">
        <h1>Study Resources</h1>
        <p>Everything you need to ace your exams — notes, flashcards, question banks, and more.</p>
        <div class="home-search" style="margin-top:24px">
          <input type="text" placeholder="Search resources by topic, subject, or exam..." />
          <button class="btn">Search</button>
        </div>
      </div>
    </div>

    <section class="section">
      <div class="section-header"><h2>Browse by Category</h2></div>
      <div class="grid grid-3">
        ${resources.map((r, i) => `
          <a href="${r.link}" class="card card-hover-lift animate-fadeInUp stagger-${i+1}" style="text-align:center;padding:32px 24px">
            <div class="card-icon" style="background:${r.color};color:${r.iconColor};width:64px;height:64px;margin:0 auto 16px;border-radius:16px">
              <i data-lucide="${r.icon}" width="28" height="28"></i>
            </div>
            <h4 style="margin-bottom:8px">${r.name}</h4>
            <p style="font-size:var(--text-sm)">${r.desc}</p>
            <div class="badge badge-primary" style="margin-top:12px">${r.count} Resources</div>
          </a>
        `).join('')}
      </div>
    </section>

    <section class="section reveal">
      <div class="section-header">
        <h2>Popular Topics</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <span class="chip active">Physics</span>
          <span class="chip">Chemistry</span>
          <span class="chip">Mathematics</span>
          <span class="chip">Biology</span>
        </div>
      </div>
      <div class="grid grid-4">
        ${['Newton\'s Laws of Motion', 'Organic Chemistry Reactions', 'Integral Calculus', 'Cell Biology', 'Thermodynamics', 'Chemical Bonding', 'Coordinate Geometry', 'Genetics & Evolution'].map((t, i) => `
          <a href="#/notes" class="resource-card animate-fadeInUp stagger-${i+1}">
            <div class="resource-icon" style="background:var(--gray-100);color:var(--text-secondary)"><i data-lucide="file-text" width="18" height="18"></i></div>
            <div class="resource-info"><h4 style="font-size:var(--text-sm)">${t}</h4><p style="font-size:var(--text-xs)">12 notes · 45 questions</p></div>
          </a>
        `).join('')}
      </div>
    </section>
  </div>`;
}

export function initResourcesHub() {
  refreshIcons();
}
