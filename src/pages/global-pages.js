// Global Production Pages (Errors, Legal, Maintenance)
import { refreshIcons } from '../services/ui-utils.js';

export function render404() {
  return `
  <div style="min-height:70vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:40px">
    <div class="animate-fadeInUp">
      <div style="font-size:120px;font-weight:900;background:var(--gradient-primary);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1">404</div>
      <h1 style="margin:24px 0 16px;font-size:32px">Page Not Found</h1>
      <p style="color:var(--text-tertiary);margin-bottom:32px;max-width:400px;margin-left:auto;margin-right:auto">The page you are looking for doesn't exist or has been moved.</p>
      <a href="#/" class="btn btn-primary" style="display:inline-flex">Return to Dashboard</a>
    </div>
  </div>`;
}

export function render500() {
  return `
  <div style="min-height:70vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:40px">
    <div class="animate-fadeInUp">
      <div style="font-size:120px;font-weight:900;color:var(--error);line-height:1">500</div>
      <h1 style="margin:24px 0 16px;font-size:32px">Server Error</h1>
      <p style="color:var(--text-tertiary);margin-bottom:32px;max-width:400px;margin-left:auto;margin-right:auto">Oops, something went wrong on our end. We're working to fix it.</p>
      <a href="#/" class="btn btn-primary" style="display:inline-flex">Return to Dashboard</a>
      <button class="btn btn-outline" style="margin-left:12px">Report Issue</button>
    </div>
  </div>`;
}

export function renderMaintenance() {
  return `
  <div style="min-height:70vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:40px">
    <div class="animate-fadeInUp">
      <div style="width:120px;height:120px;background:var(--warning-light);color:var(--warning);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px">
        <i data-lucide="settings" width="48" height="48" style="animation:spin 4s linear infinite"></i>
      </div>
      <h1 style="margin:0 0 16px;font-size:32px">Scheduled Maintenance</h1>
      <p style="color:var(--text-tertiary);margin-bottom:32px;max-width:500px;margin-left:auto;margin-right:auto">We're currently updating LMSDoors with exciting new features. We'll be back shortly! Estimated completion: 2 hours.</p>
      <div class="card" style="display:inline-block;text-align:left">
        <p style="font-size:var(--text-sm);color:var(--text-tertiary);margin-bottom:8px">Status Updates</p>
        <div style="display:flex;align-items:center;gap:12px"><div class="pulse-dot" style="background:var(--warning)"></div> Upgrading Database Infrastructure</div>
      </div>
    </div>
  </div>`;
}

export function renderOffline() {
  return `
  <div style="min-height:70vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:40px">
    <div class="animate-fadeInUp">
      <div style="width:120px;height:120px;background:var(--error-light);color:var(--error);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 24px">
        <i data-lucide="wifi-off" width="48" height="48"></i>
      </div>
      <h1 style="margin:0 0 16px;font-size:32px">No Internet Connection</h1>
      <p style="color:var(--text-tertiary);margin-bottom:32px;max-width:400px;margin-left:auto;margin-right:auto">It looks like you're offline. Some features are unavailable. We will automatically reconnect when your connection returns.</p>
      <button class="btn btn-primary" onclick="window.location.reload()">Try Again</button>
      <a href="#/downloads" class="btn btn-outline" style="margin-left:12px">View Offline Notes</a>
    </div>
  </div>`;
}

export function renderPrivacy() {
  return `
  <div style="max-width:800px;margin:0 auto;padding:40px 20px">
    <div class="page-header" style="text-align:center;margin-bottom:48px">
      <h1 class="page-title">Privacy Policy</h1>
      <p class="page-description">Last updated: July 21, 2026</p>
    </div>
    <div class="card card-flat" style="padding:40px">
      <div class="prose">
        <h3 style="margin-bottom:16px">1. Information We Collect</h3>
        <p style="color:var(--text-tertiary);line-height:1.7;margin-bottom:24px">At LMSDoors, we collect information you provide directly to us, such as when you create or modify your account, request support, or participate in interactive features of our services. This includes your name, email, educational background, and learning preferences.</p>
        
        <h3 style="margin-bottom:16px">2. How We Use Information</h3>
        <p style="color:var(--text-tertiary);line-height:1.7;margin-bottom:24px">We use the information we collect to provide, maintain, and improve our services, develop new ones, and protect LMSDoors and our users. For example, we use your learning history to power our AI Recommendations engine.</p>
        
        <h3 style="margin-bottom:16px">3. Data Security</h3>
        <p style="color:var(--text-tertiary);line-height:1.7;margin-bottom:24px">We work hard to protect LMSDoors and our users from unauthorized access to or unauthorized alteration, disclosure, or destruction of information we hold. We use robust encryption protocols to secure your data in transit and at rest.</p>
      </div>
    </div>
  </div>`;
}

export function renderTerms() {
  return `
  <div style="max-width:800px;margin:0 auto;padding:40px 20px">
    <div class="page-header" style="text-align:center;margin-bottom:48px">
      <h1 class="page-title">Terms & Conditions</h1>
      <p class="page-description">Last updated: July 21, 2026</p>
    </div>
    <div class="card card-flat" style="padding:40px">
      <div class="prose">
        <h3 style="margin-bottom:16px">1. Acceptance of Terms</h3>
        <p style="color:var(--text-tertiary);line-height:1.7;margin-bottom:24px">By accessing or using the LMSDoors platform, you agree to be bound by these Terms. If you disagree with any part of the terms, then you may not access the Service.</p>
        
        <h3 style="margin-bottom:16px">2. User Accounts</h3>
        <p style="color:var(--text-tertiary);line-height:1.7;margin-bottom:24px">When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.</p>
        
        <h3 style="margin-bottom:16px">3. Intellectual Property</h3>
        <p style="color:var(--text-tertiary);line-height:1.7;margin-bottom:24px">The Service and its original content, features, and functionality are and will remain the exclusive property of LMSDoors and its licensors. Our AI-generated study materials and predictors are proprietary technology.</p>
      </div>
    </div>
  </div>`;
}

export function init404() { refreshIcons(); }
export function init500() { refreshIcons(); }
export function initMaintenance() { refreshIcons(); }
export function initOffline() { refreshIcons(); }
export function initPrivacy() { refreshIcons(); }
export function initTerms() { refreshIcons(); }
