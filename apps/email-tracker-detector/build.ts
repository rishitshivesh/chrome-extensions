import { buildExtension, copyAssets } from '@repo/chrome-extension-utils/build';

async function build() {
  await buildExtension({
    name: 'Email Tracker Detector',
    version: '1.0.0',
    description: 'Detects and blocks email tracking pixels to protect your privacy',
    entryPoints: {
      background: './src/background.ts',
      popup: './src/popup.tsx',
    },
    permissions: ['webRequest', 'storage'],
    hostPermissions: ['<all_urls>'],
    icons: {
      '16': 'icons/icon-16.png',
      '48': 'icons/icon-48.png',
      '128': 'icons/icon-128.png',
    },
  });
  await copyAssets('./public', './dist');
}

build().catch(console.error);
