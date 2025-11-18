import { buildExtension, copyAssets } from '@repo/chrome-extension-utils/build';

async function build() {
  await buildExtension({
    name: 'Social Media Time Tracker',
    version: '1.0.0',
    description: 'Track time spent on social media with insights and daily limits',
    entryPoints: {
      popup: './src/popup.tsx',
      contentScripts: ['./src/content.ts'],
    },
    permissions: ["tabs","storage","alarms"],
    hostPermissions: ["https://*.facebook.com/*","https://*.twitter.com/*","https://*.instagram.com/*"],
    icons: {
      '16': 'icons/icon-16.png',
      '48': 'icons/icon-48.png',
      '128': 'icons/icon-128.png',
    },
  });
  await copyAssets('./public', './dist');
}

build().catch(console.error);
