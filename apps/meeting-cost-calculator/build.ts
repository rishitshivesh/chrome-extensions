import { buildExtension, copyAssets } from '@repo/chrome-extension-utils/build';

async function build() {
  await buildExtension({
    name: 'Meeting Cost Calculator',
    version: '1.0.0',
    description: 'Shows real-time cost of meetings based on attendees and their estimated hourly rates',
    entryPoints: {
      popup: './src/popup.tsx',
      contentScripts: ['./src/content.ts'],
    },
    permissions: ['storage'],
    hostPermissions: ['https://meet.google.com/*', 'https://zoom.us/*', 'https://*.zoom.us/*'],
    icons: {
      '16': 'icons/icon-16.png',
      '48': 'icons/icon-48.png',
      '128': 'icons/icon-128.png',
    },
  });

  await copyAssets('./public', './dist');
}

build().catch(console.error);
