import { COLLEGES, CUTOFFS, getBookmarkedColleges, saveBookmarkedColleges } from '../data/admission-data.js';
import { refreshIcons, safeGet, safeSet, showEmptyState, showErrorState, makeClickable } from '../services/ui-utils.js';
import CONFIG from '../config.js';

let selectedCollegeIds = [];

function getCollegeById(id) {
    return COLLEGES.find(c => c.id === id);
}

function getCutoff(collegeId, branch, year) {
    if (!CUTOFFS || !CUTOFFS[collegeId] || !CUTOFFS[collegeId][branch]) return 'N/A';
    const yr = year || 2026;
    const rank = CUTOFFS[collegeId][branch][yr];
    return rank ? rank.toLocaleString() : 'N/A';
}

function renderSelectors() {
    let html = '<div class="grid grid-4" id="college-selectors" style="margin-bottom: 2rem;">';
    
    for (let i = 0; i < selectedCollegeIds.length; i++) {
        html += `<div class="cw-form-row">
            <label for="college-select-${i}" class="sr-only">Select College ${i + 1}</label>
            <select id="college-select-${i}" class="select college-select" data-index="${i}" aria-label="Select College ${i + 1}">
                <option value="">Select College</option>`;
        COLLEGES.forEach(c => {
            const selected = c.id === selectedCollegeIds[i] ? 'selected' : '';
            html += `<option value="${c.id}" ${selected}>${c.name}</option>`;
        });
        html += `</select>
        ${i > 1 ? `<button class="btn btn-sm btn-outline remove-college mt-2" data-index="${i}"><i data-lucide="trash-2" width="16" height="16"></i> Remove</button>` : ''}
        </div>`;
    }
    
    if (selectedCollegeIds.length < 4) {
        html += `<div class="cw-form-row flex items-center">
            <button class="btn btn-outline" id="add-college-btn" aria-label="Add College"><i data-lucide="plus" width="16" height="16"></i> Add College</button>
        </div>`;
    }
    
    html += '</div>';
    return html;
}

function renderTable() {
    if (selectedCollegeIds.length === 0 || !selectedCollegeIds[0]) return showEmptyState('No Colleges Selected', 'Please select colleges to compare.');

    const collegesToCompare = selectedCollegeIds.map(id => getCollegeById(id)).filter(c => c);
    
    if (collegesToCompare.length === 0) return showEmptyState('No Valid Colleges', 'No valid colleges selected.');

    const dimensions = [
        { label: 'NIRF Ranking', key: 'nirf', isBest: 'min' },
        { label: 'Type', key: 'type', isBest: null },
        { label: 'Founded Year', key: 'founded', isBest: null },
        { label: 'Campus Area', key: 'campusArea', isBest: null },
        { label: 'Location', key: 'location', isBest: null },
        { label: 'DASA Fees (USD/yr)', key: 'dasaFees', isBest: 'min' },
        { label: 'CIWG Fees (INR/yr)', key: 'ciwgFees', isBest: 'min' },
        { label: 'General Fees (INR/yr)', key: 'generalFees', isBest: 'min' },
        { label: 'Average Package (LPA)', key: 'avgPackage', isBest: 'max' },
        { label: 'Highest Package (LPA)', key: 'highestPackage', isBest: 'max' },
        { label: 'Median Package (LPA)', key: 'medianPackage', isBest: 'max' },
        { label: 'Placement Rate (%)', key: 'placementRate', isBest: 'max' },
        { label: 'Available Branches', key: 'branches', isBest: null },
        { label: 'Hostel Facilities', key: 'hostel', isBest: null },
        { label: 'Top Recruiters', key: 'recruiters', isBest: null },
        { label: 'Scholarships', key: 'scholarships', isBest: null },
        { label: 'DASA CSE Cutoff 2026', key: 'cseCutoff', isBest: 'min' }, 
        { label: 'DASA ECE Cutoff 2026', key: 'eceCutoff', isBest: 'min' }
    ];

    const collegeData = collegesToCompare.map(c => {
        return {
            id: c.id,
            name: c.name || c.shortName,
            nirf: c.nirfRank || 'N/A',
            type: c.type || 'N/A',
            founded: c.founded || 'N/A',
            campusArea: c.campus || 'N/A',
            location: `${c.city || ''}, ${c.state || ''}`,
            dasaFees: c.feeDasa ? `$${c.feeDasa.total.toLocaleString()}` : 'N/A',
            ciwgFees: c.feeCiwg ? `₹${c.feeCiwg.total.toLocaleString()}` : 'N/A',
            generalFees: c.feeGeneral ? `₹${c.feeGeneral.total.toLocaleString()}` : 'N/A',
            avgPackage: c.placement?.avg ? `₹${c.placement.avg} LPA` : 'N/A',
            highestPackage: c.placement?.highest ? `₹${c.placement.highest} LPA` : 'N/A',
            medianPackage: c.placement?.median ? `₹${c.placement.median} LPA` : 'N/A',
            placementRate: c.placement?.placed ? `${c.placement.placed}%` : 'N/A',
            branches: c.branches ? c.branches.join(', ') : 'N/A',
            hostel: c.hostels ? `Boys: ${c.hostels.boys}, Girls: ${c.hostels.girls}, Mess: ${c.hostels.mess}` : 'N/A',
            recruiters: c.recruiters ? c.recruiters.join(', ') : 'N/A',
            scholarships: c.scholarships ? c.scholarships.join('; ') : 'N/A',
            cseCutoff: getCutoff(c.id, 'CSE', 2026),
            eceCutoff: getCutoff(c.id, 'ECE', 2026)
        };
    });

    let html = `<div style="overflow-x: auto;">
        <table class="data-table cw-table" id="compare-table">
            <thead>
                <tr>
                    <th style="position: sticky; left: 0; background: var(--card-bg); z-index: 2; width: 250px;">Dimension</th>`;
                    
    collegesToCompare.forEach(c => {
        html += `<th>
            <div class="font-bold text-lg mb-2">${c.name}</div>
            <div class="flex gap-2">
                <button class="btn btn-sm btn-outline bookmark-btn" data-id="${c.id}">
                    <i data-lucide="bookmark" width="14" height="14"></i> Bookmark
                </button>
                <a href="#/colleges/${c.id}" class="btn btn-sm btn-primary">Details</a>
            </div>
        </th>`;
    });
    
    html += `</tr></thead><tbody>`;

    dimensions.forEach(dim => {
        html += `<tr>
            <td style="position: sticky; left: 0; background: var(--card-bg); z-index: 1; font-weight: 500;">${dim.label}</td>`;
            
        let bestVal = null;
        if (dim.isBest) {
            const vals = collegeData.map(d => parseFloat(d[dim.key])).filter(v => !isNaN(v));
            if (vals.length > 0) {
                bestVal = dim.isBest === 'max' ? Math.max(...vals) : Math.min(...vals);
            }
        }

        collegeData.forEach(d => {
            const rawVal = d[dim.key];
            const numVal = parseFloat(rawVal);
            let displayVal = rawVal;
            
            if (dim.isBest && !isNaN(numVal) && numVal === bestVal) {
                displayVal = `<span class="badge badge-success">${rawVal}</span>`;
            }
            
            html += `<td>${displayVal}</td>`;
        });
        
        html += `</tr>`;
    });

    html += `</tbody></table></div>`;
    return html;
}

export function renderCollegeCompare(id, sub) {
    if (selectedCollegeIds.length === 0 && COLLEGES.length >= 2) {
        selectedCollegeIds = [COLLEGES[0].id, COLLEGES[1].id];
    } else if (selectedCollegeIds.length === 0 && COLLEGES.length === 1) {
        selectedCollegeIds = [COLLEGES[0].id];
    }

    return `
        <div class="ciwg-page">
            <div class="cw-breadcrumb mb-4">
                <a href="#/">Home</a> &gt; <a href="#/colleges">Colleges</a> &gt; <span>Compare</span>
            </div>
            
            <div class="page-header mb-6">
                <h1 class="page-title">College Comparison</h1>
                <p class="page-description">Compare up to 4 colleges side-by-side to find the best fit for you.</p>
            </div>
            
            <div class="card card-flat mb-6">
                <div id="selector-container">
                    ${renderSelectors()}
                </div>
            </div>
            
            <div class="card card-flat mb-6">
                <div id="table-container">
                    ${renderTable()}
                </div>
            </div>
            
            <div class="mt-4 flex justify-end" style="margin-bottom: 2rem;">
                <button id="export-csv" class="btn btn-outline" aria-label="Export as CSV">
                    <i data-lucide="download" width="16" height="16"></i> Export as CSV
                </button>
            </div>
        </div>
    `;
}

export function initCollegeCompare(id, sub) {
    refreshIcons();
    
    const selectorContainer = document.getElementById('selector-container');
    const tableContainer = document.getElementById('table-container');
    
    function bindEvents() {
        document.querySelectorAll('.college-select').forEach(select => {
            select.addEventListener('change', (e) => {
                const index = parseInt(e.target.dataset.index);
                selectedCollegeIds[index] = e.target.value;
                reRender();
            });
        });
        
        document.querySelectorAll('.remove-college').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const btnEl = e.target.closest('.remove-college');
                const index = parseInt(btnEl.dataset.index);
                selectedCollegeIds.splice(index, 1);
                reRender();
            });
        });
        
        const addBtn = document.getElementById('add-college-btn');
        if (addBtn) {
            addBtn.addEventListener('click', () => {
                if (selectedCollegeIds.length < 4) {
                    const available = COLLEGES.find(c => !selectedCollegeIds.includes(c.id));
                    selectedCollegeIds.push(available ? available.id : '');
                    reRender();
                }
            });
        }
        
        document.querySelectorAll('.bookmark-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const collegeId = e.target.closest('.bookmark-btn').dataset.id;
                let bookmarks = [];
                try {
                    bookmarks = getBookmarkedColleges() || [];
                } catch(err) {
                    console.error("Error fetching bookmarks", err);
                    bookmarks = [];
                }
                
                if (!bookmarks.includes(collegeId)) {
                    bookmarks.push(collegeId);
                    if(typeof saveBookmarkedColleges === 'function') {
                        try {
                            saveBookmarkedColleges(bookmarks);
                        } catch (err) {
                            console.error("Error saving bookmarks", err);
                        }
                    }
                    alert('College bookmarked!');
                } else {
                    alert('College already bookmarked.');
                }
            });
        });
    }
    
    function reRender() {
        if (selectorContainer) selectorContainer.innerHTML = renderSelectors();
        if (tableContainer) tableContainer.innerHTML = renderTable();
        bindEvents();
        refreshIcons();
    }
    
    bindEvents();
    
    const exportBtn = document.getElementById('export-csv');
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            const table = document.getElementById('compare-table');
            if (!table) return;
            
            let csv = [];
            const rows = table.querySelectorAll('tr');
            
            for (let i = 0; i < rows.length; i++) {
                let row = [], cols = rows[i].querySelectorAll('td, th');
                
                for (let j = 0; j < cols.length; j++) {
                    let text = cols[j].innerText.replace(/Bookmark|Details/g, '').trim();
                    text = text.replace(/(\r\n|\n|\r)/gm, " ");
                    row.push('"' + text + '"');
                }
                
                csv.push(row.join(','));
            }
            
            const csvFile = new Blob([csv.join('\n')], { type: 'text/csv' });
            const downloadLink = document.createElement('a');
            downloadLink.download = 'college_comparison.csv';
            downloadLink.href = window.URL.createObjectURL(csvFile);
            downloadLink.style.display = 'none';
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
        });
    }
    
    refreshIcons();
}
