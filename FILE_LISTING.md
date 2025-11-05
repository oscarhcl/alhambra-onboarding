# Alhambra Bank & Trust Digital Onboarding System
## Complete File Listing

This document lists all files included in the `alhambra-digital-onboarding.zip` package.

---

## 📦 Package Contents

### Root Files

```
alhambra-digital-onboarding.zip
├── INSTALLATION_GUIDE.md      # Detailed setup instructions
├── QUICK_START.sh             # Automated installation script
└── alhambra-onboarding/       # Main application directory
```

---

## 🗂️ Application Directory Structure

### Configuration Files

```
alhambra-onboarding/
├── package.json               # Dependencies and npm scripts
├── pnpm-lock.yaml            # Locked dependency versions
├── vite.config.js            # Vite build configuration
├── index.html                # HTML entry point
├── README.md                 # Project documentation
└── system-architecture.md    # Technical architecture
```

### Source Code (`src/`)

```
src/
├── main.jsx                  # Application entry point
├── App.jsx                   # Main application component (2,500+ lines)
├── App.css                   # Application styles
├── index.css                 # Global styles
├── translations.js           # Multilingual support (4 languages)
│
├── auth/                     # Authentication module
│   └── cognito.jsx          # AWS Cognito integration
│
├── components/              # React components
│   ├── Login.jsx           # Customer login component
│   ├── BiometricVerification.jsx  # Facial recognition
│   ├── AgentAssistant.jsx  # Live support chat
│   │
│   └── ui/                 # UI component library
│       ├── accordion.jsx
│       ├── alert.jsx
│       ├── alert-dialog.jsx
│       ├── aspect-ratio.jsx
│       ├── avatar.jsx
│       ├── badge.jsx
│       ├── breadcrumb.jsx
│       ├── button.jsx
│       ├── calendar.jsx
│       ├── card.jsx
│       ├── carousel.jsx
│       ├── chart.jsx
│       ├── checkbox.jsx
│       ├── collapsible.jsx
│       ├── command.jsx
│       ├── context-menu.jsx
│       ├── dialog.jsx
│       ├── drawer.jsx
│       ├── dropdown-menu.jsx
│       ├── form.jsx
│       ├── hover-card.jsx
│       ├── input.jsx
│       ├── input-otp.jsx
│       ├── label.jsx
│       ├── menubar.jsx
│       ├── navigation-menu.jsx
│       ├── pagination.jsx
│       ├── popover.jsx
│       ├── progress.jsx
│       ├── radio-group.jsx
│       ├── resizable.jsx
│       ├── scroll-area.jsx
│       ├── select.jsx
│       ├── separator.jsx
│       ├── sheet.jsx
│       ├── sidebar.jsx
│       ├── skeleton.jsx
│       ├── slider.jsx
│       ├── sonner.jsx
│       ├── switch.jsx
│       ├── table.jsx
│       ├── tabs.jsx
│       ├── textarea.jsx
│       ├── toggle.jsx
│       ├── toggle-group.jsx
│       └── tooltip.jsx
│
├── hooks/                   # Custom React hooks
│   └── use-mobile.js       # Mobile device detection
│
└── lib/                    # Utility libraries
    └── utils.js            # Helper functions
```

### Public Assets (`public/`)

```
public/
└── favicon.ico             # Alhambra Bank favicon
```

---

## 📊 File Statistics

### Total Files by Type

- **JavaScript/JSX**: 60+ files
- **CSS**: 3 files
- **Markdown**: 3 files
- **Configuration**: 4 files
- **HTML**: 1 file
- **Shell Script**: 1 file

### Lines of Code

- **Main Application (App.jsx)**: ~2,500 lines
- **Translations**: ~800 lines (4 languages)
- **UI Components**: ~3,000 lines total
- **Authentication**: ~200 lines
- **Total Project**: ~10,000+ lines of code

---

## 🎯 Key Files to Review

### Essential Files

1. **INSTALLATION_GUIDE.md** - Start here for setup instructions
2. **README.md** - Project overview and features
3. **src/App.jsx** - Main application logic
4. **src/translations.js** - Multilingual content
5. **package.json** - Dependencies and scripts

### Feature-Specific Files

| Feature | File Location |
|---------|---------------|
| Customer Login | `src/components/Login.jsx` |
| Biometric Verification | `src/components/BiometricVerification.jsx` |
| Agent Assistant | `src/components/AgentAssistant.jsx` |
| AWS Cognito Auth | `src/auth/cognito.jsx` |
| Multilingual Support | `src/translations.js` |
| Styling | `src/App.css` |

---

## 📥 Download Instructions

### What You Need to Download

**Single File**: `alhambra-digital-onboarding.zip` (100 KB compressed)

This ZIP file contains everything you need to run the application.

### After Download

1. Extract the ZIP file
2. Follow the `INSTALLATION_GUIDE.md`
3. Or run the `QUICK_START.sh` script for automated setup

---

## 🔧 Dependencies (Installed via pnpm)

The `package.json` includes these key dependencies:

### Core Dependencies
- **react** (^18.3.1) - UI framework
- **react-dom** (^18.3.1) - React DOM rendering
- **react-router-dom** (^6.x) - Routing

### UI & Styling
- **tailwindcss** (^3.x) - Utility-first CSS
- **@tailwindcss/vite** - Tailwind Vite plugin
- **lucide-react** - Icon library
- **framer-motion** - Animations

### Form & Data
- **react-hook-form** - Form handling
- **zod** - Schema validation
- **date-fns** - Date utilities

### Charts & Visualization
- **recharts** - Chart library
- **d3** - Data visualization

### UI Components
- **@radix-ui/react-*** - Accessible UI primitives
- **cmdk** - Command palette
- **sonner** - Toast notifications
- **vaul** - Drawer component

### Development
- **vite** (^6.0.1) - Build tool
- **@vitejs/plugin-react** - React plugin for Vite
- **eslint** - Code linting

---

## 🌐 Live Demo

A live version of the application is deployed at:
**https://alhambra-ywz9ae.manus.space/**

You can test all features before downloading and setting up locally.

---

## 📞 Support

If you need help with any files or have questions:

- Review the `INSTALLATION_GUIDE.md` for detailed setup steps
- Check the `README.md` for feature documentation
- Refer to `system-architecture.md` for technical details

---

## ✅ Verification Checklist

After extracting the ZIP file, verify you have:

- [ ] `package.json` file exists
- [ ] `src/` directory with all components
- [ ] `public/` directory with assets
- [ ] `index.html` in root
- [ ] `vite.config.js` configuration file
- [ ] Documentation files (README.md, etc.)

If any files are missing, re-extract the ZIP file.

---

**Last Updated**: November 3, 2025  
**Version**: 1.0.0  
**Package Size**: 100 KB (compressed)

---
