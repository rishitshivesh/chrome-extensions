import { storage } from '@repo/chrome-extension-utils/utils';

const SUSPENSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes
const CHECK_INTERVAL = 60 * 1000; // 1 minute

interface TabInfo {
  id: number;
  lastActive: number;
  url: string;
  title: string;
}

const activeTabs = new Map<number, TabInfo>();

chrome.tabs.onActivated.addListener(({ tabId }) => {
  activeTabs.set(tabId, {
    id: tabId,
    lastActive: Date.now(),
    url: '',
    title: '',
  });
});

chrome.tabs.onRemoved.addListener((tabId) => {
  activeTabs.delete(tabId);
});

// Check for tabs to suspend
chrome.alarms.create('checkTabsForSuspension', {
  periodInMinutes: 1,
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === 'checkTabsForSuspension') {
    const now = Date.now();
    const tabs = await chrome.tabs.query({});

    for (const tab of tabs) {
      if (!tab.id || tab.active || !tab.url) continue;

      // Skip pinned tabs and special URLs
      if (tab.pinned || tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://')) {
        continue;
      }

      const tabInfo = activeTabs.get(tab.id);
      if (tabInfo && now - tabInfo.lastActive > SUSPENSION_TIMEOUT) {
        // Suspend the tab
        await chrome.tabs.discard(tab.id);
        console.log('Suspended tab:', tab.title);
      }
    }
  }
});

chrome.runtime.onInstalled.addListener(() => {
  console.log('Tab Memory Optimizer installed');
});
