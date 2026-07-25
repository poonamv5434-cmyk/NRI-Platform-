import {
  DOCUMENT_TYPES,
  getDocuments,
  saveDocuments,
  getProfile,
  getRequiredDocuments,
  getDocumentCompletionPercent
} from '../data/admission-data.js';
import { refreshIcons, showEmptyState, showErrorState } from '../services/ui-utils.js';
import CONFIG from '../config.js';

export function renderDocumentVault(id = '', sub = '') {
  const completionPercent = getDocumentCompletionPercent();
  
  return `
    <div class="ciwg-page">
      <div class="page-header">
        <div>
          <h1 class="page-title">Document Vault</h1>
          <p class="page-description">Manage and securely store student documents</p>
          <div style="margin-top: 1rem; display: flex; align-items: center; gap: 1rem;">
            <div style="flex: 1; background: var(--background-secondary); height: 8px; border-radius: 4px; overflow: hidden;">
              <div style="width: ${completionPercent}%; background: var(--primary); height: 100%;"></div>
            </div>
            <span style="font-weight: 500; font-size: 0.875rem;">${completionPercent}% Complete</span>
          </div>
        </div>
        <div style="display: flex; gap: 0.75rem;">
          <button class="btn btn-outline" id="print-checklist-btn">
            <i data-lucide="printer" width="18" height="18"></i>
            Print Checklist
          </button>
          <button class="btn btn-primary" id="download-all-btn">
            <i data-lucide="download" width="18" height="18"></i>
            Download All
          </button>
        </div>
      </div>

      <div class="admission-tabs" style="margin-bottom: 2rem;">
        <a href="#/documents/all" class="admission-tab ${sub === 'all' || !sub ? 'active' : ''}">All Documents</a>
        <a href="#/documents/required" class="admission-tab ${sub === 'required' ? 'active' : ''}">Required</a>
        <a href="#/documents/missing" class="admission-tab ${sub === 'missing' ? 'active' : ''}">Missing</a>
        <a href="#/documents/expired" class="admission-tab ${sub === 'expired' ? 'active' : ''}">Expired/Expiring</a>
      </div>

      <div class="grid grid-3" id="document-grid">
        <!-- Rendered by init function -->
      </div>
    </div>
  `;
}

export function initDocumentVault(id = '', sub = '') {
  const grid = document.getElementById('document-grid');
  if (!grid) return;

  const currentTab = sub || 'all';
  let profile = {};
  try {
      profile = getProfile() || {};
  } catch (e) {
      console.error(e);
  }
  let requiredDocObjs = [];
  try {
      requiredDocObjs = getRequiredDocuments(profile.country, profile.citizenship) || [];
  } catch (e) {
      console.error(e);
  }
  let requiredDocIds = requiredDocObjs.map(d => typeof d === 'object' ? d.id : d);
  
  const renderGrid = () => {
    let docs = {};
    try {
        docs = getDocuments() || {};
        if (Array.isArray(docs)) {
             let docMap = {};
             docs.forEach(d => docMap[d.id] = d);
             docs = docMap;
        }
    } catch (e) {
        console.error(e);
    }
    let displayDocs = [];

    DOCUMENT_TYPES.forEach(docType => {
      let isRequired = requiredDocIds.includes(docType.id);
      let userDoc = docs[docType.id];
      
      let status = 'missing';
      let docData = userDoc || { ...docType, status: 'missing' };
      
      if (userDoc) {
        status = userDoc.status || 'uploaded';
        
        // Mock expiry logic
        if (userDoc.expiry) {
           let expiryDate = new Date(userDoc.expiry);
           let today = new Date();
           let diff = Math.floor((expiryDate - today) / (1000 * 60 * 60 * 24));
           if (diff < 0) {
              status = 'expired';
           } else if (diff < 30) {
              status = 'expiring'; // warning
           }
        }
      }

      let shouldDisplay = false;
      if (currentTab === 'all') shouldDisplay = true;
      if (currentTab === 'required' && isRequired) shouldDisplay = true;
      if (currentTab === 'missing' && status === 'missing') shouldDisplay = true;
      if (currentTab === 'expired' && (status === 'expired' || status === 'expiring')) shouldDisplay = true;

      if (shouldDisplay) {
        displayDocs.push({
          ...docType,
          ...docData,
          displayStatus: status,
          isRequired
        });
      }
    });

    let html = '';
    displayDocs.forEach(doc => {
      let badgeClass = 'badge-warning';
      let badgeText = 'Missing';
      if (doc.displayStatus === 'uploaded') {
        badgeClass = 'badge-success';
        badgeText = 'Uploaded';
      } else if (doc.displayStatus === 'expired') {
        badgeClass = 'badge-error';
        badgeText = 'Expired';
      } else if (doc.displayStatus === 'expiring') {
        badgeClass = 'badge-warning';
        badgeText = 'Expiring Soon';
      }

      html += `
        <div class="card card-flat" style="display: flex; flex-direction: column;">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <div style="background: var(--background-secondary); padding: 0.5rem; border-radius: 8px;">
                <i data-lucide="${doc.icon || 'file-text'}" width="24" height="24" style="color: var(--primary)"></i>
              </div>
              <div>
                <h3 style="margin: 0; font-size: 1rem; color: var(--text-primary);">${doc.label}</h3>
                ${doc.isRequired ? '<span style="font-size: 0.75rem; color: var(--error);">*Required</span>' : '<span style="font-size: 0.75rem; color: var(--text-tertiary);">Optional</span>'}
              </div>
            </div>
            <span class="badge ${badgeClass}">${badgeText}</span>
          </div>

          ${doc.displayStatus === 'missing' ? `
            <div style="margin-top: auto; padding-top: 1rem; border-top: 1px solid var(--border-color);">
              <label class="btn btn-primary" style="display: block; text-align: center; cursor: pointer;">
                <input type="file" style="display: none;" class="doc-upload" data-id="${doc.id}" data-label="${doc.label}" accept="image/*,.pdf">
                <i data-lucide="upload" width="16" height="16"></i> Upload Document
              </label>
            </div>
          ` : `
            <div style="margin-top: auto;">
              <div style="font-size: 0.875rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
                <div>${doc.fileName || 'document.pdf'}</div>
                <div style="font-size: 0.75rem; color: var(--text-tertiary);">${doc.fileSize || '2.4 MB'} • Uploaded: ${doc.uploadDate || 'N/A'}</div>
                ${doc.hasExpiry && doc.expiry ? `<div style="font-size: 0.75rem; color: ${doc.displayStatus === 'expired' ? 'var(--error)' : 'var(--text-tertiary)'};">Expires: ${doc.expiry}</div>` : ''}
              </div>
              <div style="display: flex; gap: 0.5rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">
                <button class="btn btn-outline btn-sm doc-preview" data-id="${doc.id}" style="flex: 1;"><i data-lucide="eye" width="14" height="14"></i> Preview</button>
                <button class="btn btn-outline btn-sm doc-delete" data-id="${doc.id}" style="color: var(--error); border-color: var(--error);"><i data-lucide="trash-2" width="14" height="14"></i> Delete</button>
              </div>
            </div>
          `}
        </div>
      `;
    });

    if (displayDocs.length === 0) {
      html = `<div style="grid-column: 1 / -1;">${showEmptyState('No Documents', 'No documents found in this category.')}</div>`;
    }

    grid.innerHTML = html;
    
    refreshIcons();

    // Bind upload
    document.querySelectorAll('.doc-upload').forEach(input => {
      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const docId = e.target.dataset.id;
          const label = e.target.dataset.label;
          let docs = getDocuments();
          
          docs = docs.filter(d => d.id !== docId);
          docs.push({
            id: docId,
            label: label,
            fileName: file.name,
            fileSize: (file.size / 1024 / 1024).toFixed(2) + ' MB',
            fileType: file.type,
            uploadDate: new Date().toLocaleDateString(),
            status: 'uploaded',
            expiry: null
          });
          
          try {
             saveDocuments(docs);
          } catch(e) { console.error(e); }
          renderGrid(); // re-render
        }
      });
    });

    // Bind delete
    document.querySelectorAll('.doc-delete').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if(confirm('Are you sure you want to delete this document?')) {
          const docId = e.currentTarget.dataset.id;
          try {
            let docs = getDocuments();
            if(!Array.isArray(docs)) docs = Object.values(docs);
            docs = docs.filter(d => d.id !== docId);
            saveDocuments(docs);
          } catch(err) { console.error(err); }
          renderGrid();
        }
      });
    });
    
    // Bind preview
    document.querySelectorAll('.doc-preview').forEach(btn => {
      btn.addEventListener('click', (e) => {
        alert('Previewing document: ' + e.currentTarget.dataset.id);
      });
    });
  };

  renderGrid();

  document.getElementById('print-checklist-btn')?.addEventListener('click', () => {
    window.print();
  });

  document.getElementById('download-all-btn')?.addEventListener('click', () => {
    alert('Downloading all documents as a ZIP archive...');
  });

  refreshIcons();
}
