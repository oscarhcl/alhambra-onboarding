import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Camera, CheckCircle, RefreshCw, AlertCircle, X } from 'lucide-react';
import { t } from '../translations';

const BiometricVerification = ({ onComplete, onCancel, selectedLanguage }) => {
  const [step, setStep] = useState('instructions'); // instructions, capture, processing, complete, error
  const [progress, setProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [capturedImage, setCapturedImage] = useState(null);
  const [livenessScore, setLivenessScore] = useState(null);
  const [faceMatchScore, setFaceMatchScore] = useState(null);
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  
  // Clean up video stream when component unmounts
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);
  
  const startCamera = async () => {
    try {
      setStep('capture');
      
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setErrorMessage(t('biometrics.cameraError', {}, selectedLanguage));
      setStep('error');
    }
  };
  
  const captureImage = () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    // Set canvas dimensions to match video
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Get image data as base64 string
    const imageData = canvas.toDataURL('image/jpeg');
    setCapturedImage(imageData);
    
    // Stop camera stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    
    // Start processing
    processImage(imageData);
  };
  
  const processImage = async (imageData) => {
    setStep('processing');
    
    try {
      // Simulate API processing with progress updates
      for (let i = 0; i <= 100; i += 10) {
        setProgress(i);
        await new Promise(resolve => setTimeout(resolve, 300));
      }
      
      // Simulate biometric verification results
      const mockLivenessScore = Math.random() * 0.3 + 0.7; // 0.7 to 1.0
      const mockFaceMatchScore = Math.random() * 0.3 + 0.7; // 0.7 to 1.0
      
      setLivenessScore(mockLivenessScore);
      setFaceMatchScore(mockFaceMatchScore);
      
      // Check if verification passed
      if (mockLivenessScore > 0.8 && mockFaceMatchScore > 0.8) {
        setStep('complete');
      } else {
        setErrorMessage(t('biometrics.lowScoreError', {}, selectedLanguage));
        setStep('error');
      }
    } catch (error) {
      console.error('Error processing biometric data:', error);
      setErrorMessage(t('biometrics.processingError', {}, selectedLanguage));
      setStep('error');
    }
  };
  
  const retryVerification = () => {
    setCapturedImage(null);
    setLivenessScore(null);
    setFaceMatchScore(null);
    setErrorMessage('');
    setProgress(0);
    startCamera();
  };
  
  const handleComplete = () => {
    onComplete({
      livenessScore,
      faceMatchScore,
      timestamp: new Date().toISOString(),
      verified: true
    });
  };
  
  const renderInstructions = () => (
    <div className="text-center">
      <div className="mb-6">
        <Camera className="mx-auto text-primary" size={64} />
      </div>
      <h3 className="text-xl font-bold mb-4">
        {t('biometrics.instructionsTitle', {}, selectedLanguage)}
      </h3>
      <ul className="text-left space-y-2 mb-6">
        <li>• {t('biometrics.instruction1', {}, selectedLanguage)}</li>
        <li>• {t('biometrics.instruction2', {}, selectedLanguage)}</li>
        <li>• {t('biometrics.instruction3', {}, selectedLanguage)}</li>
        <li>• {t('biometrics.instruction4', {}, selectedLanguage)}</li>
      </ul>
      <Button onClick={startCamera} className="btn-primary">
        {t('biometrics.startCapture', {}, selectedLanguage)}
      </Button>
    </div>
  );
  
  const renderCapture = () => (
    <div className="text-center">
      <div className="relative mb-4 rounded-lg overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full max-w-md mx-auto rounded-lg"
        />
        <div className="absolute inset-0 border-4 border-primary rounded-lg"></div>
      </div>
      <canvas ref={canvasRef} className="hidden" />
      <p className="mb-4">{t('biometrics.captureInstructions', {}, selectedLanguage)}</p>
      <div className="flex justify-center gap-4">
        <Button onClick={captureImage} className="btn-primary">
          <Camera size={16} className="mr-2" />
          {t('biometrics.capture', {}, selectedLanguage)}
        </Button>
        <Button onClick={onCancel} variant="outline">
          <X size={16} className="mr-2" />
          {t('biometrics.cancel', {}, selectedLanguage)}
        </Button>
      </div>
    </div>
  );
  
  const renderProcessing = () => (
    <div className="text-center">
      <RefreshCw className="animate-spin mx-auto mb-4 text-primary" size={48} />
      <h3 className="text-xl font-bold mb-2">
        {t('biometrics.processing', {}, selectedLanguage)}
      </h3>
      <p className="mb-4">{t('biometrics.processingDescription', {}, selectedLanguage)}</p>
      <Progress value={progress} className="mb-2" />
      <p className="text-sm text-muted-foreground">{progress}%</p>
    </div>
  );
  
  const renderComplete = () => (
    <div className="text-center">
      <div className="mb-6 text-green-500">
        <CheckCircle className="mx-auto" size={64} />
      </div>
      <h3 className="text-xl font-bold mb-4 text-green-700">
        {t('biometrics.verificationComplete', {}, selectedLanguage)}
      </h3>
      <div className="bg-green-50 p-4 rounded-lg mb-6">
        <div className="mb-2">
          <span className="font-medium">{t('biometrics.livenessScore', {}, selectedLanguage)}:</span>
          <span className="ml-2">{(livenessScore * 100).toFixed(1)}%</span>
        </div>
        <div>
          <span className="font-medium">{t('biometrics.faceMatchScore', {}, selectedLanguage)}:</span>
          <span className="ml-2">{(faceMatchScore * 100).toFixed(1)}%</span>
        </div>
      </div>
      <Button onClick={handleComplete} className="btn-primary">
        <CheckCircle size={16} className="mr-2" />
        {t('biometrics.continue', {}, selectedLanguage)}
      </Button>
    </div>
  );
  
  const renderError = () => (
    <div className="text-center">
      <div className="mb-6 text-red-500">
        <AlertCircle className="mx-auto" size={64} />
      </div>
      <h3 className="text-xl font-bold mb-4 text-red-700">
        {t('biometrics.verificationFailed', {}, selectedLanguage)}
      </h3>
      <Alert variant="destructive" className="mb-6">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{errorMessage}</AlertDescription>
      </Alert>
      <div className="flex justify-center gap-4">
        <Button onClick={retryVerification} className="btn-primary">
          <RefreshCw size={16} className="mr-2" />
          {t('biometrics.retry', {}, selectedLanguage)}
        </Button>
        <Button onClick={onCancel} variant="outline">
          <X size={16} className="mr-2" />
          {t('biometrics.cancel', {}, selectedLanguage)}
        </Button>
      </div>
    </div>
  );
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg">
        <CardContent className="p-6">
          {step === 'instructions' && renderInstructions()}
          {step === 'capture' && renderCapture()}
          {step === 'processing' && renderProcessing()}
          {step === 'complete' && renderComplete()}
          {step === 'error' && renderError()}
        </CardContent>
      </Card>
    </div>
  );
};

export default BiometricVerification;
