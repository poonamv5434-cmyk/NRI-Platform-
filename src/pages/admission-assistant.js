import {
    COUNTRIES, CITIZENSHIP_TYPES, ADMISSION_TYPES, COUNTRY_DOCUMENTS, DOCUMENT_TYPES,
    getProfile, saveProfile, getRequiredDocuments, getOptionalDocuments, checkEligibility,
    getTimelineWithStatus, getDocumentCompletionPercent, getDocuments
} from '../data/admission-data.js';
import { refreshIcons, showEmptyState } from '../services/ui-utils.js';
import CONFIG from '../config.js';

export function renderAdmissionAssistant(id, sub) {
    const currentTab = sub || 'profile';
    let profile = {};
    try {
        profile = getProfile() || {};
    } catch (e) { console.error(e); }
    
    // Breadcrumbs
    let breadcrumb = `
        <div class="cw-breadcrumb">
            <a href="#/">Home</a> > <a href="#/admission-assistant">Admission Assistant</a> > <span>${currentTab.charAt(0).toUpperCase() + currentTab.slice(1)}</span>
        </div>
    `;

    // Tabs
    const tabs = ['profile', 'checklist', 'timeline', 'recommendations', 'progress'];
    let tabsHtml = `<div class="ciwg-tabs admission-tabs">`;
    tabs.forEach(tab => {
        const activeClass = currentTab === tab ? 'active' : '';
        tabsHtml += `<a href="#/admission-assistant/${tab}" class="ciwg-tab admission-tab ${activeClass}">${tab.charAt(0).toUpperCase() + tab.slice(1)}</a>`;
    });
    tabsHtml += `</div>`;
    
    // Content
    let contentHtml = '';
    if (currentTab === 'profile') {
        contentHtml = renderProfile(profile);
    } else if (currentTab === 'checklist') {
        contentHtml = renderChecklist(profile);
    } else if (currentTab === 'timeline') {
        contentHtml = renderTimeline(profile);
    } else if (currentTab === 'recommendations') {
        contentHtml = renderRecommendations(profile);
    } else if (currentTab === 'progress') {
        contentHtml = renderProgress(profile);
    }

    return `
        <div class="ciwg-page page-admission-assistant">
            ${breadcrumb}
            <div class="page-header">
                <h1 class="page-title">Country-Based Admission Assistant</h1>
                <p class="page-description">Manage your university applications across multiple countries.</p>
            </div>
            ${tabsHtml}
            <div class="tab-content" id="admission-tab-content">
                ${contentHtml}
            </div>
        </div>
    `;
}

function renderProfile(profile) {
    let countryOptions = Object.keys(COUNTRIES).map(code => 
        `<option value="${code}" ${profile.country === code ? 'selected' : ''}>${COUNTRIES[code].flag} ${COUNTRIES[code].name}</option>`
    ).join('');
    
    let citizenshipOptions = Object.keys(CITIZENSHIP_TYPES).map(code => 
        `<option value="${code}" ${profile.citizenship === code ? 'selected' : ''}>${CITIZENSHIP_TYPES[code]}</option>`
    ).join('');

    let admissionOptions = Object.keys(ADMISSION_TYPES).map(code => 
        `<option value="${code}" ${profile.admissionType === code ? 'selected' : ''}>${ADMISSION_TYPES[code]}</option>`
    ).join('');
    
    const eligibility = checkEligibility(profile.country, profile.citizenship, profile.admissionType);
    let eligibilityHtml = '';
    if (eligibility && eligibility.eligible !== undefined) {
        if (eligibility.eligible) {
            eligibilityHtml = `<span class="badge badge-success"><i data-lucide="check-circle" width="16" height="16"></i> Eligible</span> <p style="margin-top: 0.5rem;">${eligibility.message}</p>`;
        } else {
            eligibilityHtml = `<span class="badge badge-error"><i data-lucide="x-circle" width="16" height="16"></i> Not Eligible</span> <p style="margin-top: 0.5rem;">${eligibility.message}</p>`;
        }
    }

    return `
        <div class="cw-card card">
            <h2 style="margin-top: 0; margin-bottom: 1.5rem;">Your Profile</h2>
            <div class="cw-form-row input-group" style="margin-bottom: 1rem;">
                <label class="input-label" style="display: block; margin-bottom: 0.5rem; font-weight: bold;">Target Country</label>
                <select class="select input" id="profile-country" style="width: 100%; padding: 0.5rem;">${countryOptions}</select>
            </div>
            <div class="cw-form-row input-group" style="margin-bottom: 1rem;">
                <label class="input-label" style="display: block; margin-bottom: 0.5rem; font-weight: bold;">Citizenship</label>
                <select class="select input" id="profile-citizenship" style="width: 100%; padding: 0.5rem;">${citizenshipOptions}</select>
            </div>
            <div class="cw-form-row input-group" style="margin-bottom: 1rem;">
                <label class="input-label" style="display: block; margin-bottom: 0.5rem; font-weight: bold;">Admission Type</label>
                <select class="select input" id="profile-admission-type" style="width: 100%; padding: 0.5rem;">${admissionOptions}</select>
            </div>
            <div class="eligibility-result" id="eligibility-result" style="margin-top: 1.5rem; margin-bottom: 1.5rem; padding: 1rem; background-color: var(--background-secondary); border-radius: 8px;">
                ${eligibilityHtml}
            </div>
            <button class="btn btn-primary cw-btn-primary" id="save-profile-btn">Save Profile</button>
        </div>
    `;
}

function renderChecklist(profile) {
    if (!profile.country || !profile.citizenship) {
        return `<div class="cw-card card">${showEmptyState('Profile Incomplete', 'Please complete your profile to view the checklist.')}</div>`;
    }
    let requiredDocs = [];
    let optionalDocs = [];
    let userDocs = {};
    try {
        requiredDocs = getRequiredDocuments(profile.country, profile.citizenship, profile.admissionType) || [];
        optionalDocs = getOptionalDocuments(profile.country, profile.citizenship, profile.admissionType) || [];
        userDocs = getDocuments() || {};
    } catch (e) { console.error(e); }
    
    const countryData = COUNTRY_DOCUMENTS[profile.country];
    let notesHtml = '';
    if (countryData && countryData.notes && countryData.notes.length > 0) {
        notesHtml = `<div class="cw-card card card-flat" style="background-color: var(--primary-50); border: 1px solid var(--primary-100); margin-bottom: 1.5rem;">
            <h4 style="margin-top: 0;">Country Specific Notes</h4>
            <ul style="margin-bottom: 0;">${countryData.notes.map(n => `<li>${n}</li>`).join('')}</ul>
        </div>`;
    }

    let parentHtml = '';
    if (countryData && countryData.parentEmployment) {
        const parentDocs = countryData.parentEmploymentDocs || ['parent_tax', 'parent_employer_letter']; // Fallback
        parentHtml = renderDocList(parentDocs, 'Parent Employment Documents (Required)', userDocs);
    }
    
    function renderDocList(docs, title, userDocs) {
        if (!docs || docs.length === 0) return '';
        let listHtml = docs.map(docItem => {
            const docId = typeof docItem === 'object' ? docItem.id : docItem;
            const docInfo = typeof docItem === 'object' ? docItem : (DOCUMENT_TYPES.find(d => d.id === docId) || { label: docId, desc: '' });
            const docData = userDocs[docId] || { status: 'Missing' };
            const status = docData.status;
            let badgeClass = 'badge-warning';
            if (status === 'Uploaded' || status === 'Approved' || status === 'uploaded') badgeClass = 'badge-success';
            if (status === 'Missing') badgeClass = 'badge-error';
            if (status === 'Expired') badgeClass = 'badge-error';
            
            return `
            <div class="activity-item" style="display: flex; align-items: center; justify-content: space-between; padding: 1rem; border-bottom: 1px solid var(--border-color);">
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <div style="color: var(--primary);">
                        <i data-lucide="${docInfo.icon || 'file-text'}" width="24" height="24"></i>
                    </div>
                    <div>
                        <h4 style="margin: 0;">${docInfo.label || docInfo.name || docId}</h4>
                        <p style="margin: 0; font-size: 0.875rem; color: var(--text-secondary);">${docInfo.desc || docInfo.description || ''}</p>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <span class="badge ${badgeClass}">${status}</span>
                    <a href="#/documents" class="btn btn-outline btn-sm cw-btn-outline" title="Upload in Vault"><i data-lucide="upload" width="16" height="16"></i> Upload</a>
                </div>
            </div>`;
        }).join('');
        return `
        <div class="cw-card card" style="margin-bottom: 1.5rem;">
            <h3 style="margin-top: 0; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">${title}</h3>
            <div class="doc-list">
                ${listHtml}
            </div>
        </div>`;
    }

    return `
        <div>
            <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem;">
                <button class="btn btn-primary cw-btn-primary" id="btn-print-checklist"><i data-lucide="printer" width="16" height="16"></i> Print</button>
                <button class="btn btn-outline cw-btn-outline" id="btn-dl-checklist"><i data-lucide="download" width="16" height="16"></i> Download PDF</button>
            </div>
            ${notesHtml}
            ${renderDocList(requiredDocs, 'Required Documents', userDocs)}
            ${parentHtml}
            ${renderDocList(optionalDocs, 'Optional Documents', userDocs)}
        </div>
    `;
}

function renderTimeline(profile) {
    let timeline = [];
    try {
        timeline = getTimelineWithStatus() || [];
    } catch (e) { console.error(e); }
    
    if (!timeline || timeline.length === 0) return `<div class="cw-card card">${showEmptyState('No Timeline', 'No timeline data available.')}</div>`;

    let timelineHtml = timeline.map(stage => {
        let statusColor = 'var(--text-secondary)';
        let icon = 'circle';
        let extraClass = '';
        if (stage.status === 'completed') {
            statusColor = 'var(--success)';
            icon = 'check-circle';
        } else if (stage.status === 'current') {
            statusColor = 'var(--primary)';
            icon = 'circle-dot';
            extraClass = 'pulse';
        } else if (stage.status === 'missed') {
            statusColor = 'var(--error)';
            icon = 'alert-circle';
        }
        
        let actionsHtml = stage.actions ? stage.actions.map(a => `<li>${a}</li>`).join('') : '';

        return `
        <div class="activity-item" style="display: flex; gap: 1.5rem; margin-bottom: 2rem; position: relative;">
            <div style="color: ${statusColor}; z-index: 1; background: var(--card-bg);" class="${extraClass}">
                <i data-lucide="${icon}" width="24" height="24"></i>
            </div>
            <div style="flex: 1;">
                <h3 style="margin: 0; color: ${statusColor};">${stage.stage}</h3>
                <div style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.5rem;">${stage.dateStart} → ${stage.dateEnd}</div>
                <p style="margin-top: 0; margin-bottom: 0.5rem;">${stage.desc}</p>
                ${actionsHtml ? `<ul style="margin: 0; padding-left: 1.5rem; font-size: 0.875rem; color: var(--text-secondary);">${actionsHtml}</ul>` : ''}
            </div>
        </div>`;
    }).join('');

    return `
    <div class="cw-card card activity-timeline">
        <h2 style="margin-top: 0; margin-bottom: 1.5rem;">Application Timeline 2027</h2>
        <div style="margin-top: 1.5rem; padding-left: 11px; border-left: 2px solid var(--border-color);">
            ${timelineHtml}
        </div>
    </div>`;
}

function renderRecommendations(profile) {
    if (!profile.country) return `<div class="cw-card card">Please complete your profile to view recommendations.</div>`;
    const countryName = COUNTRIES[profile.country]?.name || profile.country;
    return `
    <div class="ciwg-grid-2 grid-2 grid-responsive-2" style="gap: 1.5rem;">
        <div class="cw-card card">
            <h3 style="margin-top: 0;">Eligible Colleges</h3>
            <p style="font-size: 2.5rem; font-weight: bold; color: var(--primary); margin: 0.5rem 0;">12</p>
            <p>Based on your profile, you are eligible for 12 top colleges in ${countryName}.</p>
            <button class="btn btn-outline cw-btn-outline" style="margin-top: 1rem;">View Colleges</button>
        </div>
        <div class="cw-card card">
            <h3 style="margin-top: 0;">Required Scores</h3>
            <ul style="padding-left: 1.5rem; margin-bottom: 0;">
                <li>IELTS: 6.5+ or TOEFL: 90+</li>
                <li>SAT: Optional but recommended</li>
                <li>High School GPA: 3.0+</li>
            </ul>
        </div>
        <div class="cw-card card">
            <h3 style="margin-top: 0;">Preparation Tips</h3>
            <ul style="padding-left: 1.5rem; margin-bottom: 0;">
                <li>Start gathering financial documents early.</li>
                <li>Request Letters of Recommendation now.</li>
                <li>Draft your Statement of Purpose (SOP).</li>
            </ul>
        </div>
        <div class="cw-card card">
            <h3 style="margin-top: 0;">Next Steps</h3>
            <p style="margin-bottom: 0;">Complete your document checklist to unlock further AI recommendations tailored to your background and selected country.</p>
        </div>
    </div>`;
}

function renderProgress(profile) {
    if (!profile.country) return `<div class="cw-card card">Please complete your profile to view progress.</div>`;
    
    const percent = getDocumentCompletionPercent(profile.country, profile.citizenship, profile.admissionType);
    const reqDocs = getRequiredDocuments(profile.country, profile.citizenship, profile.admissionType);
    const userDocs = getDocuments();

    let missingAlerts = reqDocs.filter(docId => !userDocs[docId] || userDocs[docId].status === 'Missing' || userDocs[docId].status === 'Expired').map(docId => {
        const docInfo = DOCUMENT_TYPES[docId] || {name: docId};
        return `<div style="background-color: var(--error); color: white; padding: 0.75rem 1rem; border-radius: 4px; margin-bottom: 0.75rem; display: flex; align-items: center; gap: 0.5rem;">
            <i data-lucide="alert-triangle" width="16" height="16"></i> Missing: ${docInfo.name}
        </div>`;
    }).join('');

    let docStatusList = reqDocs.map(docId => {
        const docInfo = DOCUMENT_TYPES[docId] || {name: docId};
        const status = userDocs[docId] ? userDocs[docId].status : 'Missing';
        const isOk = status === 'Uploaded' || status === 'Approved';
        return `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0; border-bottom: 1px solid var(--border-color);">
            <span>${docInfo.name}</span>
            <span>${isOk ? '<i data-lucide="check" style="color: var(--success);" width="20" height="20"></i>' : '<i data-lucide="x" style="color: var(--error);" width="20" height="20"></i>'}</span>
        </div>`;
    }).join('');

    return `
    <div class="cw-card card">
        <h2 style="margin-top: 0; margin-bottom: 1.5rem;">Completion Progress</h2>
        <div style="margin-bottom: 2.5rem;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-weight: bold;">
                <span>Overall Application Readiness</span>
                <span>${percent}%</span>
            </div>
            <div style="height: 16px; background-color: var(--background-secondary); border-radius: 8px; overflow: hidden; border: 1px solid var(--border-color);">
                <div style="height: 100%; width: ${percent}%; background-color: var(--primary); border-radius: 8px; transition: width 0.3s ease;"></div>
            </div>
        </div>
        
        <div class="ciwg-grid-2 grid-2 grid-responsive-2" style="gap: 2rem;">
            <div>
                <h3 style="margin-top: 0; margin-bottom: 1rem;">Required Items Status</h3>
                <div>
                    ${docStatusList || '<p>No required items.</p>'}
                </div>
            </div>
            <div>
                <h3 style="margin-top: 0; margin-bottom: 1rem;">Action Required</h3>
                <div>
                    ${missingAlerts || '<div style="background-color: var(--success); color: white; padding: 0.75rem 1rem; border-radius: 4px; display: flex; align-items: center; gap: 0.5rem;"><i data-lucide="check-circle" width="16" height="16"></i> All required items are complete or uploaded!</div>'}
                </div>
            </div>
        </div>
    </div>`;
}

export function initAdmissionAssistant(id, sub) {
    refreshIcons();

    // Bind profile selectors if they exist
    const cSelect = document.getElementById('profile-country');
    const citSelect = document.getElementById('profile-citizenship');
    const aSelect = document.getElementById('profile-admission-type');
    const saveBtn = document.getElementById('save-profile-btn');

    function updateEligibility() {
        if (!cSelect || !citSelect || !aSelect) return;
        const res = checkEligibility(cSelect.value, citSelect.value, aSelect.value);
        const elRes = document.getElementById('eligibility-result');
        if (elRes && res) {
            if (res.eligible) {
                elRes.innerHTML = `<span class="badge badge-success"><i data-lucide="check-circle" width="16" height="16"></i> Eligible</span> <p style="margin-top: 0.5rem; margin-bottom: 0;">${res.conditions ? res.conditions.join(', ') : 'Eligible for admission'}</p>`;
            } else {
                elRes.innerHTML = `<span class="badge badge-error"><i data-lucide="x-circle" width="16" height="16"></i> Not Eligible</span> <p style="margin-top: 0.5rem; margin-bottom: 0;">${res.conditions ? res.conditions.join(', ') : 'Not eligible for this category'}</p>`;
            }
            refreshIcons();
        }
    }

    if (cSelect) cSelect.addEventListener('change', updateEligibility);
    if (citSelect) citSelect.addEventListener('change', updateEligibility);
    if (aSelect) aSelect.addEventListener('change', updateEligibility);

    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            if (!cSelect || !citSelect || !aSelect) return;
            const profile = {
                country: cSelect.value,
                citizenship: citSelect.value,
                admissionType: aSelect.value
            };
            try {
                saveProfile(profile);
            } catch(e) { console.error(e); }
            
            const btnOriginalText = saveBtn.innerText;
            saveBtn.innerText = 'Saved!';
            saveBtn.classList.add('badge-success'); // Visual feedback
            setTimeout(() => {
                saveBtn.innerText = btnOriginalText;
                saveBtn.classList.remove('badge-success');
            }, 2000);
        });
    }

    // Checklist bindings
    const printBtn = document.getElementById('btn-print-checklist');
    const dlBtn = document.getElementById('btn-dl-checklist');
    if (printBtn) printBtn.addEventListener('click', () => window.print());
    if (dlBtn) dlBtn.addEventListener('click', () => alert('Downloading Checklist PDF...'));
}
