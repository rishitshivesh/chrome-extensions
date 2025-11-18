import { buildExtension, copyAssets } from '@repo/chrome-extension-utils/build';

async function build() {
  await buildExtension({
    name: 'Tab Memory Optimizer',
    version: '1.0.0',
    description: 'Intelligent tab suspension to reduce memory usage while preserving content previews',
    entryPoints: {
      background: './src/background.ts',
      popup: './src/popup.tsx',
    },
    permissions: ['tabs', 'storage', 'alarms'],
    icons: {
      '16': 'icons/icon-16.png',
      '48': 'icons/icon-48.png',
      '128': 'icons/icon-128.png',
    },
  });
  await copyAssets('./public', './dist');
}

build().catch(console.error);
