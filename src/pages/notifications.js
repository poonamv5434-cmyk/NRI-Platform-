// ============================================
// LMSDoors — Notification Center (#/notifications)
// ============================================

import { getProfile, generateNotifications, getTimelineWithStatus, getDocumentCompletionPercent } from '../data/admission-data.js';
import { refreshIcons, showEmptyState } from '../services/ui-utils.js';
import { CONFIG } from '../config.js';

let filterNotif = 'All';

export function renderNotifications() {
    let dynamicNotifs = [];
    try {
        dynamicNotifs = generateNotifications() || [];
    } catch (e) { console.error(e); }
    const hardcodedDefaults = [
        {cat:'AI', text:'AI Study Buddy detected a weakness in Thermodynamics. Review recommended.', icon:'bot', color:'var(--primary)', date:'2 hours ago', read:false},
        {cat:'System', text:'LMSDoors V7.0 is now available with Country-Based Admission Assistant.', icon:'sparkles', color:'var(--info)', date:'Today', read:false},
        {cat:'AI', text:'Your mock test average improved by 12% this week. Keep it up!', icon:'trending-up', color:'var(--success)', date:'Yesterday', read:true}
    ];

    const notifications = [...dynamicNotifs, ...hardcodedDefaults];
    const unreadCount = notifications.filter(n => !n.read).length;
    const categories = ['All', 'Admissions', 'Deadlines', 'Documents', 'AI', 'System'];

    const alertsHtml = notifications.map((n, index) => `
        <div class="cw-card notif-item-card" data-cat="${n.cat}" data-index="${index}" style="margin-bottom:12px;padding:16px;display:flex;align-items:center;gap:14px;transition:transform 0.2s">
            <div style="width:40px;height:40px;border-radius:50%;background:rgba(0,0,0,0.05);color:${n.color};display:flex;align-items:center;justify-content:center;flex-shrink:0">
                <i data-lucide="${n.icon}" width="20" height="20"></i>
            </div>
            <div style="flex:1">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
                    <span class="badge badge-neutral">${n.cat}</span>
                    <span style="font-size:12px;color:var(--text-tertiary)">${n.date}</span>
                    ${!n.read ? '<div class="unread-dot" style="width:8px;height:8px;border-radius:50%;background:var(--primary)"></div>' : ''}
                </div>
                <p class="notif-text" style="font-size:14px;margin:0;font-weight:${n.read ? '400' : '600'};color:var(--text-primary)">${n.text}</p>
            </div>
            ${!n.read ? `
                <button class="btn btn-outline btn-sm mark-read-btn" data-index="${index}" style="flex-shrink:0">Mark as read</button>
            ` : ''}
        </div>
    `).join('');

    return `
    <div style="max-width:800px;margin:0 auto;padding:20px">
        <!-- Header -->
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:28px;flex-wrap:wrap;gap:16px">
            <div>
                <h2 style="font-size:28px;font-weight:800;margin-bottom:8px;display:flex;align-items:center;gap:12px">
                    Notification Center
                    ${unreadCount > 0 ? `<span class="badge unread-badge" style="background:var(--primary);color:white">${unreadCount} Unread</span>` : ''}
                </h2>
                <p style="color:var(--text-secondary);font-size:14px">Stay updated with your admission progress, deadlines, and AI insights.</p>
            </div>
            <button class="btn btn-primary" id="markAllReadBtn">Mark All Read</button>
        </div>

        <!-- Filters -->
        <div class="admission-tabs" id="notifFilters" style="margin-bottom:24px">
            ${categories.map(c => `
                <button class="admission-tab ${filterNotif === c ? 'active' : ''}" data-cat="${c}">${c}</button>
            `).join('')}
        </div>

        <!-- Alerts Container -->
        <div id="alertsListContainer">${alertsHtml || showEmptyState('No notifications', 'You are all caught up!')}</div>
    </div>
    `;
}

export function initNotifications() {
    // Filter tabs
    const filterTabs = document.querySelectorAll('#notifFilters .admission-tab');
    filterTabs.forEach(btn => {
        btn.addEventListener('click', () => {
            filterNotif = btn.getAttribute('data-cat');
            filterTabs.forEach(b => b.classList.toggle('active', b === btn));
            
            document.querySelectorAll('.notif-item-card').forEach(card => {
                const cat = card.getAttribute('data-cat');
                card.style.display = (filterNotif === 'All' || cat === filterNotif) ? 'flex' : 'none';
            });
        });
    });

    // Mark as read buttons
    document.querySelectorAll('.mark-read-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.notif-item-card');
            const dot = card.querySelector('.unread-dot');
            const text = card.querySelector('.notif-text');
            if (dot) dot.remove();
            if (text) text.style.fontWeight = '400';
            e.target.remove();
            
            updateUnreadCountBadge();
        });
    });

    // Mark all read button
    const markAllBtn = document.getElementById('markAllReadBtn');
    if (markAllBtn) {
        markAllBtn.addEventListener('click', () => {
            document.querySelectorAll('.unread-dot').forEach(dot => dot.remove());
            document.querySelectorAll('.notif-text').forEach(text => text.style.fontWeight = '400');
            document.querySelectorAll('.mark-read-btn').forEach(btn => btn.remove());
            
            const badge = document.querySelector('.unread-badge');
            if (badge) badge.remove();
        });
    }

    refreshIcons();
}

function updateUnreadCountBadge() {
    const badge = document.querySelector('.unread-badge');
    if (badge) {
        const currentCount = parseInt(badge.textContent);
        if (!isNaN(currentCount) && currentCount > 1) {
            badge.textContent = (currentCount - 1) + ' Unread';
        } else {
            badge.remove();
        }
    }
}
