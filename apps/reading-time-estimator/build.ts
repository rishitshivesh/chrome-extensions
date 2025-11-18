import { buildExtension, copyAssets } from '@repo/chrome-extension-utils/build';

async function build() {
  await buildExtension({
    name: 'Reading Time Estimator',
    version: '1.0.0',
    description: 'Estimate reading time for articles with progress tracker and reading stats',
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
