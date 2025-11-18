import { storage } from '@repo/chrome-extension-utils/utils';

// Common tracking pixel domains
const TRACKER_DOMAINS = [
  'open.tracking',
  'pixel.tracking',
  'track.email',
  'email-tracking',
  'mailtrack',
  'bananatag',
  'yesware',
  'streak',
  'mixmax',
  'clearbit',
  'salesforce',
];

let blockedCount = 0;

chrome.webRequest.onBeforeRequest.addListener(
  (details) => {
    const url = details.url.toLowerCase();

    // Check if URL matches tracking patterns
    if (isTrackingPixel(url)) {
      blockedCount++;
      storage.set({ blockedCount });
      console.log('Blocked tracking pixel:', url);
      return { cancel: true };
    }

    return { cancel: false };
  },
  { urls: ['<all_urls>'], types: ['image', 'ping'] },
  ['blocking']
);

function isTrackingPixel(url: string): boolean {
  // Check if URL contains tracker domains
  for (const domain of TRACKER_DOMAINS) {
    if (url.includes(domain)) {
      return true;
    }
  }

  // Check for common tracking pixel patterns
  const patterns = [
    /pixel\.(png|gif|jpg)/i,
    /track\.(png|gif|jpg)/i,
    /open\.(png|gif|jpg)/i,
    /1x1\.(png|gif|jpg)/i,
    /transparent\.(png|gif|jpg)/i,
  ];

  return patterns.some((pattern) => pattern.test(url));
}

chrome.runtime.onInstalled.addListener(() => {
  storage.set({ blockedCount: 0 });
});
