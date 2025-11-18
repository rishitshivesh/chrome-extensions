import { storage } from '@repo/chrome-extension-utils/utils';

let meetingStartTime: number | null = null;
let costInterval: NodeJS.Timeout | null = null;
let costDisplay: HTMLElement | null = null;

interface Settings {
  defaultHourlyRate: number;
  currency: string;
}

const DEFAULT_SETTINGS: Settings = {
  defaultHourlyRate: 50, // $50/hour default
  currency: 'USD',
};

async function getSettings(): Promise<Settings> {
  const data = await storage.get(['settings']);
  return data.settings || DEFAULT_SETTINGS;
}

function getCurrencySymbol(currency: string): string {
  const symbols: Record<string, string> = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    JPY: '¥',
    INR: '₹',
  };
  return symbols[currency] || '$';
}

async function startMeetingCostCalculator() {
  if (meetingStartTime) return; // Already running

  const settings = await getSettings();
  meetingStartTime = Date.now();

  // Detect number of attendees
  const attendeeCount = detectAttendeeCount();

  // Create cost display
  createCostDisplay(settings);

  // Update cost every second
  costInterval = setInterval(() => {
    updateCost(attendeeCount, settings);
  }, 1000);
}

function detectAttendeeCount(): number {
  // Google Meet
  if (window.location.hostname.includes('meet.google.com')) {
    const participants = document.querySelectorAll('[data-participant-id]');
    return Math.max(participants.length, 1);
  }

  // Zoom
  if (window.location.hostname.includes('zoom.us')) {
    const participantButton = document.querySelector('[aria-label*="participant"]');
    if (participantButton?.textContent) {
      const match = participantButton.textContent.match(/\d+/);
      if (match) return parseInt(match[0], 10);
    }
  }

  return 1; // Default to 1 if can't detect
}

function createCostDisplay(settings: Settings) {
  if (costDisplay) return;

  const symbol = getCurrencySymbol(settings.currency);

  costDisplay = document.createElement('div');
  costDisplay.id = 'meeting-cost-display';
  costDisplay.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 10000;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 16px 24px;
    border-radius: 12px;
    box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);
    font-family: system-ui, -apple-system, sans-serif;
    min-width: 200px;
  `;

  costDisplay.innerHTML = `
    <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 1px; opacity: 0.9; margin-bottom: 4px;">Meeting Cost</div>
    <div id="cost-value" style="font-size: 32px; font-weight: bold; font-variant-numeric: tabular-nums;">${symbol}0.00</div>
    <div id="time-value" style="font-size: 12px; opacity: 0.9; margin-top: 4px;">0:00:00</div>
    <div id="attendee-value" style="font-size: 11px; opacity: 0.8; margin-top: 8px;"></div>
  `;

  document.body.appendChild(costDisplay);
}

function updateCost(attendeeCount: number, settings: Settings) {
  if (!meetingStartTime || !costDisplay) return;

  const elapsedMs = Date.now() - meetingStartTime;
  const elapsedHours = elapsedMs / (1000 * 60 * 60);
  const totalCost = elapsedHours * settings.defaultHourlyRate * attendeeCount;

  const symbol = getCurrencySymbol(settings.currency);

  const costValueEl = costDisplay.querySelector('#cost-value');
  const timeValueEl = costDisplay.querySelector('#time-value');
  const attendeeValueEl = costDisplay.querySelector('#attendee-value');

  if (costValueEl) {
    costValueEl.textContent = `${symbol}${totalCost.toFixed(2)}`;
  }

  if (timeValueEl) {
    const hours = Math.floor(elapsedMs / (1000 * 60 * 60));
    const minutes = Math.floor((elapsedMs % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((elapsedMs % (1000 * 60)) / 1000);
    timeValueEl.textContent = `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  if (attendeeValueEl) {
    attendeeValueEl.textContent = `${attendeeCount} attendee${attendeeCount !== 1 ? 's' : ''} × ${symbol}${settings.defaultHourlyRate}/hr`;
  }
}

function stopMeetingCostCalculator() {
  if (costInterval) {
    clearInterval(costInterval);
    costInterval = null;
  }
  if (costDisplay) {
    costDisplay.remove();
    costDisplay = null;
  }
  meetingStartTime = null;
}

// Auto-start when joining a meeting
if (
  window.location.hostname.includes('meet.google.com') ||
  window.location.hostname.includes('zoom.us')
) {
  // Wait for page to fully load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(startMeetingCostCalculator, 2000);
    });
  } else {
    setTimeout(startMeetingCostCalculator, 2000);
  }

  // Stop when leaving
  window.addEventListener('beforeunload', stopMeetingCostCalculator);
}
