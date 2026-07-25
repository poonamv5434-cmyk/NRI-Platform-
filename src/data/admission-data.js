// ============================================
// LMSDoors — Centralized Admission Data Layer
// ============================================

// === COUNTRY REGISTRY ===
export const COUNTRIES = [
  { id: 'usa', name: 'United States', flag: '🇺🇸', code: 'US', embassy: 'Apostille required via US State Department', legalization: 'Apostille Convention member — no consular legalization needed', timezone: 'UTC-5 to UTC-10' },
  { id: 'canada', name: 'Canada', flag: '🇨🇦', code: 'CA', embassy: 'Documents authenticated via Global Affairs Canada', legalization: 'Apostille Convention member since 2024', timezone: 'UTC-4 to UTC-8' },
  { id: 'uk', name: 'United Kingdom', flag: '🇬🇧', code: 'GB', embassy: 'Legalisation Office, FCDO London', legalization: 'Apostille via UK FCDO — accepted directly', timezone: 'UTC+0' },
  { id: 'uae', name: 'United Arab Emirates', flag: '🇦🇪', code: 'AE', embassy: 'MOFA UAE attestation required', legalization: 'Requires MOFA attestation + Indian Embassy attestation', timezone: 'UTC+4' },
  { id: 'saudi', name: 'Saudi Arabia', flag: '🇸🇦', code: 'SA', embassy: 'Saudi MOFA attestation + Chamber of Commerce', legalization: 'Requires Saudi MOFA + Indian Embassy attestation chain', timezone: 'UTC+3' },
  { id: 'qatar', name: 'Qatar', flag: '🇶🇦', code: 'QA', embassy: 'Qatar MOFA attestation required', legalization: 'MOFA Qatar + Indian Embassy chain attestation', timezone: 'UTC+3' },
  { id: 'oman', name: 'Oman', flag: '🇴🇲', code: 'OM', embassy: 'Oman MOFA attestation required', legalization: 'MOFA Oman + Indian Embassy attestation', timezone: 'UTC+4' },
  { id: 'kuwait', name: 'Kuwait', flag: '🇰🇼', code: 'KW', embassy: 'Kuwait MOFA attestation', legalization: 'MOFA Kuwait + Indian Embassy attestation chain', timezone: 'UTC+3' },
  { id: 'bahrain', name: 'Bahrain', flag: '🇧🇭', code: 'BH', embassy: 'Bahrain MOFA attestation required', legalization: 'MOFA Bahrain + Indian Embassy chain', timezone: 'UTC+3' },
  { id: 'singapore', name: 'Singapore', flag: '🇸🇬', code: 'SG', embassy: 'Singapore Academy of Law handles apostille', legalization: 'Apostille Convention member — direct acceptance', timezone: 'UTC+8' },
  { id: 'australia', name: 'Australia', flag: '🇦🇺', code: 'AU', embassy: 'DFAT Apostille/Authentication', legalization: 'Apostille Convention member — direct acceptance', timezone: 'UTC+8 to UTC+11' },
  { id: 'new-zealand', name: 'New Zealand', flag: '🇳🇿', code: 'NZ', embassy: 'NZ MFAT Authentication', legalization: 'Apostille Convention member — direct acceptance', timezone: 'UTC+12' },
  { id: 'malaysia', name: 'Malaysia', flag: '🇲🇾', code: 'MY', embassy: 'Malaysian Bar Council / Wisma Putra', legalization: 'Not Apostille member — full consular legalization needed', timezone: 'UTC+8' },
  { id: 'other', name: 'Other Country', flag: '🌍', code: 'XX', embassy: 'Contact nearest Indian Embassy/Consulate', legalization: 'Check Hague Convention membership for your country', timezone: 'Varies' },
];

export const GULF_COUNTRIES = ['uae', 'saudi', 'qatar', 'oman', 'kuwait', 'bahrain', 'singapore'];

// === CITIZENSHIP TYPES ===
export const CITIZENSHIP_TYPES = [
  { id: 'nri', label: 'NRI (Non-Resident Indian)', desc: 'Indian passport holder residing abroad' },
  { id: 'oci', label: 'OCI (Overseas Citizen of India)', desc: 'OCI card holder with foreign passport' },
  { id: 'pio', label: 'PIO (Person of Indian Origin)', desc: 'Foreign national of Indian origin' },
  { id: 'ciwg', label: 'CIWG (Children of Indian Workers in Gulf)', desc: 'Child of Indian workers in Gulf countries' },
  { id: 'foreign', label: 'Foreign National', desc: 'No Indian connection — foreign passport only' },
];

// === ADMISSION TYPES ===
export const ADMISSION_TYPES = [
  { id: 'dasa', label: 'DASA', desc: 'Direct Admission of Students Abroad', eligibleCitizenship: ['nri', 'oci', 'pio', 'foreign'] },
  { id: 'ciwg', label: 'CIWG', desc: 'Children of Indian Workers in Gulf', eligibleCitizenship: ['ciwg'] },
  { id: 'jee', label: 'JEE Main / Advanced', desc: 'Joint Entrance Examination', eligibleCitizenship: ['nri', 'oci', 'pio', 'ciwg', 'foreign'] },
  { id: 'josaa', label: 'JoSAA Counselling', desc: 'Joint Seat Allocation Authority', eligibleCitizenship: ['nri', 'oci', 'pio', 'ciwg'] },
];

// === DOCUMENT TEMPLATES ===
export const DOCUMENT_TYPES = [
  { id: 'passport', label: 'Passport', icon: 'book-open', category: 'identity', hasExpiry: true, desc: 'Valid passport with minimum 6 months validity' },
  { id: 'oci-card', label: 'OCI Card', icon: 'credit-card', category: 'identity', hasExpiry: true, desc: 'Overseas Citizen of India card (if applicable)' },
  { id: 'visa', label: 'Visa / Residence Permit', icon: 'stamp', category: 'residency', hasExpiry: true, desc: 'Valid visa or residence permit of current country' },
  { id: 'residence-proof', label: 'Residence Proof', icon: 'home', category: 'residency', hasExpiry: false, desc: 'Utility bill, lease agreement, or government ID showing address' },
  { id: 'class-10', label: 'Class 10 Marksheet', icon: 'file-text', category: 'academic', hasExpiry: false, desc: 'Original or attested copy of Class 10 marksheet' },
  { id: 'class-12', label: 'Class 12 Marksheet', icon: 'file-text', category: 'academic', hasExpiry: false, desc: 'Original or attested copy of Class 12 marksheet' },
  { id: 'jee-scorecard', label: 'JEE Scorecard', icon: 'award', category: 'exam', hasExpiry: false, desc: 'JEE Main scorecard with AIR rank' },
  { id: 'photo', label: 'Passport Size Photo', icon: 'camera', category: 'personal', hasExpiry: false, desc: 'Recent passport-size photograph (white background)' },
  { id: 'signature', label: 'Signature Scan', icon: 'pen-tool', category: 'personal', hasExpiry: false, desc: 'Scanned signature on white paper' },
  { id: 'identity-proof', label: 'Identity Proof', icon: 'shield', category: 'identity', hasExpiry: true, desc: 'Government-issued photo ID (Aadhaar/National ID)' },
];

// === COUNTRY-SPECIFIC DOCUMENT REQUIREMENTS ===
export const COUNTRY_DOCUMENTS = {
  usa: {
    required: ['passport', 'visa', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof'],
    notes: ['Apostille from US State Department accepted', 'SAT scores also accepted for DASA', 'F1 student visa holders need NOC from university'],
    parentEmployment: false,
  },
  canada: {
    required: ['passport', 'visa', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof'],
    notes: ['Provincial education certificates accepted', 'IELTS/TOEFL not required for DASA'],
    parentEmployment: false,
  },
  uk: {
    required: ['passport', 'visa', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof', 'residence-proof'],
    notes: ['A-Levels/GCSE equivalent mapping available', 'BRP card copy recommended'],
    parentEmployment: false,
  },
  uae: {
    required: ['passport', 'visa', 'residence-proof', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof'],
    notes: ['Emirates ID copy required', 'MOFA attestation mandatory for academic documents', 'KHDA equivalency certificate for Dubai schools'],
    parentEmployment: true,
    parentDocs: ['Parent passport copy', 'Parent visa/residence permit', 'Employment letter from company', 'Salary certificate (last 3 months)'],
  },
  saudi: {
    required: ['passport', 'visa', 'residence-proof', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof'],
    notes: ['Iqama (residence permit) copy mandatory', 'Saudi MOFA attestation required', 'Chamber of Commerce attestation for employment docs'],
    parentEmployment: true,
    parentDocs: ['Parent passport copy', 'Parent Iqama copy', 'Employment contract (Arabic + English)', 'Salary certificate from employer'],
  },
  qatar: {
    required: ['passport', 'visa', 'residence-proof', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof'],
    notes: ['Qatar ID card copy required', 'MOFA Qatar attestation needed', 'NOC from sponsor if applicable'],
    parentEmployment: true,
    parentDocs: ['Parent passport copy', 'Parent Qatar ID', 'Employment letter', 'QNB/bank salary statement'],
  },
  oman: {
    required: ['passport', 'visa', 'residence-proof', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof'],
    notes: ['Oman resident card copy required', 'MOFA Oman attestation mandatory'],
    parentEmployment: true,
    parentDocs: ['Parent passport copy', 'Parent resident card', 'Employment letter', 'Salary certificate'],
  },
  kuwait: {
    required: ['passport', 'visa', 'residence-proof', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof'],
    notes: ['Civil ID copy required', 'Kuwait MOFA attestation mandatory', 'Article 18 visa holders: additional NOC needed'],
    parentEmployment: true,
    parentDocs: ['Parent passport copy', 'Parent Civil ID', 'Employment contract', 'Salary certificate'],
  },
  bahrain: {
    required: ['passport', 'visa', 'residence-proof', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof'],
    notes: ['CPR (Central Population Registry) card copy required', 'MOFA Bahrain attestation needed'],
    parentEmployment: true,
    parentDocs: ['Parent passport copy', 'Parent CPR card', 'Employment letter', 'Salary slip (3 months)'],
  },
  singapore: {
    required: ['passport', 'visa', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof', 'residence-proof'],
    notes: ['Singapore PR/EP/DP pass copy required', 'MOE equivalency for Singapore curriculum', 'Apostille accepted directly'],
    parentEmployment: true,
    parentDocs: ['Parent passport copy', 'Parent Employment Pass/S Pass', 'Employment verification letter'],
  },
  australia: {
    required: ['passport', 'visa', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof'],
    notes: ['ATAR scores mapping available', 'Apostille via DFAT accepted directly'],
    parentEmployment: false,
  },
  'new-zealand': {
    required: ['passport', 'visa', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof'],
    notes: ['NCEA credits mapping available', 'Apostille via MFAT accepted'],
    parentEmployment: false,
  },
  malaysia: {
    required: ['passport', 'visa', 'residence-proof', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof'],
    notes: ['MyKad/MyPR copy if applicable', 'Full consular legalization required (not Apostille member)'],
    parentEmployment: false,
  },
  other: {
    required: ['passport', 'visa', 'residence-proof', 'class-10', 'class-12', 'jee-scorecard', 'photo', 'signature'],
    optional: ['oci-card', 'identity-proof'],
    notes: ['Contact nearest Indian Embassy for attestation procedure', 'Check if your country is a Hague Convention member for Apostille'],
    parentEmployment: false,
  },
};

// === ELIGIBILITY MATRIX ===
export const ELIGIBILITY = {
  dasa: {
    nri: { eligible: true, conditions: ['Indian passport with valid visa abroad', 'Studied Class 11 & 12 outside India (min 2 years)', 'JEE Main rank mandatory', 'Math & Physics in Class 12'] },
    oci: { eligible: true, conditions: ['Valid OCI card', 'Studied Class 11 & 12 outside India', 'JEE Main rank mandatory', 'Math & Physics in Class 12'] },
    pio: { eligible: true, conditions: ['Proof of Indian origin', 'Studied Class 11 & 12 outside India', 'JEE Main rank mandatory'] },
    ciwg: { eligible: false, conditions: ['CIWG candidates should apply via CIWG scheme, not DASA'] },
    foreign: { eligible: true, conditions: ['Foreign passport', 'Studied Class 11 & 12 outside India', 'JEE Main rank or SAT score', 'Math & Physics in Class 12'] },
  },
  ciwg: {
    nri: { eligible: false, conditions: ['NRI candidates should apply via DASA scheme'] },
    oci: { eligible: false, conditions: ['OCI candidates should apply via DASA scheme'] },
    pio: { eligible: false, conditions: ['PIO candidates should apply via DASA scheme'] },
    ciwg: { eligible: true, conditions: ['Parent employed in Gulf country (UAE/KSA/Qatar/Oman/Kuwait/Bahrain/Singapore)', 'Parent employment: minimum 2 years', 'Child studied Class 12 in Gulf country', 'JEE Main rank mandatory'] },
    foreign: { eligible: false, conditions: ['Foreign nationals should apply via DASA scheme'] },
  },
  jee: {
    nri: { eligible: true, conditions: ['Valid Indian passport', 'JEE registration as NRI candidate', 'Exam center in India or select international centers'] },
    oci: { eligible: true, conditions: ['OCI card holders can appear for JEE', 'Select exam centers available'] },
    pio: { eligible: true, conditions: ['PIO status proof required', 'JEE exam registration needed'] },
    ciwg: { eligible: true, conditions: ['Can appear for JEE from Gulf exam centers', 'Parent employment proof needed'] },
    foreign: { eligible: true, conditions: ['Foreign nationals can appear at select international centers', 'SAT scores may also be accepted by some institutions'] },
  },
  josaa: {
    nri: { eligible: true, conditions: ['Valid JEE Main/Advanced rank', 'Counselling via JoSAA portal'] },
    oci: { eligible: true, conditions: ['Valid JEE rank', 'OCI supernumerary seats available in IITs'] },
    pio: { eligible: true, conditions: ['Valid JEE rank', 'Apply under PIO/Foreign category'] },
    ciwg: { eligible: true, conditions: ['Valid JEE rank', 'CIWG seats allocated separately'] },
    foreign: { eligible: false, conditions: ['Foreign nationals without JEE rank cannot use JoSAA', 'Apply via DASA instead'] },
  },
};

// === ADMISSION TIMELINE 2027 ===
export const TIMELINE_2027 = [
  { id: 'jee-reg', stage: 'JEE Main Registration', dateStart: '2026-11-15', dateEnd: '2026-12-15', status: 'completed', icon: 'edit', desc: 'Register for JEE Main 2027 on NTA portal', actions: ['Create NTA account', 'Fill application form', 'Upload photo & signature', 'Pay examination fee'] },
  { id: 'jee-admit', stage: 'JEE Admit Card', dateStart: '2027-01-10', dateEnd: '2027-01-20', status: 'completed', icon: 'ticket', desc: 'Download admit card from NTA portal', actions: ['Download admit card', 'Verify exam center details', 'Check photo & signature'] },
  { id: 'jee-exam', stage: 'JEE Main Examination', dateStart: '2027-01-25', dateEnd: '2027-02-01', status: 'completed', icon: 'file-check', desc: 'Appear for JEE Main 2027 (Session 1)', actions: ['Carry admit card & photo ID', 'Reach center 1 hour early', 'No electronic devices'] },
  { id: 'jee-result', stage: 'JEE Main Result', dateStart: '2027-02-15', dateEnd: '2027-02-15', status: 'completed', icon: 'award', desc: 'JEE Main 2027 results declared', actions: ['Check result on NTA portal', 'Download scorecard', 'Note All India Rank (AIR)'] },
  { id: 'dasa-reg', stage: 'DASA/CIWG Registration', dateStart: '2027-03-01', dateEnd: '2027-04-15', status: 'current', icon: 'globe', desc: 'Register on DASA/CIWG portal with JEE rank', actions: ['Register on dasanit.org', 'Upload all required documents', 'Pay registration fee ($200 DASA / ₹5000 CIWG)', 'Verify document status'] },
  { id: 'doc-verify', stage: 'Document Verification', dateStart: '2027-04-16', dateEnd: '2027-05-10', status: 'upcoming', icon: 'shield-check', desc: 'Online document verification by DASA authorities', actions: ['Check document status regularly', 'Re-upload if documents rejected', 'Contact helpdesk for queries'] },
  { id: 'choice-fill', stage: 'Choice Filling', dateStart: '2027-05-15', dateEnd: '2027-06-05', status: 'upcoming', icon: 'list-ordered', desc: 'Fill college + branch preferences in order', actions: ['Research colleges & branches', 'Use choice filling simulator', 'Lock choices before deadline', 'Can modify until deadline'] },
  { id: 'allotment-1', stage: 'Seat Allotment Round 1', dateStart: '2027-06-15', dateEnd: '2027-06-15', status: 'upcoming', icon: 'check-circle', desc: 'First round seat allotment results', actions: ['Check allotment result', 'Accept / Reject / Upgrade / Freeze', 'Pay seat acceptance fee within 5 days'] },
  { id: 'allotment-2', stage: 'Seat Allotment Round 2', dateStart: '2027-06-28', dateEnd: '2027-06-28', status: 'upcoming', icon: 'refresh-cw', desc: 'Second round for upgrades and vacant seats', actions: ['Check upgraded allotment', 'Accept if satisfied', 'Pay differential fee if upgraded'] },
  { id: 'fee-payment', stage: 'Fee Payment', dateStart: '2027-07-01', dateEnd: '2027-07-10', status: 'upcoming', icon: 'credit-card', desc: 'Pay first semester fees to allotted institution', actions: ['Pay via online banking/wire transfer', 'Keep payment receipt', 'Contact institute for fee queries'] },
  { id: 'reporting', stage: 'Physical Reporting', dateStart: '2027-07-20', dateEnd: '2027-07-25', status: 'upcoming', icon: 'map-pin', desc: 'Report to allotted institution with original documents', actions: ['Carry all original documents', 'Carry fee payment receipts', 'Medical fitness certificate', 'Passport-size photos (10 copies)'] },
  { id: 'verification', stage: 'Final Verification', dateStart: '2027-07-25', dateEnd: '2027-08-01', status: 'upcoming', icon: 'badge-check', desc: 'Physical verification of documents at institute', actions: ['Original document verification', 'Biometric registration', 'Hostel allotment', 'Orientation program'] },
];

// === COLLEGE DATABASE (Extended) ===
export const COLLEGES = [
  { id: 'nit-trichy', name: 'NIT Tiruchirappalli', shortName: 'NIT Trichy', state: 'Tamil Nadu', city: 'Tiruchirappalli', type: 'NIT', nirfRank: 9, naac: 'A++', founded: 1964, emoji: '🏛️', campus: '800 acres', website: 'nitt.edu', feeDasa: { tuition: 5500, hostel: 600, mess: 800, total: 6900, currency: 'USD' }, feeCiwg: { tuition: 125000, hostel: 15000, mess: 30000, total: 170000, currency: 'INR' }, feeGeneral: { tuition: 125000, hostel: 15000, mess: 30000, total: 170000, currency: 'INR' }, placement: { avg: 12, highest: 45, median: 10, placed: 95 }, branches: ['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Chemical', 'Metallurgical', 'Production', 'ICE'], hostels: { boys: 14, girls: 4, wifi: true, ac: false, mess: 'Veg & Non-Veg' }, recruiters: ['Google', 'Microsoft', 'Amazon', 'Goldman Sachs', 'Qualcomm', 'Samsung', 'TCS', 'Infosys'], scholarships: ['Merit-based tuition waiver', 'SC/ST fee exemption', 'MCM scholarship'] },
  { id: 'nit-surathkal', name: 'NIT Karnataka', shortName: 'NIT Surathkal', state: 'Karnataka', city: 'Surathkal', type: 'NIT', nirfRank: 12, naac: 'A+', founded: 1960, emoji: '🏫', campus: '295 acres', website: 'nitk.ac.in', feeDasa: { tuition: 5500, hostel: 500, mess: 700, total: 6700, currency: 'USD' }, feeCiwg: { tuition: 120000, hostel: 12000, mess: 28000, total: 160000, currency: 'INR' }, feeGeneral: { tuition: 120000, hostel: 12000, mess: 28000, total: 160000, currency: 'INR' }, placement: { avg: 11, highest: 42, median: 9.5, placed: 93 }, branches: ['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Chemical', 'IT', 'Mining'], hostels: { boys: 12, girls: 3, wifi: true, ac: false, mess: 'Veg & Non-Veg' }, recruiters: ['Google', 'Oracle', 'Cisco', 'Intel', 'Wipro', 'TCS'], scholarships: ['Merit scholarship', 'Need-based aid'] },
  { id: 'nit-warangal', name: 'NIT Warangal', shortName: 'NIT Warangal', state: 'Telangana', city: 'Warangal', type: 'NIT', nirfRank: 15, naac: 'A+', founded: 1959, emoji: '🎓', campus: '248 acres', website: 'nitw.ac.in', feeDasa: { tuition: 5000, hostel: 500, mess: 700, total: 6200, currency: 'USD' }, feeCiwg: { tuition: 115000, hostel: 12000, mess: 25000, total: 152000, currency: 'INR' }, feeGeneral: { tuition: 115000, hostel: 12000, mess: 25000, total: 152000, currency: 'INR' }, placement: { avg: 10.5, highest: 40, median: 9, placed: 92 }, branches: ['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Chemical', 'Biotechnology', 'MME'], hostels: { boys: 10, girls: 3, wifi: true, ac: false, mess: 'Veg & Non-Veg' }, recruiters: ['Microsoft', 'Amazon', 'Adobe', 'Deloitte', 'Infosys'], scholarships: ['Merit-cum-means', 'SC/ST waiver'] },
  { id: 'iiit-hyd', name: 'IIIT Hyderabad', shortName: 'IIIT Hyderabad', state: 'Telangana', city: 'Hyderabad', type: 'IIIT', nirfRank: 20, naac: 'A++', founded: 1998, emoji: '💻', campus: '66 acres', website: 'iiit.ac.in', feeDasa: { tuition: 7000, hostel: 800, mess: 900, total: 8700, currency: 'USD' }, feeCiwg: { tuition: 250000, hostel: 25000, mess: 35000, total: 310000, currency: 'INR' }, feeGeneral: { tuition: 250000, hostel: 25000, mess: 35000, total: 310000, currency: 'INR' }, placement: { avg: 16, highest: 60, median: 14, placed: 97 }, branches: ['CSE', 'ECE', 'CND', 'CLD', 'EHSS'], hostels: { boys: 6, girls: 3, wifi: true, ac: true, mess: 'Veg & Non-Veg' }, recruiters: ['Google', 'Microsoft', 'Meta', 'Apple', 'Uber', 'Flipkart'], scholarships: ['Need-based financial aid', 'Research assistantships'] },
  { id: 'bits-pilani', name: 'BITS Pilani', shortName: 'BITS Pilani', state: 'Rajasthan', city: 'Pilani', type: 'Private', nirfRank: 25, naac: 'A', founded: 1964, emoji: '⭐', campus: '328 acres', website: 'bits-pilani.ac.in', feeDasa: { tuition: 8000, hostel: 1000, mess: 1000, total: 10000, currency: 'USD' }, feeCiwg: { tuition: 450000, hostel: 40000, mess: 45000, total: 535000, currency: 'INR' }, feeGeneral: { tuition: 450000, hostel: 40000, mess: 45000, total: 535000, currency: 'INR' }, placement: { avg: 14, highest: 55, median: 12, placed: 96 }, branches: ['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Chemical', 'Pharmacy', 'Mathematics'], hostels: { boys: 8, girls: 4, wifi: true, ac: true, mess: 'Veg & Non-Veg' }, recruiters: ['Google', 'Goldman Sachs', 'JP Morgan', 'McKinsey', 'BCG'], scholarships: ['Merit-cum-need scholarship up to 80%'] },
  { id: 'iiit-delhi', name: 'IIIT Delhi', shortName: 'IIIT Delhi', state: 'Delhi', city: 'New Delhi', type: 'IIIT', nirfRank: 28, naac: 'A+', founded: 2008, emoji: '🏙️', campus: '25 acres', website: 'iiitd.ac.in', feeDasa: { tuition: 7500, hostel: 900, mess: 800, total: 9200, currency: 'USD' }, feeCiwg: { tuition: 320000, hostel: 30000, mess: 32000, total: 382000, currency: 'INR' }, feeGeneral: { tuition: 320000, hostel: 30000, mess: 32000, total: 382000, currency: 'INR' }, placement: { avg: 15.5, highest: 58, median: 13, placed: 95 }, branches: ['CSE', 'CSAM', 'CSSS', 'ECE', 'CSD'], hostels: { boys: 4, girls: 2, wifi: true, ac: true, mess: 'Veg & Non-Veg' }, recruiters: ['Google', 'Amazon', 'Microsoft', 'Uber', 'Adobe'], scholarships: ['Merit scholarship', 'SC/ST fee waiver'] },
  { id: 'nit-rourkela', name: 'NIT Rourkela', shortName: 'NIT Rourkela', state: 'Odisha', city: 'Rourkela', type: 'NIT', nirfRank: 18, naac: 'A+', founded: 1961, emoji: '🔬', campus: '640 acres', website: 'nitrkl.ac.in', feeDasa: { tuition: 5000, hostel: 500, mess: 600, total: 6100, currency: 'USD' }, feeCiwg: { tuition: 110000, hostel: 10000, mess: 24000, total: 144000, currency: 'INR' }, feeGeneral: { tuition: 110000, hostel: 10000, mess: 24000, total: 144000, currency: 'INR' }, placement: { avg: 9, highest: 38, median: 8, placed: 88 }, branches: ['CSE', 'ECE', 'EEE', 'Mechanical', 'Civil', 'Chemical', 'Mining', 'Metallurgical', 'Ceramic', 'Biotechnology'], hostels: { boys: 10, girls: 3, wifi: true, ac: false, mess: 'Veg & Non-Veg' }, recruiters: ['TCS', 'Infosys', 'Amazon', 'Microsoft', 'Vedanta'], scholarships: ['Merit scholarship', 'SC/ST/OBC fee waiver'] },
  { id: 'dtu', name: 'Delhi Technological University', shortName: 'DTU', state: 'Delhi', city: 'New Delhi', type: 'State', nirfRank: 35, naac: 'A', founded: 1941, emoji: '🏗️', campus: '164 acres', website: 'dtu.ac.in', feeDasa: { tuition: 6000, hostel: 600, mess: 700, total: 7300, currency: 'USD' }, feeCiwg: { tuition: 180000, hostel: 18000, mess: 30000, total: 228000, currency: 'INR' }, feeGeneral: { tuition: 180000, hostel: 18000, mess: 30000, total: 228000, currency: 'INR' }, placement: { avg: 12, highest: 50, median: 10, placed: 91 }, branches: ['CSE', 'ECE', 'EE', 'Mechanical', 'Civil', 'IT', 'BT', 'EP', 'SE', 'MCE'], hostels: { boys: 6, girls: 2, wifi: true, ac: false, mess: 'Veg' }, recruiters: ['Google', 'Microsoft', 'Samsung', 'HCL', 'Capgemini'], scholarships: ['Fee waiver for toppers'] },
];

// === CUTOFF DATA (Opening Ranks, DASA General Category) ===
export const CUTOFFS = {
  'nit-trichy': { CSE: { 2022: 14300, 2023: 16430, 2024: 13200, 2025: 15250, 2026: 12441 }, ECE: { 2022: 18500, 2023: 20100, 2024: 17800, 2025: 19500, 2026: 16900 }, EEE: { 2022: 22000, 2023: 24500, 2024: 21000, 2025: 23000, 2026: 20500 }, Mechanical: { 2022: 28000, 2023: 30500, 2024: 27000, 2025: 29500, 2026: 26500 } },
  'nit-surathkal': { CSE: { 2022: 16200, 2023: 18100, 2024: 15500, 2025: 17200, 2026: 14800 }, ECE: { 2022: 20500, 2023: 22800, 2024: 19200, 2025: 21500, 2026: 18900 }, IT: { 2022: 19000, 2023: 21000, 2024: 18200, 2025: 20300, 2026: 17500 } },
  'nit-warangal': { CSE: { 2022: 17500, 2023: 19200, 2024: 16800, 2025: 18500, 2026: 15900 }, ECE: { 2022: 21500, 2023: 23800, 2024: 20500, 2025: 22800, 2026: 19800 } },
  'iiit-hyd': { CSE: { 2022: 8500, 2023: 9200, 2024: 7800, 2025: 8800, 2026: 7200 }, ECE: { 2022: 12000, 2023: 13500, 2024: 11200, 2025: 12800, 2026: 10500 } },
  'bits-pilani': { CSE: { 2022: 5200, 2023: 5800, 2024: 4900, 2025: 5500, 2026: 4600 }, ECE: { 2022: 8800, 2023: 9500, 2024: 8200, 2025: 9000, 2026: 7800 } },
  'iiit-delhi': { CSE: { 2022: 9800, 2023: 10500, 2024: 9200, 2025: 10000, 2026: 8800 }, ECE: { 2022: 14500, 2023: 15800, 2024: 13800, 2025: 15200, 2026: 13200 } },
  'nit-rourkela': { CSE: { 2022: 19500, 2023: 21200, 2024: 18800, 2025: 20500, 2026: 17900 }, ECE: { 2022: 24000, 2023: 26500, 2024: 23000, 2025: 25500, 2026: 22200 } },
  'dtu': { CSE: { 2022: 12500, 2023: 14000, 2024: 11800, 2025: 13200, 2026: 11000 }, ECE: { 2022: 17000, 2023: 18500, 2024: 16200, 2025: 17800, 2026: 15500 } },
};

// === STUDENT PROFILE (localStorage wrapper) ===
const PROFILE_KEY = 'lmsdoors_student_profile';
const DOCS_KEY = 'lmsdoors_documents';
const BOOKMARKS_KEY = 'lmsdoors_college_bookmarks';
const NOTIFICATIONS_KEY = 'lmsdoors_notifications';

export function getProfile() {
  try { return JSON.parse(localStorage.getItem(PROFILE_KEY)) || { country: '', citizenship: '', admissionType: '', jeeRank: '', preferredBranch: '', preferredState: '' }; }
  catch { return { country: '', citizenship: '', admissionType: '', jeeRank: '', preferredBranch: '', preferredState: '' }; }
}
export function saveProfile(p) { localStorage.setItem(PROFILE_KEY, JSON.stringify(p)); }

export function getDocuments() {
  try { return JSON.parse(localStorage.getItem(DOCS_KEY)) || {}; }
  catch { return {}; }
}
export function saveDocuments(d) { localStorage.setItem(DOCS_KEY, JSON.stringify(d)); }

export function getBookmarkedColleges() {
  try { return JSON.parse(localStorage.getItem(BOOKMARKS_KEY)) || { dream: [], moderate: [], safe: [], custom: [] }; }
  catch { return { dream: [], moderate: [], safe: [], custom: [] }; }
}
export function saveBookmarkedColleges(b) { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(b)); }

export function getNotifications() {
  try { return JSON.parse(localStorage.getItem(NOTIFICATIONS_KEY)) || []; }
  catch { return []; }
}
export function saveNotifications(n) { localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(n)); }

// === HELPER FUNCTIONS ===
export function getCountry(id) { return COUNTRIES.find(c => c.id === id); }
export function getCollege(id) { return COLLEGES.find(c => c.id === id); }
export function getCollegeCutoffs(collegeId) { return CUTOFFS[collegeId] || {}; }

export function getRequiredDocuments(countryId, citizenship) {
  const countryDocs = COUNTRY_DOCUMENTS[countryId] || COUNTRY_DOCUMENTS.other;
  const docs = DOCUMENT_TYPES.filter(d => countryDocs.required.includes(d.id));
  if (citizenship === 'oci') {
    const ociDoc = DOCUMENT_TYPES.find(d => d.id === 'oci-card');
    if (ociDoc && !docs.find(d => d.id === 'oci-card')) docs.push(ociDoc);
  }
  return docs;
}

export function getOptionalDocuments(countryId) {
  const countryDocs = COUNTRY_DOCUMENTS[countryId] || COUNTRY_DOCUMENTS.other;
  return DOCUMENT_TYPES.filter(d => countryDocs.optional.includes(d.id));
}

export function checkEligibility(admissionType, citizenship) {
  const matrix = ELIGIBILITY[admissionType];
  if (!matrix) return { eligible: false, conditions: ['Invalid admission type'] };
  return matrix[citizenship] || { eligible: false, conditions: ['Unknown citizenship type'] };
}

export function getTimelineWithStatus() {
  const today = new Date();
  return TIMELINE_2027.map(t => {
    const start = new Date(t.dateStart);
    const end = new Date(t.dateEnd);
    let status = t.status;
    if (today > end) status = 'completed';
    else if (today >= start && today <= end) status = 'current';
    else if (today < start) status = 'upcoming';
    const daysUntil = Math.ceil((start - today) / (1000 * 60 * 60 * 24));
    const daysRemaining = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
    return { ...t, status, daysUntil, daysRemaining };
  });
}

export function predictColleges(rank, branch, state) {
  const results = [];
  COLLEGES.forEach(college => {
    const cutoffs = CUTOFFS[college.id];
    if (!cutoffs || !cutoffs[branch]) return;
    const years = cutoffs[branch];
    const latestYear = Math.max(...Object.keys(years).map(Number));
    const closingRank = years[latestYear];
    if (state && state !== 'any' && college.state.toLowerCase() !== state.toLowerCase()) return;
    const ratio = rank / closingRank;
    let probability, tier;
    if (ratio <= 0.5) { probability = 95; tier = 'safe'; }
    else if (ratio <= 0.75) { probability = 80; tier = 'safe'; }
    else if (ratio <= 0.95) { probability = 60; tier = 'moderate'; }
    else if (ratio <= 1.1) { probability = 35; tier = 'moderate'; }
    else if (ratio <= 1.3) { probability = 15; tier = 'dream'; }
    else { probability = 5; tier = 'dream'; }
    results.push({ college, branch, closingRank, probability, tier, historicalCutoffs: years });
  });
  results.sort((a, b) => b.probability - a.probability);
  return results;
}

export function getDocumentCompletionPercent(countryId, citizenship) {
  const required = getRequiredDocuments(countryId, citizenship);
  const uploaded = getDocuments();
  let done = 0;
  required.forEach(d => { if (uploaded[d.id] && uploaded[d.id].status === 'uploaded') done++; });
  return required.length ? Math.round((done / required.length) * 100) : 0;
}

export function generateNotifications(countryId, citizenship) {
  const notifs = [];
  const timeline = getTimelineWithStatus();
  const currentStage = timeline.find(t => t.status === 'current');
  const nextStage = timeline.find(t => t.status === 'upcoming');
  if (currentStage) {
    notifs.push({ id: 'tl-current', cat: 'Admissions', text: `${currentStage.stage} is currently active. ${currentStage.daysRemaining > 0 ? currentStage.daysRemaining + ' days remaining.' : 'Deadline today!'}`, icon: 'clock', color: 'var(--primary)', date: 'Now', read: false });
  }
  if (nextStage && nextStage.daysUntil <= 30) {
    notifs.push({ id: 'tl-next', cat: 'Deadlines', text: `${nextStage.stage} starts in ${nextStage.daysUntil} days (${nextStage.dateStart})`, icon: 'calendar', color: 'var(--warning)', date: 'Upcoming', read: false });
  }
  const docPercent = getDocumentCompletionPercent(countryId, citizenship);
  if (docPercent < 100) {
    notifs.push({ id: 'doc-missing', cat: 'Documents', text: `Document upload is ${docPercent}% complete. Upload remaining documents to avoid delays.`, icon: 'alert-triangle', color: 'var(--error)', date: 'Action Required', read: false });
  }
  const docs = getDocuments();
  Object.values(docs).forEach(d => {
    if (d.expiry) {
      const expDate = new Date(d.expiry);
      const daysLeft = Math.ceil((expDate - new Date()) / (1000*60*60*24));
      if (daysLeft <= 30 && daysLeft > 0) {
        notifs.push({ id: `exp-${d.id}`, cat: 'Documents', text: `${d.label} expires in ${daysLeft} days. Please renew.`, icon: 'alert-circle', color: 'var(--warning)', date: `${daysLeft} days`, read: false });
      }
    }
  });
  return notifs;
}
