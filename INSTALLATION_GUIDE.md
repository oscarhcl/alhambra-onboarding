# Alhambra Bank & Trust Digital Onboarding System
## Installation and Setup Guide

This guide will help you set up and run the Alhambra Bank & Trust Digital Onboarding System on your local machine.

---

## 📦 What's Included

The `alhambra-digital-onboarding.zip` file contains:

- **Source Code**: Complete React application with all components
- **Authentication**: AWS Cognito integration
- **Biometric Verification**: Facial recognition and liveness detection
- **Agent Assistant**: Live chat and video support
- **Multilingual Support**: English, Spanish, Chinese, Arabic
- **Documentation**: README and system architecture

---

## 🔧 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **pnpm** (v8 or higher) - Install with: `npm install -g pnpm`
- **Git** (optional, for version control)
- **Modern Web Browser** (Chrome, Firefox, Safari, or Edge)

---

## 📥 Installation Steps

### Step 1: Extract the ZIP File

```bash
# Extract the downloaded ZIP file
unzip alhambra-digital-onboarding.zip

# Navigate to the extracted directory
cd alhambra-onboarding
```

### Step 2: Install Dependencies

```bash
# Install all required packages using pnpm
pnpm install
```

This will install:
- React and React DOM
- Vite (build tool)
- Tailwind CSS
- AWS Cognito SDK
- Lucide React (icons)
- All other dependencies

### Step 3: Start the Development Server

```bash
# Start the development server
pnpm run dev
```

The application will start on `http://localhost:5173`

---

## 🚀 Running the Application

### Development Mode

```bash
pnpm run dev
```

- Opens the application at `http://localhost:5173`
- Hot module replacement enabled (changes reflect immediately)
- Development tools and debugging enabled

### Production Build

```bash
# Build for production
pnpm run build

# Preview the production build
pnpm run preview
```

The production build will be created in the `dist/` folder.

---

## 📁 Project Structure

```
alhambra-onboarding/
├── public/                  # Static assets
│   └── favicon.ico
├── src/
│   ├── auth/               # Authentication logic
│   │   └── cognito.jsx     # AWS Cognito integration
│   ├── components/         # React components
│   │   ├── AgentAssistant.jsx
│   │   ├── BiometricVerification.jsx
│   │   ├── Login.jsx
│   │   └── ui/             # UI component library
│   ├── App.jsx             # Main application component
│   ├── App.css             # Application styles
│   ├── translations.js     # Multilingual support
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles
├── index.html              # HTML template
├── package.json            # Dependencies and scripts
├── vite.config.js          # Vite configuration
├── README.md               # Project documentation
└── system-architecture.md  # System architecture details
```

---

## 🌐 Accessing the Application

Once the development server is running:

1. Open your browser and navigate to `http://localhost:5173`
2. You'll see the Alhambra Bank & Trust Digital Onboarding homepage
3. Select your preferred language (English, Spanish, Chinese, or Arabic)
4. Choose an account type to begin the onboarding process

---

## ✨ Key Features to Test

### 1. Language Switching
- Click the language selector in the top-right corner
- Switch between English, Spanish, Chinese, and Arabic
- Notice the RTL (right-to-left) layout for Arabic

### 2. Customer Login
- Click the "Customer Login" button in the header
- Test the login form with AWS Cognito integration
- Try the "Forgot Password" functionality

### 3. Onboarding Workflow
- **Step 1**: Language & Account Selection
- **Step 2**: Personal Information Collection
- **Step 3**: Document Upload (with camera integration)
- **Step 4**: Biometric Verification (facial recognition)
- **Step 5**: Review & Submission (digital signature)

### 4. Accessibility Features
- Click the "Accessibility" button
- Test high contrast mode
- Adjust text size
- Enable screen reader support

### 5. Agent Assistant
- Click "Live Support" to open the agent assistant
- Test the chat functionality
- Try the video call feature
- Use voice assistant

### 6. Device Switching
- Click "Switch Device"
- Scan the QR code with another device
- Continue the application on the new device

---

## 🔐 AWS Cognito Configuration

To enable full authentication functionality, you'll need to configure AWS Cognito:

1. Create an AWS Cognito User Pool
2. Update the configuration in `src/auth/cognito.jsx`:

```javascript
const poolData = {
  UserPoolId: 'YOUR_USER_POOL_ID',
  ClientId: 'YOUR_CLIENT_ID'
};
```

3. Set up the appropriate redirect URLs in your Cognito app client settings

---

## 🎨 Customization

### Branding Colors

The application uses Alhambra Bank's color scheme. To customize:

Edit `src/App.css`:

```css
:root {
  --primary: #8B1538;      /* Maroon */
  --secondary: #DC143C;    /* Crimson */
  --accent: #FFE4E1;       /* Light Salmon */
}
```

### Translations

To add or modify translations, edit `src/translations.js`:

```javascript
export const translations = {
  en: { /* English translations */ },
  es: { /* Spanish translations */ },
  zh: { /* Chinese translations */ },
  ar: { /* Arabic translations */ }
};
```

---

## 🐛 Troubleshooting

### Port Already in Use

If port 5173 is already in use:

```bash
# Use a different port
pnpm run dev -- --port 3000
```

### Dependencies Installation Issues

```bash
# Clear pnpm cache
pnpm store prune

# Remove node_modules and reinstall
rm -rf node_modules
pnpm install
```

### Build Errors

```bash
# Clean build artifacts
rm -rf dist

# Rebuild
pnpm run build
```

---

## 📱 Testing on Mobile Devices

### Local Network Testing

1. Find your computer's IP address:
   - **Windows**: `ipconfig`
   - **Mac/Linux**: `ifconfig` or `ip addr`

2. Start the dev server with host flag:
   ```bash
   pnpm run dev -- --host
   ```

3. Access from mobile device:
   ```
   http://YOUR_IP_ADDRESS:5173
   ```

---

## 🚢 Deployment

### Deploy to Production

The application is ready for deployment to:

- **Vercel**: `vercel deploy`
- **Netlify**: `netlify deploy`
- **AWS Amplify**: Connect your Git repository
- **Custom Server**: Upload the `dist/` folder

### Environment Variables

Create a `.env` file for production:

```env
VITE_COGNITO_USER_POOL_ID=your_pool_id
VITE_COGNITO_CLIENT_ID=your_client_id
VITE_API_ENDPOINT=your_api_endpoint
```

---

## 📞 Support

For technical support or questions:

- **Email**: support@alhambratrust.com
- **Documentation**: See `README.md` and `system-architecture.md`
- **Live Demo**: https://alhambra-ywz9ae.manus.space/

---

## 📄 License

© 2025 Alhambra Bank & Trust. All rights reserved.

---

## 🎯 Next Steps

1. Review the `README.md` for detailed feature documentation
2. Check `system-architecture.md` for technical architecture details
3. Explore the source code in the `src/` directory
4. Test all features in the application
5. Customize branding and content as needed
6. Deploy to your production environment

---

**Congratulations!** You now have the Alhambra Bank & Trust Digital Onboarding System running locally. Enjoy exploring all the features!
