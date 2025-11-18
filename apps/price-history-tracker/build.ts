import { buildExtension, copyAssets } from '@repo/chrome-extension-utils/build';

async function build() {
  await buildExtension({
    name: 'Price History Tracker',
    version: '1.0.0',
    description: 'Track and compare product prices across e-commerce sites with price drop alerts',
    entryPoints: {
      popup: './src/popup.tsx',
      contentScripts: ['./src/content.ts'],
    },
    permissions: ["storage"],
    hostPermissions: ["https://*.amazon.com/*","https://*.ebay.com/*"],
    icons: {
      '16': 'icons/icon-16.png',
      '48': 'icons/icon-48.png',
      '128': 'icons/icon-128.png',
    },
  });
  await copyAssets('./public', './dist');
}

build().catch(console.error);
