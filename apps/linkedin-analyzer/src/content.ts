import { messaging, security } from '@repo/chrome-extension-utils/utils';

// Only run on LinkedIn profile pages
if (window.location.hostname === 'www.linkedin.com' && window.location.pathname.startsWith('/in/')) {
  console.log('LinkedIn Profile Analyzer: Content script loaded');

  // Listen for analysis requests
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'extract-profile') {
      const profileData = extractProfileData();
      sendResponse(profileData);
    }
    return true;
  });
}

function extractProfileData() {
  const data: any = {};

  try {
    // Extract headline
    const headlineEl = document.querySelector('.text-body-medium.break-words');
    if (headlineEl && headlineEl.textContent) {
      data.headline = headlineEl.textContent.trim();
    }

    // Extract about section
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
      const aboutContainer = aboutSection.parentElement?.querySelector('.display-flex.ph5.pv3');
      if (aboutContainer && aboutContainer.textContent) {
        data.about = aboutContainer.textContent.trim();
      }
    }

    // Extract experience
    const experienceSection = document.querySelector('#experience');
    if (experienceSection) {
      const experienceItems = experienceSection.parentElement?.querySelectorAll('li.artdeco-list__item');
      data.experience = [];

      experienceItems?.forEach((item) => {
        const titleEl = item.querySelector('.t-bold span[aria-hidden="true"]');
        const companyEl = item.querySelector('.t-14.t-normal span[aria-hidden="true"]');
        const durationEl = item.querySelector('.t-14.t-normal.t-black--light span[aria-hidden="true"]');

        if (titleEl && companyEl) {
          data.experience.push({
            title: titleEl.textContent?.trim() || '',
            company: companyEl.textContent?.trim() || '',
            duration: durationEl?.textContent?.trim() || '',
          });
        }
      });
    }

    // Extract skills
    const skillsSection = document.querySelector('#skills');
    if (skillsSection) {
      const skillItems = skillsSection.parentElement?.querySelectorAll('.pvs-list__paged-list-item');
      data.skills = [];

      skillItems?.forEach((item) => {
        const skillEl = item.querySelector('.t-bold span[aria-hidden="true"]');
        if (skillEl && skillEl.textContent) {
          data.skills.push(skillEl.textContent.trim());
        }
      });
    }

    // Extract connection count
    const connectionsEl = document.querySelector('.t-bold .t-black--light');
    if (connectionsEl && connectionsEl.textContent) {
      const match = connectionsEl.textContent.match(/(\d+[\d,]*)/);
      if (match) {
        data.connections = parseInt(match[1].replace(/,/g, ''), 10);
      }
    }
  } catch (error) {
    console.error('Error extracting profile data:', error);
  }

  return data;
}

// Add visual indicator that extension is active
function addAnalyzerButton() {
  const profileActions = document.querySelector('.pv-top-card-profile-picture__container');
  if (!profileActions || document.getElementById('linkedin-analyzer-btn')) {
    return;
  }

  const button = document.createElement('button');
  button.id = 'linkedin-analyzer-btn';
  button.textContent = '🎯 Analyze Profile';
  button.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    z-index: 9999;
    padding: 12px 24px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    transition: all 0.3s ease;
  `;

  button.addEventListener('mouseenter', () => {
    button.style.transform = 'translateY(-2px)';
    button.style.boxShadow = '0 6px 16px rgba(102, 126, 234, 0.5)';
  });

  button.addEventListener('mouseleave', () => {
    button.style.transform = 'translateY(0)';
    button.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
  });

  button.addEventListener('click', async () => {
    button.textContent = '⏳ Analyzing...';
    button.disabled = true;

    const profileData = extractProfileData();
    const analysis = await messaging.sendToBackground({
      type: 'analyze-profile',
      payload: profileData,
    });

    // Show results in a modal
    showAnalysisModal(analysis);

    button.textContent = '🎯 Analyze Profile';
    button.disabled = false;
  });

  document.body.appendChild(button);
}

function showAnalysisModal(analysis: any) {
  // Remove existing modal if any
  const existingModal = document.getElementById('linkedin-analyzer-modal');
  if (existingModal) {
    existingModal.remove();
  }

  const modal = document.createElement('div');
  modal.id = 'linkedin-analyzer-modal';
  modal.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 10000;
    background: white;
    border-radius: 16px;
    padding: 32px;
    max-width: 600px;
    max-height: 80vh;
    overflow-y: auto;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  `;

  const scoreColor = analysis.score >= 80 ? '#10b981' : analysis.score >= 60 ? '#f59e0b' : '#ef4444';

  modal.innerHTML = `
    <div style="position: relative;">
      <button id="close-modal" style="position: absolute; top: -8px; right: -8px; background: none; border: none; font-size: 24px; cursor: pointer; color: #666;">×</button>

      <h2 style="margin: 0 0 24px 0; font-size: 24px; color: #1a1a1a;">Profile Analysis</h2>

      <div style="text-align: center; margin-bottom: 24px;">
        <div style="font-size: 48px; font-weight: bold; color: ${scoreColor};">${analysis.score}</div>
        <div style="font-size: 14px; color: #666; text-transform: uppercase; letter-spacing: 1px;">Overall Score</div>
        <div style="margin-top: 8px; padding: 4px 12px; display: inline-block; background: ${scoreColor}20; color: ${scoreColor}; border-radius: 12px; font-size: 12px; font-weight: 600; text-transform: uppercase;">
          ${analysis.competitiveness} Competitiveness
        </div>
      </div>

      ${analysis.strengths.length > 0 ? `
        <div style="margin-bottom: 24px;">
          <h3 style="font-size: 16px; color: #10b981; margin-bottom: 12px; display: flex; align-items: center;">
            <span style="margin-right: 8px;">✓</span> Strengths
          </h3>
          <ul style="margin: 0; padding-left: 20px; color: #374151;">
            ${analysis.strengths.map((s: string) => `<li style="margin-bottom: 8px;">${security.sanitizeHTML(s)}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      ${analysis.improvements.length > 0 ? `
        <div style="margin-bottom: 24px;">
          <h3 style="font-size: 16px; color: #f59e0b; margin-bottom: 12px; display: flex; align-items: center;">
            <span style="margin-right: 8px;">→</span> Suggested Improvements
          </h3>
          <ul style="margin: 0; padding-left: 20px; color: #374151;">
            ${analysis.improvements.map((i: string) => `<li style="margin-bottom: 8px;">${security.sanitizeHTML(i)}</li>`).join('')}
          </ul>
        </div>
      ` : ''}

      ${analysis.keywords.length > 0 ? `
        <div>
          <h3 style="font-size: 16px; color: #667eea; margin-bottom: 12px;">Top Keywords</h3>
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            ${analysis.keywords.map((k: string) => `
              <span style="padding: 6px 12px; background: #667eea20; color: #667eea; border-radius: 16px; font-size: 12px; font-weight: 500;">
                ${security.sanitizeHTML(k)}
              </span>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;

  // Add overlay
  const overlay = document.createElement('div');
  overlay.id = 'linkedin-analyzer-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 9999;
  `;

  document.body.appendChild(overlay);
  document.body.appendChild(modal);

  // Close handlers
  const closeModal = () => {
    modal.remove();
    overlay.remove();
  };

  document.getElementById('close-modal')?.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);
}

// Add button when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addAnalyzerButton);
} else {
  addAnalyzerButton();
}

// Re-add button on navigation (LinkedIn is a SPA)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    setTimeout(addAnalyzerButton, 1000);
  }
}).observe(document, { subtree: true, childList: true });
