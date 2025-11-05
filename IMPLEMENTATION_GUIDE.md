# Comprehensive Implementation Guide: Multilingual Onboarding Workflow Integration

## Document Purpose

This document provides detailed instructions for integrating the Alhambra Bank & Trust multilingual customer onboarding workflow (supporting Individual, Corporate, and Credit Card account types) into an existing core website. The guide is designed to be used by AI agents or development teams to implement this system within a larger codebase.

**Last Updated:** 2024  
**Version:** 1.0  
**Target Framework:** React 18+ with modern tooling

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [System Architecture Overview](#system-architecture-overview)
3. [Account Types Implementation](#account-types-implementation)
4. [Workflow Steps Detailed Breakdown](#workflow-steps-detailed-breakdown)
5. [Component Structure and Dependencies](#component-structure-and-dependencies)
6. [Integration Points](#integration-points)
7. [State Management Strategy](#state-management-strategy)
8. [Multilingual Implementation](#multilingual-implementation)
9. [Accessibility Requirements](#accessibility-requirements)
10. [API Integration Specifications](#api-integration-specifications)
11. [Styling and Theming](#styling-and-theming)
12. [Step-by-Step Implementation Guide](#step-by-step-implementation-guide)
13. [Testing Strategy](#testing-strategy)
14. [Deployment Considerations](#deployment-considerations)
15. [Troubleshooting and Common Issues](#troubleshooting-and-common-issues)

---

## Executive Summary

### Overview

The onboarding workflow is a **5-step process** that guides users through:
1. **Language Selection & Account Type Selection** (Individual, Corporate, or Credit Card)
2. **Personal Information Collection**
3. **Document Upload** (with camera capture support)
4. **Identity Verification** (Video + Biometric)
5. **Review & Signature**

### Key Features

- **Multilingual Support**: English, Spanish, Chinese, Arabic (with RTL support)
- **Three Account Types**: Individual, Corporate, Credit Card
- **Session Persistence**: Auto-save with localStorage
- **Document Upload**: File upload + camera capture
- **Biometric Verification**: Face recognition and liveness detection
- **AI Assistant**: Real-time chat support
- **Video Verification**: Live agent connection
- **Accessibility**: WCAG 2.1 AA compliant
- **Responsive Design**: Mobile-first approach

### Technology Stack

- **Frontend**: React 18+, Vite, Tailwind CSS
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **State Management**: React Hooks + Context API
- **Authentication**: AWS Cognito (simulated in demo)
- **Internationalization**: Custom translation system

---

## System Architecture Overview

### Component Hierarchy

```
App / Main Website
└── OnboardingWorkflow (Main Container)
    ├── Header (Language selector, Login, Navigation)
    ├── Progress Indicator (Step tracker)
    ├── Step Components
    │   ├── LanguageAccountStep (Step 1)
    │   ├── PersonalInfoStep (Step 2)
    │   ├── DocumentUploadStep (Step 3)
    │   ├── VerificationStep (Step 4)
    │   └── ReviewSignStep (Step 5)
    ├── Modal Components
    │   ├── Login Modal
    │   ├── BiometricVerification
    │   └── AgentAssistant
    └── Help & Support Components
        ├── Help Panel
        ├── Communication Hub
        └── Accessibility Panel
```

### Data Flow

```
User Input → State Update → Validation → Auto-save → Step Navigation → API Call (if needed)
```

### Key State Objects

```javascript
{
  currentStep: 1-5,
  selectedLanguage: 'en' | 'es' | 'zh' | 'ar',
  selectedAccountType: 'individual' | 'corporate' | 'creditCard',
  formData: {
    // Personal information fields
    firstName: string,
    lastName: string,
    dateOfBirth: string,
    email: string,
    phone: string,
    addressLine1: string,
    city: string,
    state: string,
    postalCode: string,
    nationality: string,
    idNumber: string,
    occupation?: string,
    employer?: string,
    // ... more fields
  },
  skippedFields: Set<string>,
  uploadedDocuments: {
    government_id?: DocumentObject,
    proof_of_address?: DocumentObject,
    business_license?: DocumentObject, // Only for corporate
    income_proof?: DocumentObject
  },
  biometricVerified: boolean,
  sessionId: string,
  lastSaved: Date
}
```

---

## Account Types Implementation

### Individual Account

**Purpose**: Personal banking and wealth management for individuals and families

**Features**:
- Private Banking
- Investment Portfolio
- Wealth Management
- Personal Advisory

**Required Documents**:
- Government-issued ID (required)
- Proof of Address (required)
- Income Proof (optional)

**Form Fields**: All standard personal information fields

**Implementation**:
```javascript
const individualAccountConfig = {
  id: 'individual',
  icon: User,
  titleKey: 'accountTypes.individual.title',
  descriptionKey: 'accountTypes.individual.description',
  features: ['Private Banking', 'Investment Portfolio', 'Wealth Management', 'Personal Advisory'],
  requiredDocuments: ['government_id', 'proof_of_address'],
  optionalDocuments: ['income_proof']
};
```

### Corporate Account

**Purpose**: Business banking and corporate finance solutions

**Features**:
- Business Banking
- Corporate Finance
- Trade Services
- Treasury Management

**Required Documents**:
- Government-issued ID (required)
- Proof of Address (required)
- Business License (required - additional to individual)
- Income Proof (optional)

**Form Fields**: 
- Standard personal information fields
- Additional business information fields (if needed)

**Implementation**:
```javascript
const corporateAccountConfig = {
  id: 'corporate',
  icon: Building,
  titleKey: 'accountTypes.corporate.title',
  descriptionKey: 'accountTypes.corporate.description',
  features: ['Business Banking', 'Corporate Finance', 'Trade Services', 'Treasury Management'],
  requiredDocuments: ['government_id', 'proof_of_address', 'business_license'],
  optionalDocuments: ['income_proof']
};
```

### Credit Card Application

**Purpose**: Premium credit card applications with exclusive benefits

**Features**:
- Premium Benefits
- Global Acceptance
- Concierge Service
- Rewards Program

**Required Documents**:
- Government-issued ID (required)
- Proof of Address (required)
- Income Proof (required - different from other account types)

**Form Fields**: All standard personal information fields

**Implementation**:
```javascript
const creditCardConfig = {
  id: 'creditCard',
  icon: CreditCard,
  titleKey: 'accountTypes.creditCard.title',
  descriptionKey: 'accountTypes.creditCard.description',
  features: ['Premium Benefits', 'Global Acceptance', 'Concierge Service', 'Rewards Program'],
  requiredDocuments: ['government_id', 'proof_of_address', 'income_proof'],
  optionalDocuments: []
};
```

---

## Workflow Steps Detailed Breakdown

### Step 1: Language Selection & Account Type Selection

**Purpose**: Allow users to select their preferred language and account type

**Components**:
- Language selector dropdown
- Account type cards (3 cards: Individual, Corporate, Credit Card)
- Continue button

**State Management**:
```javascript
const [selectedLanguage, setSelectedLanguage] = useState('en');
const [selectedAccountType, setSelectedAccountType] = useState('');
```

**Validation**:
- Account type must be selected before proceeding
- Language defaults to browser language or 'en'

**User Actions**:
1. User selects language (optional, defaults to 'en')
2. User clicks on one of three account type cards
3. User clicks "Continue" button

**Implementation Notes**:
- Account type selection should highlight the selected card
- Language change should immediately update all UI text
- RTL support should be applied when Arabic is selected

### Step 2: Personal Information Collection

**Purpose**: Collect user's personal and contact information

**Form Fields** (16 total):

**Required Fields**:
- First Name (text)
- Last Name (text)
- Date of Birth (date)
- Email (email)
- Phone (tel)
- Address Line 1 (text)
- City (text)
- State (text)
- Postal Code (text)
- Nationality (select dropdown)
- ID Number (text)

**Optional Fields** (can be skipped):
- Middle Name (text)
- Alternative Phone (tel)
- Address Line 2 (text)
- Occupation (text)
- Employer (text)

**Features**:
- Skip functionality for optional fields
- Field validation (email format, phone format, etc.)
- Auto-save on field change
- Show skipped fields with option to unskip

**Implementation**:
```javascript
const personalInfoFields = [
  { name: 'firstName', required: true, type: 'text' },
  { name: 'lastName', required: true, type: 'text' },
  { name: 'middleName', required: false, type: 'text' },
  { name: 'dateOfBirth', required: true, type: 'date' },
  { name: 'email', required: true, type: 'email' },
  { name: 'phone', required: true, type: 'tel' },
  { name: 'alternativePhone', required: false, type: 'tel' },
  { name: 'addressLine1', required: true, type: 'text' },
  { name: 'addressLine2', required: false, type: 'text' },
  { name: 'city', required: true, type: 'text' },
  { name: 'state', required: true, type: 'text' },
  { name: 'postalCode', required: true, type: 'text' },
  { name: 'nationality', required: true, type: 'select' },
  { name: 'idNumber', required: true, type: 'text' },
  { name: 'occupation', required: false, type: 'text' },
  { name: 'employer', required: false, type: 'text' }
];
```

### Step 3: Document Upload

**Purpose**: Collect required documents for verification

**Document Types**:
1. **Government ID** (required for all)
   - Accepts: Driver's License, Passport, National ID
   - Formats: JPG, PNG, PDF
   - Max size: 10MB

2. **Proof of Address** (required for all)
   - Accepts: Utility bill, Bank statement, Government letter
   - Formats: JPG, PNG, PDF
   - Max size: 10MB

3. **Business License** (required for Corporate only)
   - Formats: JPG, PNG, PDF
   - Max size: 10MB

4. **Income Proof** (required for Credit Card, optional for others)
   - Accepts: Pay stub, Tax return, Bank statement
   - Formats: JPG, PNG, PDF
   - Max size: 10MB

**Upload Methods**:
1. **File Upload**: Traditional file picker
2. **Camera Capture**: Direct camera access for document capture

**Features**:
- Progress indicator during upload
- Document preview after upload
- Document verification status
- Delete and replace functionality
- Upload validation (file type, size)

**Implementation**:
```javascript
const handleFileUpload = async (file, documentType) => {
  // Validation
  if (file.size > 10 * 1024 * 1024) {
    // Show error: File too large
    return;
  }
  
  const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
  if (!allowedTypes.includes(file.type)) {
    // Show error: Invalid file type
    return;
  }
  
  // Upload with progress
  // Store in uploadedDocuments state
  // Call API to upload to backend
};
```

### Step 4: Verification

**Purpose**: Verify user identity through multiple methods

**Verification Methods**:

1. **Video Verification** (Optional)
   - Connect to live agent
   - Video call interface
   - Agent guides through verification

2. **Biometric Verification** (Required)
   - Face capture
   - Liveness detection
   - Face matching with ID document
   - Returns: livenessScore, faceMatchScore

**Biometric Flow**:
```
Instructions → Camera Access → Capture → Processing → Complete/Error
```

**Implementation**:
```javascript
const biometricSteps = {
  instructions: 'Show instructions',
  capture: 'Access camera and capture',
  processing: 'Process biometric data',
  complete: 'Show success with scores',
  error: 'Show error and retry option'
};
```

**Scoring**:
- Liveness Score: 0.0 - 1.0 (must be > 0.8)
- Face Match Score: 0.0 - 1.0 (must be > 0.8)
- Both scores must meet threshold to proceed

### Step 5: Review & Sign

**Purpose**: Review all information and submit application

**Components**:
- Summary of all entered information
- List of uploaded documents
- Terms and conditions checkbox
- Digital signature (if required)
- Submit button
- Print/download forms option

**Review Sections**:
1. Personal Details (all form fields)
2. Account Details (account type, documents count)
3. Terms & Conditions acceptance

**Actions**:
- Submit application
- Print forms
- Go back to edit

**Implementation**:
```javascript
const handleSubmit = async () => {
  // Validate all required fields
  // Validate required documents
  // Validate terms acceptance
  // Call API to submit application
  // Show success message
  // Redirect or show confirmation
};
```

---

## Component Structure and Dependencies

### Required Dependencies

```json
{
  "dependencies": {
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "@radix-ui/react-accordion": "^1.2.10",
    "@radix-ui/react-alert-dialog": "^1.1.13",
    "@radix-ui/react-dialog": "^1.1.13",
    "@radix-ui/react-progress": "^1.1.6",
    "@radix-ui/react-select": "^2.2.4",
    "lucide-react": "^0.510.0",
    "tailwindcss": "^4.1.7",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "tailwind-merge": "^3.3.0"
  }
}
```

### Component Files Structure

```
src/
├── components/
│   ├── OnboardingWorkflow.jsx          # Main container component
│   ├── Login.jsx                        # Login modal component
│   ├── BiometricVerification.jsx        # Biometric verification component
│   ├── AgentAssistant.jsx               # AI assistant chat component
│   └── ui/                              # Reusable UI components
│       ├── button.jsx
│       ├── card.jsx
│       ├── progress.jsx
│       ├── alert.jsx
│       ├── badge.jsx
│       └── ... (other shadcn/ui components)
├── auth/
│   └── cognito.jsx                      # Authentication context/hook
├── translations.js                       # Translation system
├── App.css                               # Global styles
└── lib/
    └── utils.js                          # Utility functions
```

### Key Components Breakdown

#### OnboardingWorkflow.jsx

**Props**:
```javascript
{
  initialAccountType?: 'individual' | 'corporate' | 'creditCard',
  initialLanguage?: 'en' | 'es' | 'zh' | 'ar',
  onComplete?: () => void,
  onBack?: () => void
}
```

**State**:
- Step management
- Form data
- Document uploads
- Session management
- UI state (modals, notifications)

**Key Methods**:
- `handleNextStep()` - Navigate to next step
- `handlePreviousStep()` - Navigate to previous step
- `handleAccountTypeSelect()` - Select account type
- `handleFieldChange()` - Update form field
- `handleFileUpload()` - Upload document
- `handleSkipField()` - Skip optional field
- `handleBiometricComplete()` - Handle biometric verification result

#### BiometricVerification.jsx

**Props**:
```javascript
{
  onComplete: (result) => void,
  onCancel: () => void,
  selectedLanguage: string
}
```

**Result Object**:
```javascript
{
  livenessScore: number,      // 0.0 - 1.0
  faceMatchScore: number,     // 0.0 - 1.0
  timestamp: string,           // ISO date string
  verified: boolean           // true if both scores > 0.8
}
```

**States**:
- `instructions` - Show instructions
- `capture` - Camera capture mode
- `processing` - Processing biometric data
- `complete` - Verification successful
- `error` - Verification failed

#### AgentAssistant.jsx

**Props**:
```javascript
{
  onClose: () => void,
  selectedLanguage: string,
  currentStep: number
}
```

**Features**:
- Real-time chat interface
- Context-aware responses based on current step
- Voice input support (simulated)
- Video call initiation
- Message history

#### Login.jsx

**Props**:
```javascript
{
  onClose: (success: boolean) => void,
  selectedLanguage: string
}
```

**Authentication States**:
- `SIGNED_OUT` - Sign in form
- `FORGOT_PASSWORD` - Password reset form
- `SIGNED_IN` - User authenticated

---

## Integration Points

### 1. Website Integration

**Entry Point**: The onboarding workflow should be integrated as a route or modal in your main website.

**Option A: Route-based Integration**
```javascript
// In your router (React Router example)
<Route path="/onboarding" element={<OnboardingWorkflow />} />
<Route path="/onboarding/:accountType" element={<OnboardingWorkflow initialAccountType={accountType} />} />
```

**Option B: Modal Integration**
```javascript
// In your main website component
const [showOnboarding, setShowOnboarding] = useState(false);

// Trigger button
<Button onClick={() => setShowOnboarding(true)}>
  Open Account
</Button>

// Modal wrapper
{showOnboarding && (
  <Modal>
    <OnboardingWorkflow 
      onBack={() => setShowOnboarding(false)}
      onComplete={() => {
        setShowOnboarding(false);
        // Handle completion
      }}
    />
  </Modal>
)}
```

### 2. API Integration Points

**Session Management API**:
```javascript
// Save session
POST /api/onboarding/sessions
Body: {
  sessionId: string,
  currentStep: number,
  formData: object,
  uploadedDocuments: object
}

// Restore session
GET /api/onboarding/sessions/:sessionId
Response: {
  sessionId: string,
  currentStep: number,
  formData: object,
  uploadedDocuments: object,
  lastSaved: string
}
```

**Document Upload API**:
```javascript
// Upload document
POST /api/onboarding/documents
Headers: {
  'Content-Type': 'multipart/form-data'
}
Body: FormData {
  file: File,
  documentType: string,
  sessionId: string
}
Response: {
  documentId: string,
  url: string,
  verified: boolean,
  status: 'uploaded' | 'verified' | 'rejected'
}
```

**Biometric Verification API**:
```javascript
// Submit biometric data
POST /api/onboarding/biometric
Body: {
  sessionId: string,
  imageData: string, // base64 encoded
  documentImageId: string // ID document reference
}
Response: {
  livenessScore: number,
  faceMatchScore: number,
  verified: boolean
}
```

**Application Submission API**:
```javascript
// Submit final application
POST /api/onboarding/submit
Body: {
  sessionId: string,
  formData: object,
  uploadedDocuments: object[],
  biometricVerification: object
}
Response: {
  applicationId: string,
  status: 'submitted' | 'pending' | 'approved' | 'rejected',
  nextSteps: string[]
}
```

### 3. Authentication Integration

**Current Implementation**: Uses a simulated Cognito authentication.

**For Production**: Replace with actual AWS Cognito or your authentication system.

```javascript
// Replace in auth/cognito.jsx
import { Auth } from 'aws-amplify';

// Replace signIn function
const signIn = async (username, password) => {
  try {
    const user = await Auth.signIn(username, password);
    return { success: true, user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
```

### 4. Backend Integration

**Required Backend Endpoints**:

1. **Session Management**
   - Create/Update session
   - Retrieve session
   - Delete session

2. **Document Management**
   - Upload document
   - Verify document
   - Delete document
   - Get document status

3. **Biometric Processing**
   - Process biometric data
   - Compare faces
   - Liveness detection

4. **Application Processing**
   - Submit application
   - Get application status
   - Update application

5. **Notification Service**
   - Send email notifications
   - Send SMS notifications
   - Push notifications

---

## State Management Strategy

### Local State (Component Level)

**Use Cases**:
- Form input values
- UI state (modals, dropdowns)
- Temporary calculations
- Component-specific data

**Implementation**:
```javascript
const [formData, setFormData] = useState({});
const [showModal, setShowModal] = useState(false);
```

### Context API (Global State)

**Use Cases**:
- Authentication state
- Language preference
- User session
- Theme/accessibility settings

**Implementation**:
```javascript
// Create context
const OnboardingContext = createContext();

// Provider component
export const OnboardingProvider = ({ children }) => {
  const [sessionId, setSessionId] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  
  return (
    <OnboardingContext.Provider value={{ sessionId, selectedLanguage }}>
      {children}
    </OnboardingContext.Provider>
  );
};
```

### LocalStorage (Persistence)

**Use Cases**:
- Session data persistence
- Form data auto-save
- User preferences
- Draft applications

**Implementation**:
```javascript
// Save to localStorage
useEffect(() => {
  const sessionData = {
    sessionId,
    currentStep,
    formData,
    uploadedDocuments
  };
  localStorage.setItem('onboarding_session', JSON.stringify(sessionData));
}, [sessionId, currentStep, formData, uploadedDocuments]);

// Restore from localStorage
useEffect(() => {
  const savedSession = localStorage.getItem('onboarding_session');
  if (savedSession) {
    const sessionData = JSON.parse(savedSession);
    // Restore state
  }
}, []);
```

### Session Management

**Session ID Format**: `ALH_{timestamp}_{random}`

**Session Data Structure**:
```javascript
{
  sessionId: string,
  currentStep: number,
  language: string,
  accountType: string,
  formData: object,
  skippedFields: string[],
  uploadedDocuments: object,
  lastSaved: string // ISO date string
}
```

**Auto-save Strategy**:
- Save on every field change (debounced)
- Save on step navigation
- Save on document upload
- Save on session restore

---

## Multilingual Implementation

### Translation System Architecture

**File Structure**:
```
translations.js
├── translations (object)
│   ├── en (English translations)
│   ├── es (Spanish translations)
│   ├── zh (Chinese translations)
│   └── ar (Arabic translations)
├── languageConfig (object)
│   ├── en: { name, flag, dir }
│   ├── es: { name, flag, dir }
│   ├── zh: { name, flag, dir }
│   └── ar: { name, flag, dir }
└── t() function (translation function)
```

### Translation Function

```javascript
// Usage
t('welcome.title', {}, selectedLanguage)
t('personalInfo.fields.firstName', {}, selectedLanguage)
t('stepOf', { current: 2, total: 5 }, selectedLanguage)

// Function implementation
export const t = (key, params = {}, lang = 'en') => {
  const keys = key.split('.');
  let value = translations[lang];
  
  for (const k of keys) {
    if (value && value[k] !== undefined) {
      value = value[k];
    } else {
      // Fallback to English
      return fallbackToEnglish(key);
    }
  }
  
  // Replace parameters
  if (typeof value === 'string') {
    let result = value;
    for (const [param, paramValue] of Object.entries(params)) {
      result = result.replace(`{${param}}`, paramValue);
    }
    return result;
  }
  
  return key;
};
```

### RTL Support

**Arabic Language Support**:
```javascript
// Set document direction
document.documentElement.dir = languageConfig[language].dir; // 'rtl' for Arabic

// CSS for RTL
[dir="rtl"] {
  text-align: right;
}

[dir="rtl"] .help-button {
  left: 2rem;
  right: auto;
}
```

### Adding New Languages

1. **Add language config**:
```javascript
export const languageConfig = {
  // ... existing languages
  fr: { name: 'Français', flag: '🇫🇷', dir: 'ltr' }
};
```

2. **Add translations object**:
```javascript
export const translations = {
  // ... existing translations
  fr: {
    appTitle: '...',
    welcome: { ... },
    // ... all translation keys
  }
};
```

3. **Update language selector** (automatically picks up new language)

---

## Accessibility Requirements

### WCAG 2.1 AA Compliance

#### Visual Accessibility

**High Contrast Mode**:
```css
@media (prefers-contrast: high) {
  :root {
    --border: #000000;
    --ring: #000000;
  }
}
```

**Font Size Adjustment**:
```javascript
root.style.fontSize = fontSize === 'large' ? '1.2em' : 
                     fontSize === 'small' ? '0.9em' : '1em';
```

**Dark Mode**:
```javascript
root.classList.add('dark');
```

#### Keyboard Navigation

**Required**:
- All interactive elements must be keyboard accessible
- Tab order should be logical
- Focus indicators must be visible
- Skip links for main content

**Implementation**:
```javascript
// Skip link
<a href="#main-content" className="skip-link">
  Skip to main content
</a>

// Focus management
useEffect(() => {
  // Focus first element when step changes
  const firstInput = document.querySelector('input, button, select');
  firstInput?.focus();
}, [currentStep]);
```

#### Screen Reader Support

**ARIA Labels**:
```javascript
<button
  aria-label={t('help.needHelp', {}, selectedLanguage)}
  aria-describedby="help-description"
>
  <HelpCircle />
</button>
```

**Semantic HTML**:
- Use proper heading hierarchy (h1, h2, h3)
- Use semantic HTML elements (nav, main, section, article)
- Use form labels properly

#### Motor Accessibility

**Click Targets**: Minimum 44x44px

**Touch Targets**: Minimum 48x48px for mobile

---

## API Integration Specifications

### Base URL Configuration

```javascript
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://api.example.com';
```

### Authentication Headers

```javascript
const getAuthHeaders = () => {
  const token = localStorage.getItem('auth_token');
  return {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  };
};
```

### Error Handling

```javascript
const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error
    switch (error.response.status) {
      case 400:
        return 'Invalid request. Please check your input.';
      case 401:
        return 'Authentication required. Please log in.';
      case 403:
        return 'You do not have permission to perform this action.';
      case 404:
        return 'Resource not found.';
      case 500:
        return 'Server error. Please try again later.';
      default:
        return 'An error occurred. Please try again.';
    }
  } else if (error.request) {
    // Request made but no response
    return 'Network error. Please check your connection.';
  } else {
    // Error in request setup
    return 'An unexpected error occurred.';
  }
};
```

### API Service Structure

```javascript
// services/api.js
export const apiService = {
  // Session management
  async saveSession(sessionData) {
    const response = await fetch(`${API_BASE_URL}/api/onboarding/sessions`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(sessionData)
    });
    return response.json();
  },
  
  async getSession(sessionId) {
    const response = await fetch(`${API_BASE_URL}/api/onboarding/sessions/${sessionId}`, {
      headers: getAuthHeaders()
    });
    return response.json();
  },
  
  // Document upload
  async uploadDocument(file, documentType, sessionId) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('documentType', documentType);
    formData.append('sessionId', sessionId);
    
    const response = await fetch(`${API_BASE_URL}/api/onboarding/documents`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('auth_token')}`
      },
      body: formData
    });
    return response.json();
  },
  
  // Biometric verification
  async verifyBiometric(imageData, documentImageId, sessionId) {
    const response = await fetch(`${API_BASE_URL}/api/onboarding/biometric`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        imageData,
        documentImageId,
        sessionId
      })
    });
    return response.json();
  },
  
  // Submit application
  async submitApplication(applicationData) {
    const response = await fetch(`${API_BASE_URL}/api/onboarding/submit`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(applicationData)
    });
    return response.json();
  }
};
```

---

## Styling and Theming

### Color Scheme

**Alhambra Bank Colors**:
```css
:root {
  --alhambra-red: #DC143C;           /* Primary */
  --alhambra-maroon: #8B1538;         /* Secondary */
  --alhambra-light-salmon: #FFE4E1;  /* Background */
  --alhambra-salmon: #FA8072;         /* Accent */
  --alhambra-dark-red: #B22222;       /* Dark variant */
  --alhambra-light-red: #FF6B6B;      /* Hover states */
}
```

### Customization

**To match your brand colors**:

1. Update CSS variables in `App.css`:
```css
:root {
  --alhambra-red: #YOUR_PRIMARY_COLOR;
  --alhambra-maroon: #YOUR_SECONDARY_COLOR;
  /* ... */
}
```

2. Update Tailwind config (if using Tailwind):
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#DC143C',
        secondary: '#8B1538',
        // ...
      }
    }
  }
};
```

### Responsive Design

**Breakpoints**:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

**Implementation**:
```css
@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .account-type-grid {
    grid-template-columns: 1fr;
  }
}
```

---

## Step-by-Step Implementation Guide

### Phase 1: Setup and Installation

1. **Install Dependencies**
```bash
npm install react react-dom
npm install @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-dialog @radix-ui/react-progress @radix-ui/react-select
npm install lucide-react tailwindcss class-variance-authority clsx tailwind-merge
```

2. **Copy Component Files**
   - Copy `OnboardingWorkflow.jsx` to your components folder
   - Copy `Login.jsx`, `BiometricVerification.jsx`, `AgentAssistant.jsx`
   - Copy UI components from `components/ui/` folder
   - Copy `translations.js` to your source folder
   - Copy `auth/cognito.jsx` (or integrate with your auth system)

3. **Copy Styles**
   - Copy `App.css` styles to your global CSS file
   - Ensure Tailwind CSS is configured

4. **Update Imports**
   - Update all `@/components/...` imports to match your project structure
   - Update relative imports as needed

### Phase 2: Integration

1. **Add Route or Modal**
   - Integrate `OnboardingWorkflow` component into your routing system
   - Or create a modal wrapper if using modal approach

2. **Connect Authentication**
   - Replace simulated Cognito auth with your authentication system
   - Update `auth/cognito.jsx` to use your auth provider

3. **Connect APIs**
   - Create API service file
   - Replace localStorage session management with API calls
   - Connect document upload to your backend
   - Connect biometric verification to your backend

4. **Update Translations**
   - Review all translations
   - Update brand-specific text
   - Add any missing translations

### Phase 3: Customization

1. **Branding**
   - Update colors in CSS
   - Update logos and branding elements
   - Update company name in translations

2. **Account Types**
   - Customize account type descriptions
   - Add/remove account types if needed
   - Update required documents per account type

3. **Form Fields**
   - Add/remove form fields as needed
   - Update validation rules
   - Customize field labels and placeholders

4. **Workflow Steps**
   - Add/remove steps if needed
   - Customize step order
   - Add conditional step logic

### Phase 4: Testing

1. **Unit Tests**
   - Test individual components
   - Test form validation
   - Test translation function

2. **Integration Tests**
   - Test complete workflow flow
   - Test API integration
   - Test session persistence

3. **Accessibility Tests**
   - Test with screen readers
   - Test keyboard navigation
   - Test with accessibility tools (WAVE, axe DevTools)

4. **Browser Testing**
   - Test on Chrome, Firefox, Safari, Edge
   - Test on mobile devices
   - Test RTL support (Arabic)

### Phase 5: Deployment

1. **Environment Configuration**
   - Set up environment variables
   - Configure API endpoints
   - Set up authentication

2. **Build Process**
   - Configure build pipeline
   - Optimize bundle size
   - Set up code splitting

3. **Monitoring**
   - Set up error tracking
   - Set up analytics
   - Set up performance monitoring

---

## Testing Strategy

### Unit Testing

**Component Tests**:
```javascript
import { render, screen } from '@testing-library/react';
import OnboardingWorkflow from './OnboardingWorkflow';

test('renders language selector', () => {
  render(<OnboardingWorkflow />);
  const languageSelector = screen.getByRole('combobox', { name: /language/i });
  expect(languageSelector).toBeInTheDocument();
});
```

**Form Validation Tests**:
```javascript
test('validates required fields', () => {
  const { getByLabelText, getByText } = render(<OnboardingWorkflow />);
  const submitButton = getByText('Continue');
  fireEvent.click(submitButton);
  expect(getByText(/required/i)).toBeInTheDocument();
});
```

### Integration Testing

**Workflow Flow Test**:
```javascript
test('completes full onboarding workflow', async () => {
  render(<OnboardingWorkflow />);
  
  // Step 1: Select account type
  const individualCard = screen.getByText(/individual/i);
  fireEvent.click(individualCard);
  fireEvent.click(screen.getByText('Continue'));
  
  // Step 2: Fill form
  fireEvent.change(screen.getByLabelText(/first name/i), {
    target: { value: 'John' }
  });
  // ... fill other fields
  
  // Continue through all steps
  // Verify final submission
});
```

### E2E Testing

**Playwright Example**:
```javascript
test('user completes onboarding', async ({ page }) => {
  await page.goto('/onboarding');
  
  // Select account type
  await page.click('text=Individual Account');
  await page.click('text=Continue');
  
  // Fill form
  await page.fill('input[name="firstName"]', 'John');
  // ... fill other fields
  
  // Upload documents
  await page.setInputFiles('input[type="file"]', 'path/to/document.pdf');
  
  // Complete verification
  // Submit application
  
  await expect(page.locator('text=Application Submitted')).toBeVisible();
});
```

---

## Deployment Considerations

### Environment Variables

```env
REACT_APP_API_BASE_URL=https://api.example.com
REACT_APP_COGNITO_USER_POOL_ID=us-east-1_xxxxx
REACT_APP_COGNITO_CLIENT_ID=xxxxxxxxxxxxx
REACT_APP_ENVIRONMENT=production
```

### Build Optimization

**Code Splitting**:
```javascript
// Lazy load components
const OnboardingWorkflow = lazy(() => import('./components/OnboardingWorkflow'));

// In route
<Suspense fallback={<Loading />}>
  <OnboardingWorkflow />
</Suspense>
```

**Bundle Analysis**:
- Use webpack-bundle-analyzer to identify large dependencies
- Lazy load heavy components
- Optimize images and assets

### Performance

**Optimizations**:
- Implement virtual scrolling for long lists
- Debounce auto-save functionality
- Optimize re-renders with React.memo
- Use useMemo for expensive calculations

---

## Troubleshooting and Common Issues

### Issue: Translations not loading

**Solution**:
- Check that `translations.js` is imported correctly
- Verify language code matches exactly ('en', 'es', 'zh', 'ar')
- Check that translation keys exist in all languages

### Issue: Session not persisting

**Solution**:
- Check localStorage is enabled
- Verify session data structure matches expected format
- Check for errors in console when saving/loading

### Issue: Documents not uploading

**Solution**:
- Verify file size is under 10MB
- Check file type is allowed (JPG, PNG, PDF)
- Verify API endpoint is correct
- Check network tab for API errors

### Issue: Biometric verification not working

**Solution**:
- Check camera permissions are granted
- Verify browser supports getUserMedia API
- Check biometric API endpoint is configured
- Verify image data format (base64)

### Issue: RTL layout broken

**Solution**:
- Verify `dir="rtl"` is set on document root
- Check CSS has RTL-specific styles
- Verify text alignment is correct
- Test with actual Arabic content

---

## Additional Resources

### Code Examples

**Custom Account Type**:
```javascript
const customAccountType = {
  id: 'savings',
  icon: PiggyBank,
  titleKey: 'accountTypes.savings.title',
  descriptionKey: 'accountTypes.savings.description',
  features: ['High Interest', 'Easy Access', 'No Fees'],
  requiredDocuments: ['government_id', 'proof_of_address']
};
```

**Custom Form Field**:
```javascript
const customField = {
  name: 'taxId',
  required: true,
  type: 'text',
  label: 'Tax ID',
  placeholder: 'Enter your tax ID',
  validation: (value) => {
    // Custom validation logic
    return /^\d{2}-\d{7}$/.test(value);
  }
};
```

### Best Practices

1. **Always validate on both client and server**
2. **Provide clear error messages**
3. **Auto-save frequently but don't block UI**
4. **Show progress indicators for long operations**
5. **Handle network errors gracefully**
6. **Test with real data in staging**
7. **Monitor performance metrics**
8. **Keep translations updated**

---

## Conclusion

This implementation guide provides comprehensive instructions for integrating the multilingual onboarding workflow into your existing website. Follow the phases sequentially, test thoroughly, and customize to match your brand and requirements.

For questions or issues, refer to the troubleshooting section or review the source code comments for additional context.

**Next Steps**:
1. Review this document thoroughly
2. Set up your development environment
3. Begin Phase 1 implementation
4. Test incrementally as you implement
5. Deploy to staging for full integration testing

---

**Document Version**: 1.0  
**Last Updated**: 2024  
**Maintained By**: Development Team

