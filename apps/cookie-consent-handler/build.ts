import { buildExtension, copyAssets } from '@repo/chrome-extension-utils/build';

async function build() {
  await buildExtension({
    name: 'Cookie Consent Auto-Handler',
    version: '1.0.0',
    description: 'Automatically handle cookie consent popups based on your preferences',
    entryPoints: {
      popup: './src/popup.tsx',
      contentScripts: ['./src/content.ts'],
    },
    permissions: ["storage"],
    hostPermissions: ["<all_urls>"],
    icons: {
      '16': 'icons/icon-16.png',
      '48': 'icons/icon-48.png',
      '128': 'icons/icon-128.png',
    },
  });
  await copyAssets('./public', './dist');
}

build().catch(console.error);
