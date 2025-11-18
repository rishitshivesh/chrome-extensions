import { buildExtension, copyAssets } from '@repo/chrome-extension-utils/build';

async function build() {
  await buildExtension({
    name: 'LinkedIn Profile Analyzer',
    version: '1.0.0',
    description: 'AI-powered insights on LinkedIn profiles with actionable suggestions for improvement',
    entryPoints: {
      popup: './src/popup.tsx',
      background: './src/background.ts',
      contentScripts: ['./src/content.ts'],
    },
    permissions: ['activeTab', 'storage'],
    hostPermissions: ['https://www.linkedin.com/*'],
    icons: {
      '16': 'icons/icon-16.png',
      '48': 'icons/icon-48.png',
      '128': 'icons/icon-128.png',
    },
  });

  await copyAssets('./public', './dist');
}

build().catch(console.error);
