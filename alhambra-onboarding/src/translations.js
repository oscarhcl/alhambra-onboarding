// translations.js
export const translations = {
  en: {
    appTitle: 'Alhambra Bank & Trust - Digital Onboarding',
    customerLogin: 'Customer Login',
    welcome: {
      title: 'Welcome to Alhambra Bank & Trust',
      subtitle: 'Your trusted partner in wealth management and private banking',
      selectAccount: 'Select Your Account Type'
    },
    accountTypes: {
      individual: {
        title: 'Individual Account',
        description: 'Personal banking and wealth management services for individuals and families',
        features: [
          'Private Banking',
          'Investment Portfolio',
          'Wealth Management',
          'Personal Advisory'
        ]
      },
      corporate: {
        title: 'Corporate Account',
        description: 'Comprehensive business banking and corporate finance solutions',
        features: [
          'Business Banking',
          'Corporate Finance',
          'Trade Services',
          'Treasury Management'
        ]
      },
      creditCard: {
        title: 'Credit Card Application',
        description: 'Premium credit cards with exclusive benefits and global acceptance',
        features: [
          'Premium Benefits',
          'Global Acceptance',
          'Concierge Service',
          'Rewards Program'
        ]
      }
    },
    navigation: {
      continue: 'Continue',
      back: 'Back',
      skip: 'Skip',
      saveExit: 'Save & Exit',
      submit: 'Submit Application'
    },
    steps: {
      step: 'Step',
      of: 'of',
      complete: 'Complete',
      languageAccount: 'Language & Account',
      personalInfo: 'Personal Info',
      documents: 'Documents',
      verification: 'Verification',
      reviewSign: 'Review & Sign'
    },
    personalInfo: {
      title: 'Personal Information',
      subtitle: 'Please provide your personal details for account verification',
      skipOptional: 'You can skip optional fields and complete them later if needed',
      labels: {
        firstName: 'First Name',
        lastName: 'Last Name',
        middleName: 'Middle Name',
        dateOfBirth: 'Date of Birth',
        email: 'Email Address',
        phone: 'Phone Number',
        alternativePhone: 'Alternative Phone',
        addressLine1: 'Address Line 1',
        addressLine2: 'Address Line 2',
        city: 'City',
        stateProvince: 'State/Province',
        postalCode: 'Postal Code',
        country: 'Country'
      },
      placeholders: {
        firstName: 'Enter your first name',
        lastName: 'Enter your last name',
        middleName: 'Enter your middle name (optional)',
        dateOfBirth: 'mm/dd/yyyy',
        email: 'Enter your email address',
        phone: 'Enter your phone number',
        alternativePhone: 'Enter alternative phone (optional)',
        addressLine1: 'Enter your street address',
        addressLine2: 'Apartment, suite, etc. (optional)',
        city: 'Enter your city',
        stateProvince: 'Enter your state or province',
        postalCode: 'Enter your postal code',
        country: 'Select your country'
      }
    },
    documents: {
      title: 'Document Upload',
      subtitle: 'Please upload the required documents for verification',
      instructions: 'All documents must be clear, legible, and in JPG, PNG, or PDF format',
      documentTypes: {
        idCard: 'Government-issued ID',
        passport: 'Passport',
        drivingLicense: 'Driving License',
        addressProof: 'Proof of Address',
        incomeProof: 'Proof of Income'
      },
      upload: 'Upload',
      dragDrop: 'Drag and drop files here or click to browse',
      uploadSuccess: 'Document uploaded successfully',
      uploadError: 'Upload failed. Please try again'
    },
    verification: {
      title: 'Identity Verification',
      subtitle: 'Please complete the following verification steps',
      videoVerification: 'Video Verification',
      videoInstructions: 'We need to verify your identity through a quick video check',
      startVideo: 'Start Video Verification',
      connecting: 'Connecting to Agent...',
      waitingForAgent: 'Please wait while we connect you to a verification specialist',
      endCall: 'End Call',
      verificationComplete: 'Verification Complete',
      verificationFailed: 'Verification Failed'
    },
    review: {
      title: 'Review & Sign',
      subtitle: 'Please review your information before submitting',
      personalDetails: 'Personal Details',
      accountDetails: 'Account Details',
      termsConditions: 'Terms & Conditions',
      privacyPolicy: 'Privacy Policy',
      agreeTerms: 'I agree to the Terms & Conditions and Privacy Policy',
      digitalSignature: 'Digital Signature',
      signHere: 'Sign Here',
      clear: 'Clear',
      submit: 'Submit Application'
    },
    support: {
      liveSupport: 'Live Support 24/7',
      aiVoiceHelp: 'AI Voice Help',
      needHelp: 'Need Help?',
      contactUs: 'Contact Us',
      switchDevice: 'Switch Device',
      scanQR: 'Scan this QR code with your mobile device to continue the process',
      session: 'Session:'
    },
    accessibility: {
      options: 'Accessibility Options',
      highContrast: 'High Contrast Mode',
      darkMode: 'Dark Mode',
      fontSize: 'Font Size',
      screenReader: 'Screen Reader Mode',
      keyboardNav: 'Keyboard Navigation'
    },
    notifications: {
      uploadSuccess: 'Document uploaded successfully',
      uploadError: 'Upload failed. Please try again',
      sessionSaved: 'Session saved successfully',
      fieldRequired: 'This field is required',
      invalidEmail: 'Please enter a valid email address',
      invalidPhone: 'Please enter a valid phone number',
      languageChanged: 'Language changed successfully'
    },
    // New translations for login
    login: {
      signInTitle: 'Customer Login',
      resetPasswordTitle: 'Reset Password',
      username: 'Username / Email',
      usernamePlaceholder: 'Enter your username or email',
      password: 'Password',
      passwordPlaceholder: 'Enter your password',
      forgotPassword: 'Forgot Password?',
      signIn: 'Sign In',
      signingIn: 'Signing In...',
      email: 'Email Address',
      emailPlaceholder: 'Enter your email address',
      resetCode: 'Reset Code',
      resetCodePlaceholder: 'Enter the code sent to your email',
      newPassword: 'New Password',
      newPasswordPlaceholder: 'Enter your new password',
      resetPassword: 'Reset Password',
      resetting: 'Resetting...',
      backToSignIn: 'Back to Sign In',
      loginSuccess: 'Login successful',
      loginError: 'Login failed. Please check your credentials.'
    },
    // New translations for biometric verification
    biometrics: {
      instructionsTitle: 'Biometric Verification',
      instruction1: 'Ensure your face is well-lit and clearly visible',
      instruction2: 'Remove glasses, hats, or anything covering your face',
      instruction3: 'Look directly at the camera during the verification',
      instruction4: 'Follow any on-screen instructions during the process',
      startCapture: 'Start Biometric Verification',
      captureInstructions: 'Position your face within the frame and click Capture',
      capture: 'Capture',
      cancel: 'Cancel',
      processing: 'Processing Biometric Data',
      processingDescription: 'Please wait while we verify your identity',
      verificationComplete: 'Biometric Verification Successful',
      verificationFailed: 'Biometric Verification Failed',
      livenessScore: 'Liveness Score',
      faceMatchScore: 'Face Match Score',
      continue: 'Continue',
      retry: 'Try Again',
      cameraError: 'Unable to access camera. Please check your device permissions.',
      processingError: 'An error occurred during biometric processing. Please try again.',
      lowScoreError: 'Verification scores did not meet the required threshold. Please try again.'
    },
    // New translations for agent assistant
    agentAssistant: {
      title: 'Alhambra Assistant',
      typing: 'typing...',
      inputPlaceholder: 'Type your message...',
      welcomeMessage: "Hello! I'm your Alhambra Bank assistant. How can I help you with your application today?",
      generalHelp: 'I can help you with any questions about your application. Just ask me anything!',
      step1Help: "You're currently selecting your account type. Each account type offers different features. Would you like me to explain the differences?",
      step2Help: "You're now entering your personal information. All fields marked with * are required. Need help with any specific field?",
      step3Help: "You're at the document upload step. Make sure your documents are clear and all corners are visible. Need help with uploading?",
      step4Help: "You're at the verification step. We'll need to verify your identity through video and biometrics. I can guide you through this process.",
      step5Help: "You're reviewing your application before submission. Please check all details carefully. Let me know if you need to make any changes.",
      helpResponse: "I'm here to help! You can ask me about account types, document requirements, verification process, or any other questions about your application.",
      documentResponse: 'For document uploads, please ensure all documents are clear, legible, and show all four corners. We accept JPG, PNG, and PDF formats up to 10MB.',
      verificationResponse: 'Our verification process includes a video call with an agent and biometric verification to ensure your security. This typically takes 3-5 minutes.',
      loginResponse: "You can log in with your email and password. If you have forgotten your password, use the \"Forgot Password\" option to reset it.",
      languageResponse: 'You can change the language using the selector in the top-right corner. We support English, Arabic, Spanish, and Chinese.',
      voiceActivated: 'Voice assistant activated. You can speak your questions now.',
      videoCallStarted: 'Video call initiated. An agent will join shortly to assist you.',
      videoCallEnded: 'Video call ended. If you need further assistance, you can start another call or continue chatting here.',
      startVideoCall: 'Video Call',
      agentConnected: 'Agent Connected',
      callDuration: '00:00'
    }
  },
  ar: {
    appTitle: 'بنك الحمراء والثقة - التسجيل الرقمي',
    customerLogin: 'تسجيل دخول العملاء',
    welcome: {
      title: 'مرحبًا بكم في بنك الحمراء والثقة',
      subtitle: 'شريككم الموثوق في إدارة الثروات والخدمات المصرفية الخاصة',
      selectAccount: 'اختر نوع الحساب'
    },
    accountTypes: {
      individual: {
        title: 'حساب فردي',
        description: 'خدمات مصرفية شخصية وإدارة ثروات للأفراد والعائلات',
        features: [
          'الخدمات المصرفية الخاصة',
          'محفظة استثمارية',
          'إدارة الثروات',
          'استشارات شخصية'
        ]
      },
      corporate: {
        title: 'حساب الشركات',
        description: 'حلول مصرفية شاملة للأعمال وتمويل الشركات',
        features: [
          'الخدمات المصرفية للأعمال',
          'تمويل الشركات',
          'خدمات التجارة',
          'إدارة الخزينة'
        ]
      },
      creditCard: {
        title: 'طلب بطاقة ائتمان',
        description: 'بطاقات ائتمان متميزة مع مزايا حصرية وقبول عالمي',
        features: [
          'مزايا متميزة',
          'قبول عالمي',
          'خدمة الكونسيرج',
          'برنامج المكافآت'
        ]
      }
    },
    navigation: {
      continue: 'متابعة',
      back: 'رجوع',
      skip: 'تخطي',
      saveExit: 'حفظ وخروج',
      submit: 'تقديم الطلب'
    },
    steps: {
      step: 'الخطوة',
      of: 'من',
      complete: 'مكتمل',
      languageAccount: 'اللغة والحساب',
      personalInfo: 'المعلومات الشخصية',
      documents: 'المستندات',
      verification: 'التحقق',
      reviewSign: 'المراجعة والتوقيع'
    },
    personalInfo: {
      title: 'المعلومات الشخصية',
      subtitle: 'يرجى تقديم بياناتك الشخصية للتحقق من الحساب',
      skipOptional: 'يمكنك تخطي الحقول الاختيارية وإكمالها لاحقًا إذا لزم الأمر',
      labels: {
        firstName: 'الاسم الأول',
        lastName: 'اسم العائلة',
        middleName: 'الاسم الأوسط',
        dateOfBirth: 'تاريخ الميلاد',
        email: 'البريد الإلكتروني',
        phone: 'رقم الهاتف',
        alternativePhone: 'رقم هاتف بديل',
        addressLine1: 'العنوان السطر 1',
        addressLine2: 'العنوان السطر 2',
        city: 'المدينة',
        stateProvince: 'الولاية/المقاطعة',
        postalCode: 'الرمز البريدي',
        country: 'البلد'
      },
      placeholders: {
        firstName: 'أدخل اسمك الأول',
        lastName: 'أدخل اسم عائلتك',
        middleName: 'أدخل اسمك الأوسط (اختياري)',
        dateOfBirth: 'يوم/شهر/سنة',
        email: 'أدخل بريدك الإلكتروني',
        phone: 'أدخل رقم هاتفك',
        alternativePhone: 'أدخل رقم هاتف بديل (اختياري)',
        addressLine1: 'أدخل عنوان الشارع',
        addressLine2: 'شقة، جناح، إلخ. (اختياري)',
        city: 'أدخل مدينتك',
        stateProvince: 'أدخل ولايتك أو مقاطعتك',
        postalCode: 'أدخل الرمز البريدي',
        country: 'اختر بلدك'
      }
    },
    documents: {
      title: 'تحميل المستندات',
      subtitle: 'يرجى تحميل المستندات المطلوبة للتحقق',
      instructions: 'يجب أن تكون جميع المستندات واضحة ومقروءة وبتنسيق JPG أو PNG أو PDF',
      documentTypes: {
        idCard: 'بطاقة هوية حكومية',
        passport: 'جواز سفر',
        drivingLicense: 'رخصة قيادة',
        addressProof: 'إثبات العنوان',
        incomeProof: 'إثبات الدخل'
      },
      upload: 'تحميل',
      dragDrop: 'اسحب وأفلت الملفات هنا أو انقر للتصفح',
      uploadSuccess: 'تم تحميل المستند بنجاح',
      uploadError: 'فشل التحميل. يرجى المحاولة مرة أخرى'
    },
    verification: {
      title: 'التحقق من الهوية',
      subtitle: 'يرجى إكمال خطوات التحقق التالية',
      videoVerification: 'التحقق عبر الفيديو',
      videoInstructions: 'نحتاج إلى التحقق من هويتك من خلال فحص فيديو سريع',
      startVideo: 'بدء التحقق عبر الفيديو',
      connecting: 'جاري الاتصال بالوكيل...',
      waitingForAgent: 'يرجى الانتظار بينما نقوم بتوصيلك بأخصائي التحقق',
      endCall: 'إنهاء المكالمة',
      verificationComplete: 'اكتمل التحقق',
      verificationFailed: 'فشل التحقق'
    },
    review: {
      title: 'المراجعة والتوقيع',
      subtitle: 'يرجى مراجعة معلوماتك قبل التقديم',
      personalDetails: 'التفاصيل الشخصية',
      accountDetails: 'تفاصيل الحساب',
      termsConditions: 'الشروط والأحكام',
      privacyPolicy: 'سياسة الخصوصية',
      agreeTerms: 'أوافق على الشروط والأحكام وسياسة الخصوصية',
      digitalSignature: 'التوقيع الرقمي',
      signHere: 'وقع هنا',
      clear: 'مسح',
      submit: 'تقديم الطلب'
    },
    support: {
      liveSupport: 'دعم مباشر 24/7',
      aiVoiceHelp: 'مساعدة صوتية بالذكاء الاصطناعي',
      needHelp: 'بحاجة للمساعدة؟',
      contactUs: 'اتصل بنا',
      switchDevice: 'تبديل الجهاز',
      scanQR: 'امسح رمز QR هذا بجهازك المحمول لمتابعة العملية',
      session: 'الجلسة:'
    },
    accessibility: {
      options: 'خيارات إمكانية الوصول',
      highContrast: 'وضع التباين العالي',
      darkMode: 'الوضع الداكن',
      fontSize: 'حجم الخط',
      screenReader: 'وضع قارئ الشاشة',
      keyboardNav: 'التنقل بلوحة المفاتيح'
    },
    notifications: {
      uploadSuccess: 'تم رفع المستند بنجاح',
      uploadError: 'فشل الرفع. يرجى المحاولة مرة أخرى',
      sessionSaved: 'تم حفظ الجلسة بنجاح',
      fieldRequired: 'هذا الحقل مطلوب',
      invalidEmail: 'يرجى إدخال عنوان بريد إلكتروني صحيح',
      invalidPhone: 'يرجى إدخال رقم هاتف صحيح',
      languageChanged: 'تم تغيير اللغة بنجاح'
    },
    // New translations for login
    login: {
      signInTitle: 'تسجيل دخول العملاء',
      resetPasswordTitle: 'إعادة تعيين كلمة المرور',
      username: 'اسم المستخدم / البريد الإلكتروني',
      usernamePlaceholder: 'أدخل اسم المستخدم أو البريد الإلكتروني',
      password: 'كلمة المرور',
      passwordPlaceholder: 'أدخل كلمة المرور',
      forgotPassword: 'نسيت كلمة المرور؟',
      signIn: 'تسجيل الدخول',
      signingIn: 'جاري تسجيل الدخول...',
      email: 'البريد الإلكتروني',
      emailPlaceholder: 'أدخل عنوان بريدك الإلكتروني',
      resetCode: 'رمز إعادة التعيين',
      resetCodePlaceholder: 'أدخل الرمز المرسل إلى بريدك الإلكتروني',
      newPassword: 'كلمة المرور الجديدة',
      newPasswordPlaceholder: 'أدخل كلمة المرور الجديدة',
      resetPassword: 'إعادة تعيين كلمة المرور',
      resetting: 'جاري إعادة التعيين...',
      backToSignIn: 'العودة إلى تسجيل الدخول',
      loginSuccess: 'تم تسجيل الدخول بنجاح',
      loginError: 'فشل تسجيل الدخول. يرجى التحقق من بيانات الاعتماد الخاصة بك.'
    },
    // New translations for biometric verification
    biometrics: {
      instructionsTitle: 'التحقق البيومتري',
      instruction1: 'تأكد من أن وجهك مضاء جيدًا وواضح',
      instruction2: 'قم بإزالة النظارات أو القبعات أو أي شيء يغطي وجهك',
      instruction3: 'انظر مباشرة إلى الكاميرا أثناء عملية التحقق',
      instruction4: 'اتبع أي تعليمات تظهر على الشاشة أثناء العملية',
      startCapture: 'بدء التحقق البيومتري',
      captureInstructions: 'ضع وجهك داخل الإطار وانقر على التقاط',
      capture: 'التقاط',
      cancel: 'إلغاء',
      processing: 'معالجة البيانات البيومترية',
      processingDescription: 'يرجى الانتظار بينما نتحقق من هويتك',
      verificationComplete: 'تم التحقق البيومتري بنجاح',
      verificationFailed: 'فشل التحقق البيومتري',
      livenessScore: 'درجة الحيوية',
      faceMatchScore: 'درجة تطابق الوجه',
      continue: 'متابعة',
      retry: 'المحاولة مرة أخرى',
      cameraError: 'تعذر الوصول إلى الكاميرا. يرجى التحقق من أذونات جهازك.',
      processingError: 'حدث خطأ أثناء المعالجة البيومترية. يرجى المحاولة مرة أخرى.',
      lowScoreError: 'لم تصل درجات التحقق إلى الحد المطلوب. يرجى المحاولة مرة أخرى.'
    },
    // New translations for agent assistant
    agentAssistant: {
      title: 'مساعد الحمراء',
      typing: 'يكتب...',
      inputPlaceholder: 'اكتب رسالتك...',
      welcomeMessage: 'مرحبًا! أنا مساعد بنك الحمراء. كيف يمكنني مساعدتك في طلبك اليوم؟',
      generalHelp: 'يمكنني مساعدتك في أي أسئلة حول طلبك. فقط اسألني أي شيء!',
      step1Help: 'أنت حاليًا تختار نوع الحساب. يقدم كل نوع حساب ميزات مختلفة. هل ترغب في أن أشرح لك الاختلافات؟',
      step2Help: 'أنت الآن تدخل معلوماتك الشخصية. جميع الحقول المميزة بـ * مطلوبة. هل تحتاج إلى مساعدة في أي حقل محدد؟',
      step3Help: 'أنت في خطوة تحميل المستندات. تأكد من أن مستنداتك واضحة وجميع الزوايا مرئية. هل تحتاج إلى مساعدة في التحميل؟',
      step4Help: 'أنت في خطوة التحقق. سنحتاج إلى التحقق من هويتك من خلال الفيديو والقياسات الحيوية. يمكنني إرشادك خلال هذه العملية.',
      step5Help: 'أنت تراجع طلبك قبل التقديم. يرجى التحقق من جميع التفاصيل بعناية. أخبرني إذا كنت بحاجة إلى إجراء أي تغييرات.',
      helpResponse: 'أنا هنا للمساعدة! يمكنك أن تسألني عن أنواع الحسابات، ومتطلبات المستندات، وعملية التحقق، أو أي أسئلة أخرى حول طلبك.',
      documentResponse: 'بالنسبة لتحميل المستندات، يرجى التأكد من أن جميع المستندات واضحة ومقروءة وتظهر جميع الزوايا الأربع. نقبل تنسيقات JPG و PNG و PDF حتى 10 ميجابايت.',
      verificationResponse: 'تتضمن عملية التحقق لدينا مكالمة فيديو مع وكيل وتحقق بيومتري لضمان أمانك. عادة ما تستغرق هذه العملية 3-5 دقائق.',
      loginResponse: 'يمكنك تسجيل الدخول باستخدام بريدك الإلكتروني وكلمة المرور. إذا نسيت كلمة المرور، استخدم خيار "نسيت كلمة المرور" لإعادة تعيينها.',
      languageResponse: 'يمكنك تغيير اللغة باستخدام محدد اللغة في الزاوية اليمنى العليا. نحن ندعم اللغات الإنجليزية والعربية والإسبانية والصينية.',
      voiceActivated: 'تم تنشيط المساعد الصوتي. يمكنك الآن طرح أسئلتك.',
      videoCallStarted: 'تم بدء مكالمة الفيديو. سينضم وكيل قريبًا لمساعدتك.',
      videoCallEnded: 'انتهت مكالمة الفيديو. إذا كنت بحاجة إلى مزيد من المساعدة، يمكنك بدء مكالمة أخرى أو متابعة الدردشة هنا.',
      startVideoCall: 'مكالمة فيديو',
      agentConnected: 'تم الاتصال بالوكيل',
      callDuration: '00:00'
    }
  },
  es: {
    appTitle: 'Banco Alhambra y Confianza - Registro Digital',
    customerLogin: 'Acceso de Clientes',
    welcome: {
      title: 'Bienvenido a Banco Alhambra y Confianza',
      subtitle: 'Su socio de confianza en gestión patrimonial y banca privada',
      selectAccount: 'Seleccione su tipo de cuenta'
    },
    accountTypes: {
      individual: {
        title: 'Cuenta Individual',
        description: 'Servicios bancarios personales y gestión patrimonial para individuos y familias',
        features: [
          'Banca Privada',
          'Cartera de Inversiones',
          'Gestión Patrimonial',
          'Asesoría Personal'
        ]
      },
      corporate: {
        title: 'Cuenta Corporativa',
        description: 'Soluciones bancarias integrales para empresas y finanzas corporativas',
        features: [
          'Banca Empresarial',
          'Finanzas Corporativas',
          'Servicios Comerciales',
          'Gestión de Tesorería'
        ]
      },
      creditCard: {
        title: 'Solicitud de Tarjeta de Crédito',
        description: 'Tarjetas de crédito premium con beneficios exclusivos y aceptación global',
        features: [
          'Beneficios Premium',
          'Aceptación Global',
          'Servicio de Conserjería',
          'Programa de Recompensas'
        ]
      }
    },
    navigation: {
      continue: 'Continuar',
      back: 'Atrás',
      skip: 'Omitir',
      saveExit: 'Guardar y Salir',
      submit: 'Enviar Solicitud'
    },
    steps: {
      step: 'Paso',
      of: 'de',
      complete: 'Completo',
      languageAccount: 'Idioma y Cuenta',
      personalInfo: 'Información Personal',
      documents: 'Documentos',
      verification: 'Verificación',
      reviewSign: 'Revisar y Firmar'
    },
    personalInfo: {
      title: 'Información Personal',
      subtitle: 'Por favor proporcione sus datos personales para la verificación de la cuenta',
      skipOptional: 'Puede omitir campos opcionales y completarlos más tarde si es necesario',
      labels: {
        firstName: 'Nombre',
        lastName: 'Apellido',
        middleName: 'Segundo Nombre',
        dateOfBirth: 'Fecha de Nacimiento',
        email: 'Correo Electrónico',
        phone: 'Número de Teléfono',
        alternativePhone: 'Teléfono Alternativo',
        addressLine1: 'Dirección Línea 1',
        addressLine2: 'Dirección Línea 2',
        city: 'Ciudad',
        stateProvince: 'Estado/Provincia',
        postalCode: 'Código Postal',
        country: 'País'
      },
      placeholders: {
        firstName: 'Ingrese su nombre',
        lastName: 'Ingrese su apellido',
        middleName: 'Ingrese su segundo nombre (opcional)',
        dateOfBirth: 'dd/mm/aaaa',
        email: 'Ingrese su correo electrónico',
        phone: 'Ingrese su número de teléfono',
        alternativePhone: 'Ingrese teléfono alternativo (opcional)',
        addressLine1: 'Ingrese su dirección',
        addressLine2: 'Apartamento, suite, etc. (opcional)',
        city: 'Ingrese su ciudad',
        stateProvince: 'Ingrese su estado o provincia',
        postalCode: 'Ingrese su código postal',
        country: 'Seleccione su país'
      }
    },
    documents: {
      title: 'Carga de Documentos',
      subtitle: 'Por favor cargue los documentos requeridos para verificación',
      instructions: 'Todos los documentos deben ser claros, legibles y en formato JPG, PNG o PDF',
      documentTypes: {
        idCard: 'Identificación emitida por el gobierno',
        passport: 'Pasaporte',
        drivingLicense: 'Licencia de Conducir',
        addressProof: 'Comprobante de Domicilio',
        incomeProof: 'Comprobante de Ingresos'
      },
      upload: 'Cargar',
      dragDrop: 'Arrastre y suelte archivos aquí o haga clic para navegar',
      uploadSuccess: 'Documento subido exitosamente',
      uploadError: 'Error al subir. Por favor intente de nuevo'
    },
    verification: {
      title: 'Verificación de Identidad',
      subtitle: 'Por favor complete los siguientes pasos de verificación',
      videoVerification: 'Verificación por Video',
      videoInstructions: 'Necesitamos verificar su identidad a través de una rápida verificación por video',
      startVideo: 'Iniciar Verificación por Video',
      connecting: 'Conectando con el Agente...',
      waitingForAgent: 'Por favor espere mientras lo conectamos con un especialista en verificación',
      endCall: 'Finalizar Llamada',
      verificationComplete: 'Verificación Completa',
      verificationFailed: 'Verificación Fallida'
    },
    review: {
      title: 'Revisar y Firmar',
      subtitle: 'Por favor revise su información antes de enviar',
      personalDetails: 'Datos Personales',
      accountDetails: 'Detalles de la Cuenta',
      termsConditions: 'Términos y Condiciones',
      privacyPolicy: 'Política de Privacidad',
      agreeTerms: 'Acepto los Términos y Condiciones y la Política de Privacidad',
      digitalSignature: 'Firma Digital',
      signHere: 'Firme Aquí',
      clear: 'Borrar',
      submit: 'Enviar Solicitud'
    },
    support: {
      liveSupport: 'Soporte en Vivo 24/7',
      aiVoiceHelp: 'Ayuda por Voz IA',
      needHelp: '¿Necesita Ayuda?',
      contactUs: 'Contáctenos',
      switchDevice: 'Cambiar Dispositivo',
      scanQR: 'Escanee este código QR con su dispositivo móvil para continuar el proceso',
      session: 'Sesión:'
    },
    accessibility: {
      options: 'Opciones de Accesibilidad',
      highContrast: 'Modo de Alto Contraste',
      darkMode: 'Modo Oscuro',
      fontSize: 'Tamaño de Fuente',
      screenReader: 'Modo de Lector de Pantalla',
      keyboardNav: 'Navegación por Teclado'
    },
    notifications: {
      uploadSuccess: 'Documento subido exitosamente',
      uploadError: 'Error al subir. Por favor intente de nuevo',
      sessionSaved: 'Sesión guardada exitosamente',
      fieldRequired: 'Este campo es obligatorio',
      invalidEmail: 'Por favor ingrese una dirección de correo electrónico válida',
      invalidPhone: 'Por favor ingrese un número de teléfono válido',
      languageChanged: 'Idioma cambiado exitosamente'
    },
    // New translations for login
    login: {
      signInTitle: 'Acceso de Clientes',
      resetPasswordTitle: 'Restablecer Contraseña',
      username: 'Usuario / Correo Electrónico',
      usernamePlaceholder: 'Ingrese su usuario o correo electrónico',
      password: 'Contraseña',
      passwordPlaceholder: 'Ingrese su contraseña',
      forgotPassword: '¿Olvidó su Contraseña?',
      signIn: 'Iniciar Sesión',
      signingIn: 'Iniciando Sesión...',
      email: 'Correo Electrónico',
      emailPlaceholder: 'Ingrese su dirección de correo electrónico',
      resetCode: 'Código de Restablecimiento',
      resetCodePlaceholder: 'Ingrese el código enviado a su correo electrónico',
      newPassword: 'Nueva Contraseña',
      newPasswordPlaceholder: 'Ingrese su nueva contraseña',
      resetPassword: 'Restablecer Contraseña',
      resetting: 'Restableciendo...',
      backToSignIn: 'Volver a Iniciar Sesión',
      loginSuccess: 'Inicio de sesión exitoso',
      loginError: 'Error al iniciar sesión. Por favor verifique sus credenciales.'
    },
    // New translations for biometric verification
    biometrics: {
      instructionsTitle: 'Verificación Biométrica',
      instruction1: 'Asegúrese de que su rostro esté bien iluminado y claramente visible',
      instruction2: 'Quítese gafas, sombreros o cualquier cosa que cubra su rostro',
      instruction3: 'Mire directamente a la cámara durante la verificación',
      instruction4: 'Siga las instrucciones en pantalla durante el proceso',
      startCapture: 'Iniciar Verificación Biométrica',
      captureInstructions: 'Posicione su rostro dentro del marco y haga clic en Capturar',
      capture: 'Capturar',
      cancel: 'Cancelar',
      processing: 'Procesando Datos Biométricos',
      processingDescription: 'Por favor espere mientras verificamos su identidad',
      verificationComplete: 'Verificación Biométrica Exitosa',
      verificationFailed: 'Verificación Biométrica Fallida',
      livenessScore: 'Puntuación de Vivacidad',
      faceMatchScore: 'Puntuación de Coincidencia Facial',
      continue: 'Continuar',
      retry: 'Intentar de Nuevo',
      cameraError: 'No se puede acceder a la cámara. Por favor verifique los permisos de su dispositivo.',
      processingError: 'Ocurrió un error durante el procesamiento biométrico. Por favor intente de nuevo.',
      lowScoreError: 'Las puntuaciones de verificación no alcanzaron el umbral requerido. Por favor intente de nuevo.'
    },
    // New translations for agent assistant
    agentAssistant: {
      title: 'Asistente Alhambra',
      typing: 'escribiendo...',
      inputPlaceholder: 'Escriba su mensaje...',
      welcomeMessage: '¡Hola! Soy su asistente del Banco Alhambra. ¿Cómo puedo ayudarle con su solicitud hoy?',
      generalHelp: 'Puedo ayudarle con cualquier pregunta sobre su solicitud. ¡Solo pregúnteme cualquier cosa!',
      step1Help: 'Actualmente está seleccionando su tipo de cuenta. Cada tipo de cuenta ofrece diferentes características. ¿Le gustaría que le explique las diferencias?',
      step2Help: 'Ahora está ingresando su información personal. Todos los campos marcados con * son obligatorios. ¿Necesita ayuda con algún campo específico?',
      step3Help: 'Está en el paso de carga de documentos. Asegúrese de que sus documentos sean claros y todas las esquinas sean visibles. ¿Necesita ayuda con la carga?',
      step4Help: 'Está en el paso de verificación. Necesitaremos verificar su identidad a través de video y biometría. Puedo guiarle a través de este proceso.',
      step5Help: 'Está revisando su solicitud antes de enviarla. Por favor revise todos los detalles cuidadosamente. Hágame saber si necesita hacer algún cambio.',
      helpResponse: 'Estoy aquí para ayudar! Puede preguntarme sobre tipos de cuenta, requisitos de documentos, proceso de verificación o cualquier otra pregunta sobre su solicitud.',
      documentResponse: 'Para cargas de documentos, asegúrese de que todos los documentos sean claros, legibles y muestren las cuatro esquinas. Aceptamos formatos JPG, PNG y PDF de hasta 10MB.',
      verificationResponse: 'Nuestro proceso de verificación incluye una videollamada con un agente y verificación biométrica para garantizar su seguridad. Esto generalmente toma de 3 a 5 minutos.',
      loginResponse: 'Puede iniciar sesión con su correo electrónico y contraseña. Si ha olvidado su contraseña, use la opción "Olvidé mi contraseña" para restablecerla.',
      languageResponse: 'Puede cambiar el idioma usando el selector en la esquina superior derecha. Admitimos inglés, árabe, español y chino.',
      voiceActivated: 'Asistente de voz activado. Puede hablar sus preguntas ahora.',
      videoCallStarted: 'Videollamada iniciada. Un agente se unirá en breve para ayudarle.',
      videoCallEnded: 'Videollamada finalizada. Si necesita más asistencia, puede iniciar otra llamada o continuar chateando aquí.',
      startVideoCall: 'Videollamada',
      agentConnected: 'Agente Conectado',
      callDuration: '00:00'
    }
  },
  zh: {
    appTitle: '阿尔罕布拉银行与信托 - 数字化注册',
    customerLogin: '客户登录',
    welcome: {
      title: '欢迎来到阿尔罕布拉银行与信托',
      subtitle: '您在财富管理和私人银行业务中值得信赖的合作伙伴',
      selectAccount: '选择您的账户类型'
    },
    accountTypes: {
      individual: {
        title: '个人账户',
        description: '为个人和家庭提供的个人银行和财富管理服务',
        features: [
          '私人银行',
          '投资组合',
          '财富管理',
          '个人咨询'
        ]
      },
      corporate: {
        title: '企业账户',
        description: '全面的商业银行和企业融资解决方案',
        features: [
          '商业银行',
          '企业融资',
          '贸易服务',
          '资金管理'
        ]
      },
      creditCard: {
        title: '信用卡申请',
        description: '具有独家福利和全球接受度的高级信用卡',
        features: [
          '高级福利',
          '全球接受',
          '礼宾服务',
          '奖励计划'
        ]
      }
    },
    navigation: {
      continue: '继续',
      back: '返回',
      skip: '跳过',
      saveExit: '保存并退出',
      submit: '提交申请'
    },
    steps: {
      step: '步骤',
      of: '/',
      complete: '完成',
      languageAccount: '语言和账户',
      personalInfo: '个人信息',
      documents: '文件',
      verification: '验证',
      reviewSign: '审核和签名'
    },
    personalInfo: {
      title: '个人信息',
      subtitle: '请提供您的个人详细信息以进行账户验证',
      skipOptional: '您可以跳过可选字段，并在需要时稍后完成',
      labels: {
        firstName: '名字',
        lastName: '姓氏',
        middleName: '中间名',
        dateOfBirth: '出生日期',
        email: '电子邮件地址',
        phone: '电话号码',
        alternativePhone: '备用电话',
        addressLine1: '地址行1',
        addressLine2: '地址行2',
        city: '城市',
        stateProvince: '州/省',
        postalCode: '邮政编码',
        country: '国家'
      },
      placeholders: {
        firstName: '输入您的名字',
        lastName: '输入您的姓氏',
        middleName: '输入您的中间名（可选）',
        dateOfBirth: '年/月/日',
        email: '输入您的电子邮件地址',
        phone: '输入您的电话号码',
        alternativePhone: '输入备用电话（可选）',
        addressLine1: '输入您的街道地址',
        addressLine2: '公寓，套房等（可选）',
        city: '输入您的城市',
        stateProvince: '输入您的州或省',
        postalCode: '输入您的邮政编码',
        country: '选择您的国家'
      }
    },
    documents: {
      title: '文件上传',
      subtitle: '请上传所需文件进行验证',
      instructions: '所有文件必须清晰，清晰可辨，并采用JPG，PNG或PDF格式',
      documentTypes: {
        idCard: '政府颁发的身份证',
        passport: '护照',
        drivingLicense: '驾驶执照',
        addressProof: '地址证明',
        incomeProof: '收入证明'
      },
      upload: '上传',
      dragDrop: '将文件拖放到此处或点击浏览',
      uploadSuccess: '文件上传成功',
      uploadError: '上传失败。请重试'
    },
    verification: {
      title: '身份验证',
      subtitle: '请完成以下验证步骤',
      videoVerification: '视频验证',
      videoInstructions: '我们需要通过快速视频检查来验证您的身份',
      startVideo: '开始视频验证',
      connecting: '正在连接代理...',
      waitingForAgent: '请稍候，我们正在将您连接到验证专家',
      endCall: '结束通话',
      verificationComplete: '验证完成',
      verificationFailed: '验证失败'
    },
    review: {
      title: '审核和签名',
      subtitle: '提交前请检查您的信息',
      personalDetails: '个人详细信息',
      accountDetails: '账户详细信息',
      termsConditions: '条款和条件',
      privacyPolicy: '隐私政策',
      agreeTerms: '我同意条款和条件以及隐私政策',
      digitalSignature: '数字签名',
      signHere: '在此签名',
      clear: '清除',
      submit: '提交申请'
    },
    support: {
      liveSupport: '24/7在线支持',
      aiVoiceHelp: 'AI语音帮助',
      needHelp: '需要帮助？',
      contactUs: '联系我们',
      switchDevice: '切换设备',
      scanQR: '使用您的移动设备扫描此二维码以继续流程',
      session: '会话：'
    },
    accessibility: {
      options: '辅助功能选项',
      highContrast: '高对比度模式',
      darkMode: '深色模式',
      fontSize: '字体大小',
      screenReader: '屏幕阅读器模式',
      keyboardNav: '键盘导航'
    },
    notifications: {
      uploadSuccess: '文件上传成功',
      uploadError: '上传失败。请重试',
      sessionSaved: '会话保存成功',
      fieldRequired: '此字段为必填项',
      invalidEmail: '请输入有效的电子邮件地址',
      invalidPhone: '请输入有效的电话号码',
      languageChanged: '语言更改成功'
    },
    // New translations for login
    login: {
      signInTitle: '客户登录',
      resetPasswordTitle: '重置密码',
      username: '用户名 / 电子邮件',
      usernamePlaceholder: '输入您的用户名或电子邮件',
      password: '密码',
      passwordPlaceholder: '输入您的密码',
      forgotPassword: '忘记密码？',
      signIn: '登录',
      signingIn: '登录中...',
      email: '电子邮件地址',
      emailPlaceholder: '输入您的电子邮件地址',
      resetCode: '重置代码',
      resetCodePlaceholder: '输入发送到您电子邮件的代码',
      newPassword: '新密码',
      newPasswordPlaceholder: '输入您的新密码',
      resetPassword: '重置密码',
      resetting: '重置中...',
      backToSignIn: '返回登录',
      loginSuccess: '登录成功',
      loginError: '登录失败。请检查您的凭据。'
    },
    // New translations for biometric verification
    biometrics: {
      instructionsTitle: '生物识别验证',
      instruction1: '确保您的脸部光线充足且清晰可见',
      instruction2: '移除眼镜、帽子或任何遮挡脸部的物品',
      instruction3: '在验证过程中直视摄像头',
      instruction4: '在过程中遵循屏幕上的任何指示',
      startCapture: '开始生物识别验证',
      captureInstructions: '将您的脸部放在框内并点击捕获',
      capture: '捕获',
      cancel: '取消',
      processing: '处理生物识别数据',
      processingDescription: '请稍候，我们正在验证您的身份',
      verificationComplete: '生物识别验证成功',
      verificationFailed: '生物识别验证失败',
      livenessScore: '活体检测分数',
      faceMatchScore: '人脸匹配分数',
      continue: '继续',
      retry: '重试',
      cameraError: '无法访问摄像头。请检查您的设备权限。',
      processingError: '生物识别处理过程中出错。请重试。',
      lowScoreError: '验证分数未达到所需阈值。请重试。'
    },
    // New translations for agent assistant
    agentAssistant: {
      title: '阿尔罕布拉助手',
      typing: '正在输入...',
      inputPlaceholder: '输入您的消息...',
      welcomeMessage: '您好！我是您的阿尔罕布拉银行助手。今天我能如何帮助您的申请？',
      generalHelp: '我可以帮助您解答有关申请的任何问题。请随时提问！',
      step1Help: '您目前正在选择账户类型。每种账户类型提供不同的功能。您想让我解释一下它们之间的区别吗？',
      step2Help: '您现在正在输入个人信息。所有标有 * 的字段都是必填项。您需要关于任何特定字段的帮助吗？',
      step3Help: '您正在文件上传步骤。请确保您的文件清晰且所有角落都可见。需要上传帮助吗？',
      step4Help: '您正在验证步骤。我们需要通过视频和生物识别来验证您的身份。我可以指导您完成这个过程。',
      step5Help: '您正在提交前审核申请。请仔细检查所有详细信息。如果您需要进行任何更改，请告诉我。',
      helpResponse: '我在这里帮助您！您可以询问关于账户类型、文件要求、验证流程或有关申请的任何其他问题。',
      documentResponse: '对于文件上传，请确保所有文件清晰、易读并显示所有四个角落。我们接受最大10MB的JPG、PNG和PDF格式。',
      verificationResponse: '我们的验证流程包括与代理的视频通话和生物识别验证，以确保您的安全。这通常需要3-5分钟。',
      loginResponse: '您可以使用电子邮件和密码登录。如果您忘记了密码，请使用"忘记密码"选项重置它。',
      languageResponse: '您可以使用右上角的语言选择器更改语言。我们支持英语、阿拉伯语、西班牙语和中文。',
      voiceActivated: '语音助手已激活。您现在可以说出您的问题。',
      videoCallStarted: '视频通话已启动。代理将很快加入以协助您。',
      videoCallEnded: '视频通话已结束。如果您需要进一步帮助，可以开始另一个通话或继续在这里聊天。',
      startVideoCall: '视频通话',
      agentConnected: '代理已连接',
      callDuration: '00:00'
    }
  }
};

export const languageConfig = {
  en: { name: 'English', flag: '🇺🇸', dir: 'ltr' },
  ar: { name: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  es: { name: 'Español', flag: '🇪🇸', dir: 'ltr' },
  zh: { name: '中文', flag: '🇨🇳', dir: 'ltr' }
};

// Translation function
export const t = (key, params = {}, lang = 'en') => {
  const keys = key.split('.');
  let value = translations[lang];
  
  for (const k of keys) {
    if (value && value[k] !== undefined) {
      value = value[k];
    } else {
      // If not found in selected language, try English as fallback
      if (lang !== 'en') {
        const keys = key.split('.');
        let enValue = translations['en'];
        
        for (const k of keys) {
          if (enValue && enValue[k] !== undefined) {
            enValue = enValue[k];
          } else {
            return key; // Return the key if translation not found
          }
        }
        
        return typeof enValue === 'string' ? enValue : key;
      }
      return key; // Return the key if translation not found
    }
  }
  
  if (typeof value === 'string') {
    // Replace parameters in the string
    let result = value;
    for (const [param, paramValue] of Object.entries(params)) {
      result = result.replace(`{${param}}`, paramValue);
    }
    return result;
  }
  
  return key;
};
