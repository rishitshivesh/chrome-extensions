import { buildExtension, copyAssets } from '@repo/chrome-extension-utils/build';

async function build() {
  await buildExtension({
    name: 'Web Accessibility Checker',
    version: '1.0.0',
    description: 'Quick accessibility audits for web pages with WCAG compliance checking',
    entryPoints: {
      popup: './src/popup.tsx',
      
    },
    permissions: ["activeTab","storage"],
    
    icons: {
      '16': 'icons/icon-16.png',
      '48': 'icons/icon-48.png',
      '128': 'icons/icon-128.png',
    },
  });
  await copyAssets('./public', './dist');
}

build().catch(console.error);
