# Chrome Extensions Turborepo

A monorepo containing 20 powerful, secure, and monetizable Chrome extensions built with modern web technologies.

## 🚀 Quick Start

```bash
# Install dependencies
yarn install

# Build all extensions
yarn build

# Build a specific extension
cd apps/linkedin-analyzer
yarn build:extension

# Lint all packages
yarn lint

# Type check all packages
yarn check-types
```

## 📦 Project Structure

```
chrome-extensions/
├── apps/                           # Chrome extensions
│   ├── linkedin-analyzer/          # 🎯 LinkedIn Profile Analyzer
│   ├── meeting-cost-calculator/    # 💰 Meeting Cost Calculator
│   ├── email-tracker-detector/     # 🛡️ Email Tracker Detector
│   ├── tab-memory-optimizer/       # ⚡ Tab Memory Optimizer
│   ├── developer-snippets-manager/ # 📝 Developer Snippets Manager
│   ├── focus-mode-plus/            # 🎯 Focus Mode Plus
│   ├── price-history-tracker/      # 💰 Price History Tracker
│   ├── grammar-tone-assistant/     # ✍️ Grammar & Tone Assistant
│   ├── video-speed-controller/     # 🎬 Video Speed Controller Pro
│   ├── dark-mode-enforcer/         # 🌙 Dark Mode Enforcer
│   ├── screenshot-annotator/       # 📸 Screenshot Annotator
│   ├── cookie-consent-handler/     # 🍪 Cookie Consent Auto-Handler
│   ├── reading-time-estimator/     # 📚 Reading Time Estimator
│   ├── clipboard-history-manager/  # 📋 Clipboard History Manager
│   ├── password-strength-analyzer/ # 🔐 Password Strength Analyzer
│   ├── json-xml-formatter/         # 🎨 JSON/XML Formatter
│   ├── social-media-time-tracker/  # ⏱️ Social Media Time Tracker
│   ├── link-previewer/             # 🔗 Link Previewer
│   ├── custom-font-injector/       # 🔤 Custom Font Injector
│   └── web-accessibility-checker/  # ♿ Web Accessibility Checker
├── packages/
│   ├── chrome-extension-utils/     # Shared utilities for Chrome extensions
│   ├── ui/                         # Shared UI components (Radix UI + Tailwind)
│   ├── eslint-config/              # Shared ESLint configuration
│   └── typescript-config/          # Shared TypeScript configuration
└── turbo.json                      # Turborepo configuration
```

## 🎯 Chrome Extensions

### 1. 🎯 LinkedIn Profile Analyzer
**Description:** AI-powered insights on LinkedIn profiles with actionable suggestions for improvement

**Features:**
- Analyzes profile completeness and effectiveness
- Provides personalized improvement suggestions
- Extracts top keywords and skills
- Competitiveness scoring

**Monetization:** Premium features include industry benchmarking, keyword optimization, and A/B testing suggestions

---

### 2. 💰 Meeting Cost Calculator
**Description:** Shows real-time cost of meetings based on attendees and their estimated hourly rates

**Features:**
- Real-time cost calculation
- Automatic attendee detection (Google Meet, Zoom)
- Customizable hourly rates and currency
- Visual cost tracking overlay

**Monetization:** Premium features include individual rates per attendee, department cost allocation, and meeting analytics dashboard

---

### 3. 🛡️ Email Tracker Detector
**Description:** Detects and blocks email tracking pixels to protect your privacy

**Features:**
- Automatic blocking of email tracking pixels
- Real-time tracker count
- Works across all email providers
- Comprehensive tracker database

**Monetization:** Premium features include detailed tracker reports and custom blocking rules

---

### 4. ⚡ Tab Memory Optimizer
**Description:** Intelligent tab suspension to reduce memory usage while preserving content previews

**Features:**
- Automatic tab suspension after inactivity
- Customizable timeout settings
- One-click suspend all tabs
- Memory usage statistics

**Monetization:** Premium features include per-tab rules, whitelist management, and advanced memory analytics

---

### 5. 📝 Developer Snippets Manager
**Description:** Quick access to code snippets across all websites with syntax highlighting

**Monetization:** Cloud sync, team sharing, snippet marketplace

---

### 6. 🎯 Focus Mode Plus
**Description:** Block distracting websites with Pomodoro timer and productivity analytics

**Monetization:** Advanced scheduling, website analytics, goal tracking

---

### 7. 💰 Price History Tracker
**Description:** Track and compare product prices across e-commerce sites with price drop alerts

**Monetization:** Price drop notifications, historical charts, wishlist management

---

### 8. ✍️ Grammar & Tone Assistant
**Description:** AI-powered writing assistant for emails and forms with tone analysis

**Monetization:** Advanced AI models, plagiarism detection, multiple languages

---

### 9. 🎬 Video Speed Controller Pro
**Description:** Advanced playback controls for all video players with keyboard shortcuts

**Monetization:** Per-site preferences, frame-by-frame navigation, video bookmarks

---

### 10. 🌙 Dark Mode Enforcer
**Description:** Force dark mode on any website with customizable themes and color schemes

**Monetization:** Custom theme creator, per-site themes, import/export themes

---

### 11. 📸 Screenshot Annotator
**Description:** Quick screenshot capture with powerful annotation tools and cloud storage

**Monetization:** Cloud storage, team collaboration, video recording

---

### 12. 🍪 Cookie Consent Auto-Handler
**Description:** Automatically handle cookie consent popups based on your preferences

**Monetization:** Advanced rule customization, sync across devices

---

### 13. 📚 Reading Time Estimator
**Description:** Estimate reading time for articles with progress tracker and reading stats

**Monetization:** Reading analytics, speed training, focus mode

---

### 14. 📋 Clipboard History Manager
**Description:** Keep history of copied content with search and organization features

**Monetization:** Unlimited history, cloud sync, advanced search

---

### 15. 🔐 Password Strength Analyzer
**Description:** Real-time password strength checking with breach detection

**Monetization:** Password generator, breach monitoring, secure vault

---

### 16. 🎨 JSON/XML Formatter
**Description:** Beautiful formatting and syntax highlighting for API responses

**Monetization:** Schema validation, diff viewer, export options

---

### 17. ⏱️ Social Media Time Tracker
**Description:** Track time spent on social media with insights and daily limits

**Monetization:** Detailed analytics, productivity reports, family controls

---

### 18. 🔗 Link Previewer
**Description:** Hover over links to see instant previews without clicking

**Monetization:** Advanced preview customization, safety checking

---

### 19. 🔤 Custom Font Injector
**Description:** Replace fonts on websites for better readability and accessibility

**Monetization:** Font library, per-site settings, dyslexia-friendly fonts

---

### 20. ♿ Web Accessibility Checker
**Description:** Quick accessibility audits for web pages with WCAG compliance checking

**Monetization:** Detailed reports, automated fixes, compliance certification

---

## 🛠️ Tech Stack

- **Build System:** Turborepo
- **Package Manager:** Yarn (v4)
- **Language:** TypeScript
- **Bundler:** esbuild
- **UI Framework:** React (for popup interfaces)
- **UI Components:** Radix UI
- **Styling:** Tailwind CSS
- **Manifest:** Chrome Extension Manifest V3

## 🔒 Security Features

All extensions follow security best practices:

- ✅ Content Security Policy (CSP) enforcement
- ✅ XSS prevention with input sanitization
- ✅ Secure message passing between scripts
- ✅ Minimal permissions (principle of least privilege)
- ✅ No external script loading
- ✅ Type-safe TypeScript throughout

## 📚 Shared Utilities

The `@repo/chrome-extension-utils` package provides:

- **Messaging:** Type-safe message passing between content scripts, background scripts, and popups
- **Storage:** Promise-based Chrome storage API wrappers
- **Tabs:** Helper functions for tab management
- **Security:** XSS prevention, URL validation, CSP generation
- **DOM:** Utilities for content script DOM manipulation
- **Build:** Automated build scripts for Chrome extensions

## 🏗️ Building Extensions

Each extension can be built individually:

```bash
cd apps/linkedin-analyzer
yarn build:extension
```

The built extension will be in the `dist/` folder, ready to be loaded into Chrome:

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select the `dist/` folder

## 💰 Monetization Strategy

Each extension includes a clear premium upgrade path:

1. **Freemium Model:** Core features free, advanced features premium
2. **Subscription Tiers:** Monthly or annual subscriptions
3. **Team Plans:** Enterprise features for organizations
4. **One-time Purchases:** Lifetime access options

Premium features are clearly indicated in each extension's popup interface.

## 🚀 Publishing to Chrome Web Store

To publish an extension:

1. Build the extension: `yarn build:extension`
2. Create a ZIP file of the `dist/` folder
3. Go to [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
4. Click "New Item" and upload the ZIP file
5. Fill in store listing details
6. Submit for review

## 🎯 Next Steps

1. **Design Assets:** Create icons for each extension (16x16, 48x48, 128x128)
2. **Testing:** Implement automated testing for each extension
3. **Documentation:** Add detailed user guides for each extension
4. **Localization:** Add multi-language support
5. **Backend Services:** Build API backends for premium features
6. **Payment Integration:** Integrate Stripe or similar for subscriptions
7. **Analytics:** Add usage tracking and analytics
8. **Marketing:** Create landing pages and marketing materials

## 💡 Tips for Success

1. **Start Small:** Launch with 3-5 extensions first, iterate based on feedback
2. **User Feedback:** Actively collect and respond to user reviews
3. **Regular Updates:** Keep extensions updated with new features and bug fixes
4. **Premium Value:** Ensure premium features provide clear value
5. **SEO:** Optimize store listings with keywords and screenshots
6. **Support:** Provide excellent customer support for premium users

---

**Built with ❤️ using Turborepo and modern web technologies**
