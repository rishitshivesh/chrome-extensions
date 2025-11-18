import * as fs from 'fs';
import * as path from 'path';

interface ExtensionConfig {
  name: string;
  displayName: string;
  description: string;
  permissions: string[];
  hostPermissions?: string[];
  emoji: string;
  monetizable: string;
}

const extensions: ExtensionConfig[] = [
  {
    name: 'developer-snippets-manager',
    displayName: 'Developer Snippets Manager',
    description: 'Quick access to code snippets across all websites with syntax highlighting',
    permissions: ['storage'],
    emoji: '📝',
    monetizable: 'Premium: Cloud sync, team sharing, snippet marketplace',
  },
  {
    name: 'focus-mode-plus',
    displayName: 'Focus Mode Plus',
    description: 'Block distracting websites with Pomodoro timer and productivity analytics',
    permissions: ['storage', 'alarms', 'tabs'],
    hostPermissions: ['<all_urls>'],
    emoji: '🎯',
    monetizable: 'Premium: Advanced scheduling, website analytics, goal tracking',
  },
  {
    name: 'price-history-tracker',
    displayName: 'Price History Tracker',
    description: 'Track and compare product prices across e-commerce sites with price drop alerts',
    permissions: ['storage'],
    hostPermissions: ['https://*.amazon.com/*', 'https://*.ebay.com/*'],
    emoji: '💰',
    monetizable: 'Premium: Price drop notifications, historical charts, wishlist management',
  },
  {
    name: 'grammar-tone-assistant',
    displayName: 'Grammar & Tone Assistant',
    description: 'AI-powered writing assistant for emails and forms with tone analysis',
    permissions: ['storage'],
    hostPermissions: ['<all_urls>'],
    emoji: '✍️',
    monetizable: 'Premium: Advanced AI models, plagiarism detection, multiple languages',
  },
  {
    name: 'video-speed-controller',
    displayName: 'Video Speed Controller Pro',
    description: 'Advanced playback controls for all video players with keyboard shortcuts',
    permissions: ['storage'],
    hostPermissions: ['<all_urls>'],
    emoji: '🎬',
    monetizable: 'Premium: Per-site preferences, frame-by-frame navigation, video bookmarks',
  },
  {
    name: 'dark-mode-enforcer',
    displayName: 'Dark Mode Enforcer',
    description: 'Force dark mode on any website with customizable themes and color schemes',
    permissions: ['storage'],
    hostPermissions: ['<all_urls>'],
    emoji: '🌙',
    monetizable: 'Premium: Custom theme creator, per-site themes, import/export themes',
  },
  {
    name: 'screenshot-annotator',
    displayName: 'Screenshot Annotator',
    description: 'Quick screenshot capture with powerful annotation tools and cloud storage',
    permissions: ['activeTab', 'storage'],
    emoji: '📸',
    monetizable: 'Premium: Cloud storage, team collaboration, video recording',
  },
  {
    name: 'cookie-consent-handler',
    displayName: 'Cookie Consent Auto-Handler',
    description: 'Automatically handle cookie consent popups based on your preferences',
    permissions: ['storage'],
    hostPermissions: ['<all_urls>'],
    emoji: '🍪',
    monetizable: 'Premium: Advanced rule customization, sync across devices',
  },
  {
    name: 'reading-time-estimator',
    displayName: 'Reading Time Estimator',
    description: 'Estimate reading time for articles with progress tracker and reading stats',
    permissions: ['storage'],
    hostPermissions: ['<all_urls>'],
    emoji: '📚',
    monetizable: 'Premium: Reading analytics, speed training, focus mode',
  },
  {
    name: 'clipboard-history-manager',
    displayName: 'Clipboard History Manager',
    description: 'Keep history of copied content with search and organization features',
    permissions: ['clipboardRead', 'clipboardWrite', 'storage'],
    emoji: '📋',
    monetizable: 'Premium: Unlimited history, cloud sync, advanced search',
  },
  {
    name: 'password-strength-analyzer',
    displayName: 'Password Strength Analyzer',
    description: 'Real-time password strength checking with breach detection',
    permissions: ['storage'],
    hostPermissions: ['<all_urls>'],
    emoji: '🔐',
    monetizable: 'Premium: Password generator, breach monitoring, secure vault',
  },
  {
    name: 'json-xml-formatter',
    displayName: 'JSON/XML Formatter',
    description: 'Beautiful formatting and syntax highlighting for API responses',
    permissions: ['storage'],
    hostPermissions: ['<all_urls>'],
    emoji: '🎨',
    monetizable: 'Premium: Schema validation, diff viewer, export options',
  },
  {
    name: 'social-media-time-tracker',
    displayName: 'Social Media Time Tracker',
    description: 'Track time spent on social media with insights and daily limits',
    permissions: ['tabs', 'storage', 'alarms'],
    hostPermissions: ['https://*.facebook.com/*', 'https://*.twitter.com/*', 'https://*.instagram.com/*'],
    emoji: '⏱️',
    monetizable: 'Premium: Detailed analytics, productivity reports, family controls',
  },
  {
    name: 'link-previewer',
    displayName: 'Link Previewer',
    description: 'Hover over links to see instant previews without clicking',
    permissions: ['storage'],
    hostPermissions: ['<all_urls>'],
    emoji: '🔗',
    monetizable: 'Premium: Advanced preview customization, safety checking',
  },
  {
    name: 'custom-font-injector',
    displayName: 'Custom Font Injector',
    description: 'Replace fonts on websites for better readability and accessibility',
    permissions: ['storage'],
    hostPermissions: ['<all_urls>'],
    emoji: '🔤',
    monetizable: 'Premium: Font library, per-site settings, dyslexia-friendly fonts',
  },
  {
    name: 'web-accessibility-checker',
    displayName: 'Web Accessibility Checker',
    description: 'Quick accessibility audits for web pages with WCAG compliance checking',
    permissions: ['activeTab', 'storage'],
    emoji: '♿',
    monetizable: 'Premium: Detailed reports, automated fixes, compliance certification',
  },
];

async function generateExtension(config: ExtensionConfig) {
  const basePath = path.join(process.cwd(), 'apps', config.name);

  // package.json
  const packageJson = {
    name: config.name,
    version: '1.0.0',
    private: true,
    type: 'module',
    scripts: {
      'build:extension': 'tsx build.ts',
      'lint': 'eslint src --max-warnings 0',
      'check-types': 'tsc --noEmit',
    },
    dependencies: {
      '@repo/chrome-extension-utils': 'workspace:*',
    },
    devDependencies: {
      '@repo/eslint-config': '*',
      '@repo/typescript-config': '*',
      '@types/chrome': '^0.0.276',
      esbuild: '^0.24.0',
      eslint: '^9.39.1',
      tsx: '^4.19.2',
      typescript: '5.9.2',
    },
  };

  await fs.promises.writeFile(path.join(basePath, 'package.json'), JSON.stringify(packageJson, null, 2));

  // build.ts
  const buildTs = `import { buildExtension, copyAssets } from '@repo/chrome-extension-utils/build';

async function build() {
  await buildExtension({
    name: '${config.displayName}',
    version: '1.0.0',
    description: '${config.description}',
    entryPoints: {
      popup: './src/popup.tsx',
      ${config.hostPermissions ? "contentScripts: ['./src/content.ts']," : ''}
    },
    permissions: ${JSON.stringify(config.permissions)},
    ${config.hostPermissions ? `hostPermissions: ${JSON.stringify(config.hostPermissions)},` : ''}
    icons: {
      '16': 'icons/icon-16.png',
      '48': 'icons/icon-48.png',
      '128': 'icons/icon-128.png',
    },
  });
  await copyAssets('./public', './dist');
}

build().catch(console.error);
`;

  await fs.promises.writeFile(path.join(basePath, 'build.ts'), buildTs);

  // tsconfig.json
  const tsconfig = {
    extends: '@repo/typescript-config/base.json',
    compilerOptions: {
      types: ['chrome'],
      lib: ['ES2020', 'DOM'],
      jsx: 'react-jsx',
      jsxImportSource: 'react',
    },
    include: ['src/**/*', 'build.ts'],
    exclude: ['node_modules', 'dist'],
  };

  await fs.promises.writeFile(path.join(basePath, 'tsconfig.json'), JSON.stringify(tsconfig, null, 2));

  // popup.tsx
  const popupTsx = `import React from 'react';
import { createRoot } from 'react-dom/client';

function Popup() {
  return (
    <div style={{ width: '320px', padding: '20px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <h1 style={{ margin: '0 0 8px 0', fontSize: '20px', fontWeight: 'bold' }}>
        ${config.emoji} ${config.displayName}
      </h1>
      <p style={{ margin: '0 0 20px 0', fontSize: '14px', color: '#666' }}>
        ${config.description}
      </p>

      <div style={{ background: '#f8fafc', borderRadius: '8px', padding: '16px' }}>
        <div style={{ fontSize: '13px', color: '#334155', marginBottom: '12px' }}>
          <strong>Status:</strong> Active
        </div>
        <div style={{ fontSize: '12px', color: '#64748b' }}>
          This extension is running and ready to help you!
        </div>
      </div>

      <div style={{ marginTop: '20px', padding: '16px', background: '#eff6ff', borderRadius: '8px', fontSize: '12px', color: '#1e40af' }}>
        <strong>💎 ${config.monetizable}</strong>
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('root')!);
root.render(<Popup />);
`;

  await fs.promises.writeFile(path.join(basePath, 'src', 'popup.tsx'), popupTsx);

  // popup.html
  const popupHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${config.displayName}</title>
  <style>
    body { margin: 0; padding: 0; min-width: 320px; }
  </style>
</head>
<body>
  <div id="root"></div>
  <script src="popup.js"></script>
</body>
</html>
`;

  await fs.promises.writeFile(path.join(basePath, 'public', 'popup.html'), popupHtml);

  // content.ts (if needed)
  if (config.hostPermissions) {
    const contentTs = `// Content script for ${config.displayName}
console.log('${config.displayName} content script loaded');

// Add your content script logic here
`;
    await fs.promises.writeFile(path.join(basePath, 'src', 'content.ts'), contentTs);
  }

  console.log(`✓ Generated ${config.name}`);
}

async function main() {
  for (const config of extensions) {
    await generateExtension(config);
  }
  console.log(`\n✓ Generated ${extensions.length} extensions!`);
}

main().catch(console.error);
