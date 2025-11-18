import { buildExtension, copyAssets } from '@repo/chrome-extension-utils/build';

async function build() {
  await buildExtension({
    name: 'Clipboard History Manager',
    version: '1.0.0',
    description: 'Keep history of copied content with search and organization features',
    entryPoints: {
      popup: './src/popup.tsx',
      
    },
    permissions: ["clipboardRead","clipboardWrite","storage"],
    
    icons: {
      '16': 'icons/icon-16.png',
      '48': 'icons/icon-48.png',
      '128': 'icons/icon-128.png',
    },
  });
  await copyAssets('./public', './dist');
}

build().catch(console.error);
