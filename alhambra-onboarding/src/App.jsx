import React, { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  User, Building, CreditCard, Upload, Video, FileText, CheckCircle, 
  HelpCircle, MessageCircle, Phone, QrCode, Camera, Mic, MicOff, 
  VideoOff, X, SkipForward, RotateCcw, Save, Globe, FileImage, 
  FileCheck, Smartphone, MessageSquare, Send, Users, Paperclip, 
  Download, Eye, Trash2, RefreshCw, AlertCircle, CheckCircle2,
  Calendar, Mail, Facebook, Twitter, Instagram, Linkedin, Youtube,
  Accessibility, Volume2, VolumeX, Sun, Moon, Type, Contrast
} from 'lucide-react'
import { t, languageConfig } from './translations'
import './App.css'

// Import new components
import Login from './components/Login'
import BiometricVerification from './components/BiometricVerification'
import AgentAssistant from './components/AgentAssistant'
import { useCognitoAuth, AUTH_STATES } from './auth/cognito'

function App() {
  // State Management
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  const [selectedAccountType, setSelectedAccountType] = useState('')
  const [formData, setFormData] = useState({})
  const [skippedFields, setSkippedFields] = useState(new Set())
  const [showHelp, setShowHelp] = useState(false)
  const [showVideoCall, setShowVideoCall] = useState(false)
  const [showQRCode, setShowQRCode] = useState(false)
  const [showAccessibility, setShowAccessibility] = useState(false)
  const [aiVoiceActive, setAiVoiceActive] = useState(false)
  const [sessionId, setSessionId] = useState(null)
  const [lastSaved, setLastSaved] = useState(null)
  const [uploadedDocuments, setUploadedDocuments] = useState({})
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState({})
  const [notifications, setNotifications] = useState([])
  const [showCommunicationHub, setShowCommunicationHub] = useState(false)
  const [accessibilitySettings, setAccessibilitySettings] = useState({
    highContrast: false,
    darkMode: false,
    fontSize: 'normal',
    soundEffects: true,
    screenReader: false
  })
  
  // New state for authentication and new features
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showBiometricVerification, setShowBiometricVerification] = useState(false)
  const [biometricVerified, setBiometricVerified] = useState(false)
  const [showAgentAssistant, setShowAgentAssistant] = useState(false)
  const { authState, user, signIn, signOut } = useCognitoAuth()

  const fileInputRefs = useRef({})
  const totalSteps = 5
  const progress = (currentStep / totalSteps) * 100

  // Session Management
  useEffect(() => {
    const newSessionId = `ALH_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    setSessionId(newSessionId)
    
    const existingSession = localStorage.getItem('alhambra_onboarding_session')
    if (existingSession) {
      try {
        const sessionData = JSON.parse(existingSession)
        setCurrentStep(sessionData.currentStep || 1)
        setSelectedLanguage(sessionData.language || 'en')
        setSelectedAccountType(sessionData.accountType || '')
        setFormData(sessionData.formData || {})
        setSkippedFields(new Set(sessionData.skippedFields || []))
        setUploadedDocuments(sessionData.uploadedDocuments || {})
        addNotification(t('session.sessionRestored', {}, selectedLanguage), 'success')
      } catch (error) {
        console.error('Error restoring session:', error)
        addNotification('Error restoring session', 'error')
      }
    }
    
    // Show agent assistant after a delay
    setTimeout(() => {
      setShowAgentAssistant(true);
    }, 5000);
  }, [])

  // Auto-save functionality
  useEffect(() => {
    if (sessionId) {
      const sessionData = {
        sessionId, currentStep, language: selectedLanguage,
        accountType: selectedAccountType, formData,
        skippedFields: Array.from(skippedFields),
        uploadedDocuments, lastSaved: new Date().toISOString()
      }
      localStorage.setItem('alhambra_onboarding_session', JSON.stringify(sessionData))
      setLastSaved(new Date())
    }
  }, [sessionId, currentStep, selectedLanguage, selectedAccountType, formData, skippedFields, uploadedDocuments])

  // Apply accessibility settings
  useEffect(() => {
    const root = document.documentElement
    
    if (accessibilitySettings.highContrast) {
      root.classList.add('high-contrast')
    } else {
      root.classList.remove('high-contrast')
    }
    
    if (accessibilitySettings.darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    
    root.style.fontSize = accessibilitySettings.fontSize === 'large' ? '1.2em' : 
                         accessibilitySettings.fontSize === 'small' ? '0.9em' : '1em'
  }, [accessibilitySettings])

  // Notification System
  const addNotification = (message, type = 'info') => {
    const id = Date.now()
    setNotifications(prev => [...prev, { id, message, type }])
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 5000)
  }

  // Event Handlers
  const handleLanguageChange = (language) => {
    setSelectedLanguage(language)
    document.documentElement.dir = languageConfig[language].dir
    document.documentElement.lang = language
    addNotification(t('notifications.languageChanged', {}, language) || `Language changed to ${languageConfig[language].name}`, 'success')
  }

  const handleAccountTypeSelect = (accountType) => {
    setSelectedAccountType(accountType)
    addNotification(t('accountTypes.' + accountType + '.title', {}, selectedLanguage) + ' selected', 'success')
  }

  const handleFieldChange = (fieldName, value) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }))
    if (value && skippedFields.has(fieldName)) {
      setSkippedFields(prev => {
        const newSet = new Set(prev)
        newSet.delete(fieldName)
        return newSet
      })
    }
  }

  const handleSkipField = (fieldName) => {
    setSkippedFields(prev => new Set([...prev, fieldName]))
    addNotification(t('session.fieldSkipped', {}, selectedLanguage), 'info')
  }

  const handleUnskipField = (fieldName) => {
    setSkippedFields(prev => {
      const newSet = new Set(prev)
      newSet.delete(fieldName)
      return newSet
    })
  }

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      // If moving to verification step, check if biometric verification is needed
      if (currentStep === 3 && !biometricVerified) {
        setShowBiometricVerification(true);
        return;
      }
      
      setCurrentStep(currentStep + 1)
      addNotification(`${t('actions.next', {}, selectedLanguage)} - ${t('stepOf', { current: currentStep + 1, total: totalSteps }, selectedLanguage)}`, 'success')
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleStartFresh = () => {
    if (confirm('Are you sure you want to start fresh? All progress will be lost.')) {
      localStorage.removeItem('alhambra_onboarding_session')
      setCurrentStep(1)
      setSelectedAccountType('')
      setFormData({})
      setSkippedFields(new Set())
      setUploadedDocuments({})
      setSelectedLanguage('en')
      document.documentElement.dir = 'ltr'
      addNotification('Started fresh session', 'success')
    }
  }

  const handleSaveAndExit = () => {
    addNotification(t('session.autoSaved', {}, selectedLanguage), 'success')
    // In a real application, this would redirect to a "resume later" page
  }

  // Document Upload Functions
  const handleFileUpload = async (file, documentType) => {
    if (!file) {
      addNotification('No file selected', 'error')
      return
    }
    
    if (file.size > 10 * 1024 * 1024) {
      addNotification('File size must be less than 10MB', 'error')
      return
    }
    
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf']
    if (!allowedTypes.includes(file.type)) {
      addNotification('Only JPG, PNG, and PDF files are allowed', 'error')
      return
    }

    setIsUploading(true)
    setUploadProgress(prev => ({ ...prev, [documentType]: 0 }))
    
    try {
      // Simulate upload progress
      for (let progress = 0; progress <= 100; progress += 10) {
        setUploadProgress(prev => ({ ...prev, [documentType]: progress }))
        await new Promise(resolve => setTimeout(resolve, 100))
      }
      
      const documentData = {
        id: `doc_${Date.now()}`,
        name: file.name,
        type: documentType,
        size: file.size,
        uploadedAt: new Date().toISOString(),
        status: 'uploaded',
        url: URL.createObjectURL(file),
        verified: Math.random() > 0.2 // Simulate verification
      }
      
      setUploadedDocuments(prev => ({
        ...prev,
        [documentType]: documentData
      }))
      
      addNotification(t('notifications.uploadSuccess', {}, selectedLanguage), 'success')
      
    } catch (error) {
      console.error('Upload error:', error)
      addNotification(t('notifications.uploadError', {}, selectedLanguage), 'error')
    } finally {
      setIsUploading(false)
      setUploadProgress(prev => ({ ...prev, [documentType]: 0 }))
    }
  }

  const handleCameraCapture = async (documentType) => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        addNotification('Camera not available on this device', 'error')
        return
      }

      addNotification('Requesting camera access...', 'info')
      
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 1920 },
          height: { ideal: 1080 }
        } 
      })
      
      // Create camera interface
      const modal = document.createElement('div')
      modal.className = 'video-call-overlay'
      modal.innerHTML = `
        <div class="video-container">
          <video autoplay playsinline style="width: 100%; max-width: 400px; border-radius: 8px;"></video>
          <div style="margin-top: 20px; display: flex; gap: 10px; justify-content: center;">
            <button id="captureBtn" class="btn-primary">📸 ${t('actions.takePhoto', {}, selectedLanguage)}</button>
            <button id="cancelBtn" style="background: #6c757d; color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer;">❌ ${t('actions.close', {}, selectedLanguage)}</button>
          </div>
        </div>
      `
      
      document.body.appendChild(modal)
      const video = modal.querySelector('video')
      video.srcObject = stream
      
      const cleanup = () => {
        stream.getTracks().forEach(track => track.stop())
        document.body.removeChild(modal)
      }
      
      modal.querySelector('#captureBtn').onclick = () => {
        const canvas = document.createElement('canvas')
        const context = canvas.getContext('2d')
        canvas.width = video.videoWidth
        canvas.height = video.videoHeight
        context.drawImage(video, 0, 0)
        
        canvas.toBlob(async (blob) => {
          const file = new File([blob], `${documentType}_${Date.now()}.jpg`, {
            type: 'image/jpeg'
          })
          
          cleanup()
          await handleFileUpload(file, documentType)
        }, 'image/jpeg', 0.8)
      }
      
      modal.querySelector('#cancelBtn').onclick = cleanup
      
      addNotification('Camera ready! Position your document and capture.', 'success')
      
    } catch (error) {
      console.error('Camera error:', error)
      addNotification('Camera access denied or not available', 'error')
    }
  }

  const handleDocumentDelete = (documentType) => {
    if (confirm('Are you sure you want to delete this document?')) {
      setUploadedDocuments(prev => {
        const newDocs = { ...prev }
        delete newDocs[documentType]
        return newDocs
      })
      addNotification('Document deleted', 'info')
    }
  }

  // Communication Functions
  const handleCommunication = (type, contact) => {
    const actions = {
      call: () => {
        window.open(`tel:${contact}`, '_self')
        addNotification(`Calling ${contact}...`, 'info')
      },
      whatsapp: () => {
        const message = encodeURIComponent(`Hello, I need help with my Alhambra Bank account opening. Session ID: ${sessionId}`)
        window.open(`https://wa.me/${contact.replace(/[^0-9]/g, '')}?text=${message}`, '_blank')
        addNotification('Opening WhatsApp...', 'info')
      },
      sms: () => {
        const message = encodeURIComponent(`Hello, I need help with my Alhambra Bank account opening. Session ID: ${sessionId}`)
        window.open(`sms:${contact}?body=${message}`, '_self')
        addNotification('Opening SMS...', 'info')
      },
      telegram: () => {
        window.open(`https://t.me/${contact}`, '_blank')
        addNotification('Opening Telegram...', 'info')
      },
      wechat: () => {
        addNotification(`WeChat ID: ${contact} - Please search and add this contact`, 'info')
        navigator.clipboard?.writeText(contact)
      },
      email: () => {
        const subject = encodeURIComponent('Alhambra Bank Account Opening Support')
        const body = encodeURIComponent(`Hello,\n\nI need assistance with my account opening process.\nSession ID: ${sessionId}\n\nThank you.`)
        window.open(`mailto:${contact}?subject=${subject}&body=${body}`, '_self')
        addNotification('Opening email client...', 'info')
      },
      schedule: () => {
        addNotification('Scheduling feature would open calendar booking system', 'info')
      }
    }
    
    if (actions[type]) {
      actions[type]()
    }
  }

  // AI and Video Functions
  const toggleAiVoice = () => {
    setAiVoiceActive(!aiVoiceActive)
    if (!aiVoiceActive) {
      addNotification(t('aiAssistant.active', {}, selectedLanguage), 'success')
      setTimeout(() => {
        addNotification(t('aiAssistant.speakNow', {}, selectedLanguage), 'info')
      }, 1000)
    } else {
      addNotification('AI Voice Assistant deactivated', 'info')
    }
  }

  const startVideoCall = () => {
    setShowVideoCall(true)
    addNotification(t('aiAssistant.connecting', {}, selectedLanguage), 'info')
    setTimeout(() => {
      addNotification('Agent connected! You can now start your verification.', 'success')
    }, 3000)
  }

  const endVideoCall = () => {
    setShowVideoCall(false)
    addNotification('Video call ended', 'info')
  }

  const generateQRCode = () => {
    setShowQRCode(true)
    addNotification('QR Code generated for device switching', 'success')
  }

  const toggleAccessibility = () => {
    setShowAccessibility(!showAccessibility)
  }

  const updateAccessibilitySetting = (setting, value) => {
    setAccessibilitySettings(prev => ({
      ...prev,
      [setting]: value
    }))
  }
  
  // New handlers for authentication and new features
  const handleLoginClick = () => {
    setShowLoginModal(true);
  }
  
  const handleLoginClose = (success) => {
    setShowLoginModal(false);
    if (success) {
      addNotification(t('login.loginSuccess', {}, selectedLanguage), 'success');
    }
  }
  
  const handleBiometricComplete = (result) => {
    setShowBiometricVerification(false);
    if (result && result.verified) {
      setBiometricVerified(true);
      addNotification(t('biometrics.verificationComplete', {}, selectedLanguage), 'success');
      // Proceed to next step after successful verification
      setCurrentStep(currentStep + 1);
    }
  }
  
  const handleBiometricCancel = () => {
    setShowBiometricVerification(false);
    addNotification(t('biometrics.verificationFailed', {}, selectedLanguage), 'error');
  }
  
  const toggleAgentAssistant = () => {
    setShowAgentAssistant(!showAgentAssistant);
  }

  // Configuration Data
  const accountTypes = [
    {
      id: 'individual',
      icon: User,
      titleKey: 'accountTypes.individual.title',
      descriptionKey: 'accountTypes.individual.description',
      features: ['Private Banking', 'Investment Portfolio', 'Wealth Management', 'Personal Advisory']
    },
    {
      id: 'corporate',
      icon: Building,
      titleKey: 'accountTypes.corporate.title',
      descriptionKey: 'accountTypes.corporate.description',
      features: ['Business Banking', 'Corporate Finance', 'Trade Services', 'Treasury Management']
    },
    {
      id: 'creditCard',
      icon: CreditCard,
      titleKey: 'accountTypes.creditCard.title',
      descriptionKey: 'accountTypes.creditCard.description',
      features: ['Premium Benefits', 'Global Acceptance', 'Concierge Service', 'Rewards Program']
    }
  ]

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
  ]

  const communicationOptions = [
    { 
      type: 'call', 
      icon: Phone, 
      label: t('communication.call', {}, selectedLanguage), 
      contact: '+1-800-ALHAMBRA',
      color: 'bg-green-500 hover:bg-green-600'
    },
    { 
      type: 'whatsapp', 
      icon: MessageCircle, 
      label: 'WhatsApp', 
      contact: '+1-800-555-1234',
      color: 'bg-green-600 hover:bg-green-700'
    },
    { 
      type: 'telegram', 
      icon: Send, 
      label: 'Telegram', 
      contact: '@AlhambraSupport',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    { 
      type: 'wechat', 
      icon: MessageSquare, 
      label: 'WeChat', 
      contact: 'AlhambraBank',
      color: 'bg-green-700 hover:bg-green-800'
    },
    { 
      type: 'sms', 
      icon: MessageSquare, 
      label: 'SMS', 
      contact: '+1-800-555-5678',
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    { 
      type: 'email', 
      icon: Mail, 
      label: 'Email', 
      contact: 'support@alhambrabank.com',
      color: 'bg-red-500 hover:bg-red-600'
    }
  ]

  const socialMediaLinks = [
    { type: 'facebook', icon: Facebook, url: 'https://facebook.com/alhambrabank', color: 'bg-blue-600' },
    { type: 'twitter', icon: Twitter, url: 'https://twitter.com/alhambrabank', color: 'bg-blue-400' },
    { type: 'instagram', icon: Instagram, url: 'https://instagram.com/alhambrabank', color: 'bg-pink-600' },
    { type: 'linkedin', icon: Linkedin, url: 'https://linkedin.com/company/alhambrabank', color: 'bg-blue-700' },
    { type: 'youtube', icon: Youtube, url: 'https://youtube.com/alhambrabank', color: 'bg-red-600' }
  ]

  // Step Indicators
  const renderStepIndicators = () => (
    <div className="step-indicators">
      {[1, 2, 3, 4, 5].map(step => (
        <div key={step} className="step-indicator">
          <div className={`step-circle ${currentStep === step ? 'active' : currentStep > step ? 'completed' : ''}`}>
            {currentStep > step ? <CheckCircle size={16} /> : step}
          </div>
          <div className="text-sm font-medium text-center">
            {t(`steps.${['languageAccount', 'personalInfo', 'documentUpload', 'verification', 'reviewSign'][step - 1]}`, {}, selectedLanguage)}
          </div>
        </div>
      ))}
    </div>
  )

  const renderDocumentUploadCard = (documentType, titleKey, descriptionKey, required = true) => {
    const uploadedDoc = uploadedDocuments[documentType]
    const isUploading = uploadProgress[documentType] > 0
    
    return (
      <Card key={documentType} className="document-upload-card">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-primary flex items-center gap-2">
              <FileText size={20} />
              {t(titleKey, {}, selectedLanguage)}
              {required && <span className="text-red-500">*</span>}
            </h4>
            {uploadedDoc && (
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <FileCheck size={14} className="mr-1" />
                {uploadedDoc.verified ? 'Verified' : 'Uploaded'}
              </Badge>
            )}
          </div>
          
          <p className="text-sm text-muted-foreground mb-4">{t(descriptionKey, {}, selectedLanguage)}</p>
          
          {uploadedDoc ? (
            <div className="uploaded-document">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3">
                  <FileImage size={24} className="text-green-600" />
                  <div>
                    <p className="font-medium text-green-800">{uploadedDoc.name}</p>
                    <p className="text-sm text-green-600">
                      {(uploadedDoc.size / 1024 / 1024).toFixed(2)} MB • {new Date(uploadedDoc.uploadedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => window.open(uploadedDoc.url, '_blank')}
                  >
                    <Eye size={14} />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDocumentDelete(documentType)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="document-upload-area">
              {isUploading ? (
                <div className="text-center">
                  <RefreshCw className="animate-spin mx-auto mb-4 text-primary" size={48} />
                  <p className="font-medium mb-2">Uploading document...</p>
                  <Progress value={uploadProgress[documentType]} className="w-full" />
                </div>
              ) : (
                <>
                  <Upload className="document-upload-icon mx-auto mb-4" size={48} />
                  <p className="font-medium mb-4">{t('actions.upload', {}, selectedLanguage)} {t(titleKey, {}, selectedLanguage)}</p>
                  <div className="flex gap-2 justify-center flex-wrap">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        const input = document.createElement('input')
                        input.type = 'file'
                        input.accept = 'image/*,.pdf'
                        input.onchange = (e) => {
                          const file = e.target.files[0]
                          if (file) handleFileUpload(file, documentType)
                        }
                        input.click()
                      }}
                    >
                      <Paperclip size={16} className="mr-2" />
                      {t('actions.chooseFile', {}, selectedLanguage)}
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleCameraCapture(documentType)}
                    >
                      <Camera size={16} className="mr-2" />
                      {t('actions.takePhoto', {}, selectedLanguage)}
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Supported formats: JPG, PNG, PDF (Max 10MB)
                  </p>
                </>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    )
  }

  const renderCommunicationOptions = () => (
    <div className="communication-options">
      <h4 className="font-semibold mb-4 text-primary">
        {t('help.contactUs', {}, selectedLanguage)}
      </h4>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
        {communicationOptions.map((option) => (
          <Button
            key={option.type}
            onClick={() => handleCommunication(option.type, option.contact)}
            className={`${option.color} text-white flex items-center gap-2 p-3 h-auto flex-col`}
            variant="default"
          >
            <option.icon size={20} />
            <span className="text-sm font-medium">{option.label}</span>
            <span className="text-xs opacity-90">{option.contact}</span>
          </Button>
        ))}
      </div>
      
      <div className="border-t pt-4">
        <h5 className="font-medium mb-2 text-sm">Follow us on social media:</h5>
        <div className="flex gap-2 justify-center">
          {socialMediaLinks.map((social) => (
            <Button
              key={social.type}
              onClick={() => window.open(social.url, '_blank')}
              className={`${social.color} text-white p-2`}
              size="sm"
            >
              <social.icon size={16} />
            </Button>
          ))}
        </div>
      </div>
      
      <div className="mt-4 text-center">
        <Button
          onClick={() => handleCommunication('schedule', '')}
          className="btn-primary"
        >
          <Calendar size={16} className="mr-2" />
          {t('help.scheduleCall', {}, selectedLanguage)}
        </Button>
      </div>
    </div>
  )

  // Step Render Functions
  const renderLanguageAccountStep = () => (
    <div className="form-section fade-in">
      <CardHeader>
        <CardTitle className="alhambra-text-gradient text-3xl font-bold">
          {t('welcome.title', {}, selectedLanguage)}
        </CardTitle>
        <p className="text-lg text-muted-foreground">
          {t('welcome.subtitle', {}, selectedLanguage)}
        </p>
      </CardHeader>
      <CardContent>
        <h3 className="text-xl font-semibold mb-6 text-primary">
          {t('welcome.selectAccountType', {}, selectedLanguage)}
        </h3>
        
        <div className="account-type-grid">
          {accountTypes.map((type) => (
            <div
              key={type.id}
              className={`account-type-card ${selectedAccountType === type.id ? 'selected' : ''}`}
              onClick={() => handleAccountTypeSelect(type.id)}
            >
              <type.icon className="account-type-icon" size={64} />
              <h4 className="account-type-title">
                {t(type.titleKey, {}, selectedLanguage)}
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                {t(type.descriptionKey, {}, selectedLanguage)}
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                {type.features.map((feature, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {feature}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

        <Button 
          onClick={handleNextStep}
          disabled={!selectedAccountType}
          className="btn-primary w-full mt-6"
        >
          {t('actions.continue', {}, selectedLanguage)}
        </Button>
      </CardContent>
    </div>
  )

  const renderPersonalInfoStep = () => (
    <div className="form-section fade-in">
      <CardHeader>
        <CardTitle className="alhambra-text-gradient text-2xl font-bold">
          {t('personalInfo.title', {}, selectedLanguage)}
        </CardTitle>
        <p className="text-muted-foreground">
          {t('personalInfo.subtitle', {}, selectedLanguage)}
        </p>
        <Alert className="mt-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {t('personalInfo.skipInfo', {}, selectedLanguage)}
          </AlertDescription>
        </Alert>
      </CardHeader>
      <CardContent>
        <div className="form-grid">
          {personalInfoFields.map((field) => (
            <div key={field.name} className="form-field">
              <label htmlFor={field.name} className="block text-sm font-medium text-gray-700 mb-1">
                {t(`personalInfo.fields.${field.name}`, {}, selectedLanguage)}
                {field.required && <span className="text-red-500 ml-1">*</span>}
              </label>
              
              {!skippedFields.has(field.name) ? (
                <div className="relative">
                  {field.type === 'select' && field.name === 'nationality' ? (
                    <select
                      id={field.name}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleFieldChange(field.name, e.target.value)}
                      className="w-full p-3 border-2 border-salmon rounded-lg focus:border-red focus:outline-none"
                    >
                      <option value="">{t(`personalInfo.placeholders.${field.name}`, {}, selectedLanguage)}</option>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="MX">Mexico</option>
                      <option value="GB">United Kingdom</option>
                      <option value="DE">Germany</option>
                      <option value="FR">France</option>
                      <option value="ES">Spain</option>
                      <option value="IT">Italy</option>
                      <option value="CN">China</option>
                      <option value="JP">Japan</option>
                      <option value="KR">South Korea</option>
                      <option value="IN">India</option>
                      <option value="BR">Brazil</option>
                      <option value="AR">Argentina</option>
                      <option value="AU">Australia</option>
                      <option value="SA">Saudi Arabia</option>
                      <option value="AE">United Arab Emirates</option>
                      <option value="EG">Egypt</option>
                      <option value="ZA">South Africa</option>
                      <option value="OTHER">Other</option>
                    </select>
                  ) : (
                    <input
                      id={field.name}
                      type={field.type}
                      value={formData[field.name] || ''}
                      onChange={(e) => handleFieldChange(field.name, e.target.value)}
                      placeholder={t(`personalInfo.placeholders.${field.name}`, {}, selectedLanguage)}
                      className="w-full p-3 border-2 border-salmon rounded-lg focus:border-red focus:outline-none"
                    />
                  )}
                  {!field.required && (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="absolute right-2 top-2 text-xs"
                      onClick={() => handleSkipField(field.name)}
                    >
                      <SkipForward size={12} className="mr-1" />
                      {t('actions.skip', {}, selectedLanguage)}
                    </Button>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <span className="text-sm text-yellow-800">{t('session.fieldSkipped', {}, selectedLanguage)}</span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleUnskipField(field.name)}
                  >
                    <RotateCcw size={12} className="mr-1" />
                    {t('actions.unskip', {}, selectedLanguage)}
                  </Button>
                </div>
              )}
            </div>
          ))}
        </div>

        {skippedFields.size > 0 && (
          <Alert className="mt-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              {t('personalInfo.skippedSummary', { count: skippedFields.size }, selectedLanguage)}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </div>
  )

  const renderDocumentUploadStep = () => (
    <div className="form-section fade-in">
      <CardHeader>
        <CardTitle className="alhambra-text-gradient text-2xl font-bold">
          {t('documentUpload.title', {}, selectedLanguage)}
        </CardTitle>
        <p className="text-muted-foreground">
          {t('documentUpload.subtitle', {}, selectedLanguage)}
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {renderDocumentUploadCard(
            'government_id',
            'documentUpload.governmentId.title',
            'documentUpload.governmentId.description',
            true
          )}
          
          {renderDocumentUploadCard(
            'proof_of_address',
            'documentUpload.proofOfAddress.title',
            'documentUpload.proofOfAddress.description',
            true
          )}
          
          {selectedAccountType === 'corporate' && renderDocumentUploadCard(
            'business_license',
            'documentUpload.businessLicense.title',
            'documentUpload.businessLicense.description',
            true
          )}
          
          {renderDocumentUploadCard(
            'income_proof',
            'documentUpload.incomeProof.title',
            'documentUpload.incomeProof.description',
            false
          )}
        </div>

        <Alert className="mt-6">
          <FileText className="h-4 w-4" />
          <AlertDescription>
            <strong>{t('documentUpload.requirements.title', {}, selectedLanguage)}:</strong>
            <ul className="mt-2 space-y-1">
              {['Clear and legible images', 'All four corners visible', 'No glare or shadows', 'Original documents only'].map((item, index) => (
                <li key={index} className="text-sm">• {item}</li>
              ))}
            </ul>
          </AlertDescription>
        </Alert>
      </CardContent>
    </div>
  )

  const renderVerificationStep = () => (
    <div className="form-section fade-in">
      <CardHeader>
        <CardTitle className="alhambra-text-gradient text-2xl font-bold">
          {t('verification.title', {}, selectedLanguage)}
        </CardTitle>
        <p className="text-muted-foreground">
          {t('verification.subtitle', {}, selectedLanguage)}
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardContent className="p-6 text-center">
              <Video className="mx-auto mb-4 text-primary" size={64} />
              <h4 className="font-semibold mb-2 text-primary">
                {t('verification.videoVerification.title', {}, selectedLanguage)}
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                {t('verification.videoVerification.description', {}, selectedLanguage)}
              </p>
              <Button onClick={startVideoCall} className="btn-primary">
                <Video size={16} className="mr-2" />
                {t('verification.startVideo', {}, selectedLanguage)}
              </Button>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <QrCode className="mx-auto mb-4 text-primary" size={64} />
              <h4 className="font-semibold mb-2 text-primary">
                {t('verification.idVerification.title', {}, selectedLanguage)}
              </h4>
              <p className="text-sm text-muted-foreground mb-4">
                {t('verification.idVerification.description', {}, selectedLanguage)}
              </p>
              <Button 
                onClick={() => setShowBiometricVerification(true)} 
                className={`btn-primary ${biometricVerified ? 'bg-green-600' : ''}`}
              >
                {biometricVerified ? (
                  <>
                    <CheckCircle size={16} className="mr-2" />
                    {t('biometrics.verificationComplete', {}, selectedLanguage)}
                  </>
                ) : (
                  <>
                    <QrCode size={16} className="mr-2" />
                    {t('biometrics.startCapture', {}, selectedLanguage)}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {t('verification.privacyNote', {}, selectedLanguage)}
          </AlertDescription>
        </Alert>
      </CardContent>
    </div>
  )

  const renderReviewSignStep = () => (
    <div className="form-section fade-in">
      <CardHeader>
        <CardTitle className="alhambra-text-gradient text-2xl font-bold">
          {t('reviewSign.title', {}, selectedLanguage)}
        </CardTitle>
        <p className="text-muted-foreground">
          {t('reviewSign.subtitle', {}, selectedLanguage)}
        </p>
      </CardHeader>
      <CardContent>
        <Card className="mb-6">
          <CardContent className="p-6">
            <h4 className="font-semibold mb-4 text-primary">
              {t('reviewSign.personalDetails', {}, selectedLanguage)}
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {personalInfoFields.map((field) => (
                <div key={field.name} className="mb-2">
                  <p className="text-sm font-medium text-gray-500">
                    {t(`personalInfo.fields.${field.name}`, {}, selectedLanguage)}
                  </p>
                  <p className="font-medium">
                    {formData[field.name] || (
                      <span className="text-yellow-600">
                        {skippedFields.has(field.name) 
                          ? t('reviewSign.skipped', {}, selectedLanguage) 
                          : t('reviewSign.notProvided', {}, selectedLanguage)}
                      </span>
                    )}
                  </p>
                </div>
              ))}
            </div>
            
            <h4 className="font-semibold mb-4 mt-6 text-primary">
              {t('reviewSign.accountDetails', {}, selectedLanguage)}
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="mb-2">
                <p className="text-sm font-medium text-gray-500">
                  {t('reviewSign.accountType', {}, selectedLanguage)}
                </p>
                <p className="font-medium">
                  {t(`accountTypes.${selectedAccountType}.title`, {}, selectedLanguage)}
                </p>
              </div>
              
              <div className="mb-2">
                <p className="text-sm font-medium text-gray-500">
                  {t('reviewSign.documents', {}, selectedLanguage)}
                </p>
                <p className="font-medium">
                  {Object.keys(uploadedDocuments).length} {t('reviewSign.documentsUploaded', {}, selectedLanguage)}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 mb-4">
              <input type="checkbox" id="terms" className="rounded" />
              <label htmlFor="terms" className="text-sm">
                {t('reviewSign.termsAccept', {}, selectedLanguage)}
              </label>
            </div>
            
            <div className="flex gap-4">
              <Button className="btn-primary flex-1">
                <CheckCircle2 size={16} className="mr-2" />
                {t('reviewSign.submit', {}, selectedLanguage)}
              </Button>
              <Button variant="outline" className="flex-1">
                <Download size={16} className="mr-2" />
                {t('reviewSign.printForms', {}, selectedLanguage)}
              </Button>
            </div>
          </CardContent>
        </Card>
      </CardContent>
    </div>
  )

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderLanguageAccountStep()
      case 2: return renderPersonalInfoStep()
      case 3: return renderDocumentUploadStep()
      case 4: return renderVerificationStep()
      case 5: return renderReviewSignStep()
      default: return renderLanguageAccountStep()
    }
  }

  return (
    <div className="min-h-screen" dir={languageConfig[selectedLanguage].dir}>
      {/* Skip to main content for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Header */}
      <header className="header p-6">
        <div className="max-w-6xl mx-auto flex justify-between items-center flex-wrap gap-4">
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <span className="text-red-600 font-bold text-sm">A</span>
            </div>
            {t('appTitle', {}, selectedLanguage)}
          </h1>
          
          <div className="flex items-center gap-4 flex-wrap">
            {/* Customer Login Button */}
            <Button
              onClick={handleLoginClick}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <User size={16} className="mr-2" />
              {authState === AUTH_STATES.SIGNED_IN 
                ? (user?.name || 'Account') 
                : t('customerLogin', {}, selectedLanguage)}
            </Button>
            
            {/* Live Support Button */}
            <Button
              onClick={startVideoCall}
              className="bg-green-600 hover:bg-green-700 text-white pulse-animation"
            >
              <Video size={16} className="mr-2" />
              {t('help.liveSupport', {}, selectedLanguage)}
              <Badge className="ml-2 bg-white text-green-600">24/7</Badge>
            </Button>

            {/* Switch Device Button */}
            <Button
              onClick={generateQRCode}
              variant="secondary"
            >
              <Smartphone size={16} className="mr-2" />
              Switch Device
            </Button>

            {/* Save & Exit Button */}
            <Button
              onClick={handleSaveAndExit}
              className="bg-yellow-500 hover:bg-yellow-600 text-black"
            >
              <Save size={16} className="mr-2" />
              {t('actions.saveAndExit', {}, selectedLanguage)}
            </Button>

            {/* Accessibility Button */}
            <Button
              onClick={toggleAccessibility}
              className="bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Accessibility size={16} className="mr-2" />
              {t('accessibility.title', {}, selectedLanguage)}
            </Button>

            {/* Session Info */}
            {lastSaved && (
              <div className="text-white/80 text-sm">
                {t('lastSaved', {}, selectedLanguage)}: {lastSaved.toLocaleTimeString()}
              </div>
            )}
            
            {/* Language Selector */}
            <select
              value={selectedLanguage}
              onChange={(e) => handleLanguageChange(e.target.value)}
              className="language-selector"
            >
              {Object.entries(languageConfig).map(([code, config]) => (
                <option key={code} value={code}>
                  {config.flag} {config.name}
                </option>
              ))}
            </select>

            {/* AI Voice Assistant */}
            <Button
              onClick={toggleAiVoice}
              variant={aiVoiceActive ? "destructive" : "secondary"}
              size="sm"
            >
              {aiVoiceActive ? <MicOff size={16} /> : <Mic size={16} />}
              {aiVoiceActive ? t('stopAiVoice', {}, selectedLanguage) : t('aiVoiceHelp', {}, selectedLanguage)}
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className="max-w-6xl mx-auto p-6">
        {/* Progress Section */}
        <div className="progress-container">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium">
              {t('stepOf', { current: currentStep, total: totalSteps }, selectedLanguage)}
            </span>
            <span className="text-sm font-medium">
              {t('complete', { percent: Math.round(progress) }, selectedLanguage)}
            </span>
          </div>
          <Progress value={progress} className="mb-4" />
          {renderStepIndicators()}
        </div>

        {/* AI Assistant Panel */}
        {aiVoiceActive && (
          <div className="ai-assistant-panel pulse-animation">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Mic size={20} />
              </div>
              <div>
                <h3 className="font-bold text-lg">
                  {t('aiAssistant.active', {}, selectedLanguage)}
                </h3>
                <p className="text-white/90">
                  {t('aiAssistant.description', {}, selectedLanguage)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step Content */}
        {renderCurrentStep()}

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8">
          <div className="flex gap-2">
            <Button
              onClick={handlePreviousStep}
              disabled={currentStep === 1}
              variant="outline"
            >
              {t('actions.previous', {}, selectedLanguage)}
            </Button>
            <Button
              onClick={handleStartFresh}
              variant="outline"
            >
              <RotateCcw size={16} className="mr-2" />
              {t('actions.startFresh', {}, selectedLanguage)}
            </Button>
          </div>

          <Button
            onClick={handleNextStep}
            disabled={currentStep === totalSteps}
            className="btn-primary"
          >
            {t('actions.next', {}, selectedLanguage)}
          </Button>
        </div>
      </main>

      {/* Help Button */}
      <button
        className="help-button"
        onClick={() => setShowHelp(!showHelp)}
        aria-label={t('help.needHelp', {}, selectedLanguage)}
      >
        <HelpCircle size={24} />
      </button>

      {/* Help Panel */}
      {showHelp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {t('help.needHelp', {}, selectedLanguage)}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowHelp(false)}
                >
                  <X size={16} />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {renderCommunicationOptions()}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Accessibility Panel */}
      {showAccessibility && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {t('accessibility.title', {}, selectedLanguage)}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowAccessibility(false)}
                >
                  <X size={16} />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Button
                  onClick={() => updateAccessibilitySetting('highContrast', !accessibilitySettings.highContrast)}
                  className={`w-full ${accessibilitySettings.highContrast ? 'bg-black text-white' : 'bg-gray-200 text-black'}`}
                >
                  <Contrast size={16} className="mr-2" />
                  {t('accessibility.highContrast', {}, selectedLanguage)}
                </Button>
              </div>
              
              <div>
                <Button
                  onClick={() => updateAccessibilitySetting('darkMode', !accessibilitySettings.darkMode)}
                  className={`w-full ${accessibilitySettings.darkMode ? 'bg-gray-800 text-white' : 'bg-gray-200 text-black'}`}
                >
                  {accessibilitySettings.darkMode ? <Moon size={16} className="mr-2" /> : <Sun size={16} className="mr-2" />}
                  {t('accessibility.darkMode', {}, selectedLanguage)}
                </Button>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">
                  {t('accessibility.fontSize', {}, selectedLanguage)}
                </label>
                <div className="flex gap-2">
                  {['small', 'normal', 'large'].map((size) => (
                    <Button
                      key={size}
                      onClick={() => updateAccessibilitySetting('fontSize', size)}
                      variant={accessibilitySettings.fontSize === size ? 'default' : 'outline'}
                      size="sm"
                    >
                      <Type size={size === 'small' ? 12 : size === 'large' ? 20 : 16} />
                    </Button>
                  ))}
                </div>
              </div>
              
              <div>
                <Button
                  onClick={() => updateAccessibilitySetting('soundEffects', !accessibilitySettings.soundEffects)}
                  className="w-full"
                  variant={accessibilitySettings.soundEffects ? 'default' : 'outline'}
                >
                  {accessibilitySettings.soundEffects ? <Volume2 size={16} className="mr-2" /> : <VolumeX size={16} className="mr-2" />}
                  Sound Effects
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Video Call Overlay */}
      {showVideoCall && (
        <div className="video-call-overlay">
          <div className="video-container">
            <Video className="mx-auto mb-4 text-primary" size={80} />
            <h3 className="text-xl font-bold mb-4 text-primary">
              {t('aiAssistant.connecting', {}, selectedLanguage)}
            </h3>
            <p className="text-muted-foreground mb-6">
              {t('aiAssistant.waitMessage', {}, selectedLanguage)}
            </p>
            <div className="flex gap-4 justify-center">
              <Button variant="outline">
                <Mic size={16} />
              </Button>
              <Button variant="outline">
                <VideoOff size={16} />
              </Button>
              <Button variant="destructive" onClick={endVideoCall}>
                <X size={16} className="mr-2" />
                {t('aiAssistant.endCall', {}, selectedLanguage)}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRCode && (
        <div className="video-call-overlay">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle className="text-center">
                {t('help.switchDevices', {}, selectedLanguage)}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="w-48 h-48 mx-auto mb-4 bg-white border-2 border-primary rounded-lg flex items-center justify-center">
                <QrCode size={120} className="text-primary" />
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                {t('verification.qrDescription', {}, selectedLanguage)}
              </p>
              <p className="text-xs text-muted-foreground mb-4 font-mono">
                Session: {sessionId}
              </p>
              <Button
                onClick={() => setShowQRCode(false)}
                variant="outline"
                className="w-full"
              >
                <X size={16} className="mr-2" />
                {t('actions.close', {}, selectedLanguage)}
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Notifications */}
      <div className="fixed top-20 right-4 space-y-2 z-50">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`notification ${notification.type}`}
          >
            {notification.message}
          </div>
        ))}
      </div>
      
      {/* Login Modal */}
      {showLoginModal && (
        <Login 
          onClose={handleLoginClose} 
          selectedLanguage={selectedLanguage} 
        />
      )}
      
      {/* Biometric Verification */}
      {showBiometricVerification && (
        <BiometricVerification 
          onComplete={handleBiometricComplete}
          onCancel={handleBiometricCancel}
          selectedLanguage={selectedLanguage}
        />
      )}
      
      {/* Agent Assistant */}
      {showAgentAssistant && (
        <AgentAssistant 
          onClose={() => setShowAgentAssistant(false)}
          selectedLanguage={selectedLanguage}
          currentStep={currentStep}
        />
      )}
    </div>
  )
}

export default App
