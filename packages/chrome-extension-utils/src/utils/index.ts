import type { ChromeMessage, StorageData, StorageArea } from '../types/index.js';

/**
 * Secure message passing utilities
 */
export const messaging = {
  /**
   * Send a message to the background script
   */
  async sendToBackground<T = any>(message: ChromeMessage): Promise<T> {
    return new Promise((resolve, reject) => {
      chrome.runtime.sendMessage(message, (response) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(response);
        }
      });
    });
  },

  /**
   * Send a message to a specific tab
   */
  async sendToTab<T = any>(
    tabId: number,
    message: ChromeMessage
  ): Promise<T> {
    return new Promise((resolve, reject) => {
      chrome.tabs.sendMessage(tabId, message, (response) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(response);
        }
      });
    });
  },

  /**
   * Listen for messages with type safety
   */
  onMessage<T = any>(
    type: string,
    handler: (payload: any, sender: chrome.runtime.MessageSender) => Promise<T> | T
  ): void {
    chrome.runtime.onMessage.addListener(
      (message: ChromeMessage, sender, sendResponse) => {
        if (message.type === type) {
          Promise.resolve(handler(message.payload, sender))
            .then(sendResponse)
            .catch((error) => {
              console.error(`Error handling message type "${type}":`, error);
              sendResponse({ error: error.message });
            });
          return true; // Keep the message channel open for async response
        }
      }
    );
  },
};

/**
 * Storage utilities with type safety
 */
export const storage = {
  /**
   * Get data from storage
   */
  async get<T = StorageData>(
    keys: string | string[] | null = null,
    area: StorageArea = 'local'
  ): Promise<T> {
    return new Promise((resolve, reject) => {
      chrome.storage[area].get(keys, (result) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(result as T);
        }
      });
    });
  },

  /**
   * Set data in storage
   */
  async set(data: StorageData, area: StorageArea = 'local'): Promise<void> {
    return new Promise((resolve, reject) => {
      chrome.storage[area].set(data, () => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve();
        }
      });
    });
  },

  /**
   * Remove data from storage
   */
  async remove(
    keys: string | string[],
    area: StorageArea = 'local'
  ): Promise<void> {
    return new Promise((resolve, reject) => {
      chrome.storage[area].remove(keys, () => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve();
        }
      });
    });
  },

  /**
   * Clear all data from storage
   */
  async clear(area: StorageArea = 'local'): Promise<void> {
    return new Promise((resolve, reject) => {
      chrome.storage[area].clear(() => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve();
        }
      });
    });
  },

  /**
   * Listen for storage changes
   */
  onChanged(
    callback: (changes: {
      [key: string]: chrome.storage.StorageChange;
    }) => void,
    area?: StorageArea
  ): void {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (!area || areaName === area) {
        callback(changes);
      }
    });
  },
};

/**
 * Tab utilities
 */
export const tabs = {
  /**
   * Get the current active tab
   */
  async getCurrent(): Promise<chrome.tabs.Tab> {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true,
    });
    return tab;
  },

  /**
   * Get all tabs
   */
  async getAll(): Promise<chrome.tabs.Tab[]> {
    return chrome.tabs.query({});
  },

  /**
   * Execute script in tab
   */
  async executeScript<T = any>(
    tabId: number,
    func: () => T
  ): Promise<T[]> {
    const results = await chrome.scripting.executeScript({
      target: { tabId },
      func,
    });
    return results.map((r) => r.result);
  },

  /**
   * Insert CSS into tab
   */
  async insertCSS(tabId: number, css: string): Promise<void> {
    await chrome.scripting.insertCSS({
      target: { tabId },
      css,
    });
  },
};

/**
 * Security utilities
 */
export const security = {
  /**
   * Sanitize HTML to prevent XSS
   */
  sanitizeHTML(html: string): string {
    const div = document.createElement('div');
    div.textContent = html;
    return div.innerHTML;
  },

  /**
   * Validate URL to prevent injection attacks
   */
  isValidURL(url: string): boolean {
    try {
      const parsed = new URL(url);
      return ['http:', 'https:'].includes(parsed.protocol);
    } catch {
      return false;
    }
  },

  /**
   * Create a secure Content Security Policy
   */
  getSecureCSP(): string {
    return [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      "connect-src 'self' https:",
      "frame-src 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ');
  },
};

/**
 * DOM utilities for content scripts
 */
export const dom = {
  /**
   * Wait for element to exist in DOM
   */
  waitForElement(
    selector: string,
    timeout = 5000
  ): Promise<Element> {
    return new Promise((resolve, reject) => {
      const element = document.querySelector(selector);
      if (element) {
        resolve(element);
        return;
      }

      const observer = new MutationObserver(() => {
        const element = document.querySelector(selector);
        if (element) {
          observer.disconnect();
          resolve(element);
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });

      setTimeout(() => {
        observer.disconnect();
        reject(new Error(`Element ${selector} not found within ${timeout}ms`));
      }, timeout);
    });
  },

  /**
   * Create element with attributes
   */
  createElement<K extends keyof HTMLElementTagNameMap>(
    tag: K,
    attributes: Record<string, string> = {},
    children: (Node | string)[] = []
  ): HTMLElementTagNameMap[K] {
    const element = document.createElement(tag);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    children.forEach((child) => {
      if (typeof child === 'string') {
        element.appendChild(document.createTextNode(child));
      } else {
        element.appendChild(child);
      }
    });
    return element;
  },
};

/**
 * Debounce utility
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  return function (this: any, ...args: Parameters<T>) {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

/**
 * Throttle utility
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  return function (this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

/**
 * Format bytes to human readable string
 */
export function formatBytes(bytes: number, decimals = 2): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(decimals)) + ' ' + sizes[i];
}

/**
 * Format duration in milliseconds to human readable string
 */
export function formatDuration(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) {
    return `${hours}h ${minutes % 60}m`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds % 60}s`;
  }
  return `${seconds}s`;
}
