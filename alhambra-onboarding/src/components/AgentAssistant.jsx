import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  MessageSquare, User, Send, X, Paperclip, 
  Mic, MicOff, Video, Phone, MinusCircle
} from 'lucide-react';
import { t } from '../translations';

const AgentAssistant = ({ onClose, selectedLanguage, currentStep }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isVideoCallActive, setIsVideoCallActive] = useState(false);
  
  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  
  // Initial welcome message from agent
  useEffect(() => {
    const welcomeMessage = {
      id: Date.now(),
      sender: 'agent',
      text: t('agentAssistant.welcomeMessage', {}, selectedLanguage),
      timestamp: new Date()
    };
    
    setMessages([welcomeMessage]);
    
    // Add step-specific help message after a delay
    setTimeout(() => {
      const stepMessage = {
        id: Date.now() + 1,
        sender: 'agent',
        text: getStepHelpMessage(currentStep, selectedLanguage),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, stepMessage]);
    }, 1000);
  }, []);
  
  // Scroll to bottom when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const getStepHelpMessage = (step, language) => {
    const stepMessages = {
      1: t('agentAssistant.step1Help', {}, language),
      2: t('agentAssistant.step2Help', {}, language),
      3: t('agentAssistant.step3Help', {}, language),
      4: t('agentAssistant.step4Help', {}, language),
      5: t('agentAssistant.step5Help', {}, language)
    };
    
    return stepMessages[step] || t('agentAssistant.generalHelp', {}, language);
  };
  
  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;
    
    // Add user message
    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: inputMessage,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    
    // Simulate agent typing
    setIsTyping(true);
    
    // Simulate agent response after a delay
    setTimeout(() => {
      const agentResponse = {
        id: Date.now() + 1,
        sender: 'agent',
        text: generateAgentResponse(inputMessage, currentStep, selectedLanguage),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, agentResponse]);
      setIsTyping(false);
    }, 1500);
  };
  
  const generateAgentResponse = (userMessage, step, language) => {
    // Simple keyword-based response system
    const userMessageLower = userMessage.toLowerCase();
    
    if (userMessageLower.includes('help') || userMessageLower.includes('assistance')) {
      return t('agentAssistant.helpResponse', {}, language);
    }
    
    if (userMessageLower.includes('document') || userMessageLower.includes('upload')) {
      return t('agentAssistant.documentResponse', {}, language);
    }
    
    if (userMessageLower.includes('verification') || userMessageLower.includes('kyc')) {
      return t('agentAssistant.verificationResponse', {}, language);
    }
    
    if (userMessageLower.includes('login') || userMessageLower.includes('sign in')) {
      return t('agentAssistant.loginResponse', {}, language);
    }
    
    if (userMessageLower.includes('language') || userMessageLower.includes('translate')) {
      return t('agentAssistant.languageResponse', {}, language);
    }
    
    // Default response based on current step
    return getStepHelpMessage(step, language);
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  const toggleVoice = () => {
    setIsVoiceActive(!isVoiceActive);
    
    if (!isVoiceActive) {
      // Simulate voice recognition
      setTimeout(() => {
        const voiceMessage = {
          id: Date.now(),
          sender: 'agent',
          text: t('agentAssistant.voiceActivated', {}, selectedLanguage),
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, voiceMessage]);
      }, 500);
    }
  };
  
  const startVideoCall = () => {
    setIsVideoCallActive(true);
    
    // Simulate agent joining
    setTimeout(() => {
      const callMessage = {
        id: Date.now(),
        sender: 'agent',
        text: t('agentAssistant.videoCallStarted', {}, selectedLanguage),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, callMessage]);
    }, 2000);
  };
  
  const endVideoCall = () => {
    setIsVideoCallActive(false);
    
    const callEndedMessage = {
      id: Date.now(),
      sender: 'agent',
      text: t('agentAssistant.videoCallEnded', {}, selectedLanguage),
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, callEndedMessage]);
  };
  
  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };
  
  const renderMessages = () => {
    return messages.map(message => (
      <div
        key={message.id}
        className={`message ${message.sender === 'user' ? 'user-message' : 'agent-message'}`}
      >
        <div className="message-avatar">
          {message.sender === 'user' ? (
            <div className="bg-blue-100 rounded-full p-2">
              <User size={16} className="text-blue-600" />
            </div>
          ) : (
            <div className="bg-red-100 rounded-full p-2">
              <MessageSquare size={16} className="text-red-600" />
            </div>
          )}
        </div>
        <div className="message-content">
          <div className="message-text">{message.text}</div>
          <div className="message-time">{formatTime(message.timestamp)}</div>
        </div>
      </div>
    ));
  };
  
  if (isMinimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={() => setIsMinimized(false)}
          className="bg-red-600 hover:bg-red-700 text-white rounded-full h-14 w-14 flex items-center justify-center shadow-lg pulse-animation"
        >
          <MessageSquare size={24} />
        </Button>
      </div>
    );
  }
  
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Card className="w-80 md:w-96 shadow-xl">
        <CardHeader className="bg-red-600 text-white p-3">
          <CardTitle className="text-sm flex items-center justify-between">
            <div className="flex items-center">
              <MessageSquare size={16} className="mr-2" />
              {t('agentAssistant.title', {}, selectedLanguage)}
              {isTyping && (
                <span className="ml-2 text-xs bg-white text-red-600 px-2 py-0.5 rounded-full animate-pulse">
                  {t('agentAssistant.typing', {}, selectedLanguage)}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(true)}
                className="h-6 w-6 p-0 text-white hover:bg-red-700"
              >
                <MinusCircle size={14} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="h-6 w-6 p-0 text-white hover:bg-red-700"
              >
                <X size={14} />
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        
        <CardContent className="p-0">
          {isVideoCallActive ? (
            <div className="video-call-container p-4 bg-gray-900 text-white">
              <div className="video-placeholder bg-gray-800 h-40 rounded-lg flex items-center justify-center mb-4">
                <Video size={48} className="text-gray-600" />
              </div>
              <div className="text-center mb-4">
                <p className="text-sm">{t('agentAssistant.agentConnected', {}, selectedLanguage)}</p>
                <p className="text-xs text-gray-400">{t('agentAssistant.callDuration', {}, selectedLanguage)}</p>
              </div>
              <div className="flex justify-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-gray-800 text-white hover:bg-gray-700 rounded-full h-10 w-10 p-0"
                >
                  <Mic size={16} />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-red-600 text-white hover:bg-red-700 rounded-full h-10 w-10 p-0"
                  onClick={endVideoCall}
                >
                  <Phone size={16} className="rotate-135" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-gray-800 text-white hover:bg-gray-700 rounded-full h-10 w-10 p-0"
                >
                  <Video size={16} />
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div 
                ref={chatContainerRef}
                className="chat-messages p-3 h-64 overflow-y-auto bg-gray-50"
              >
                {renderMessages()}
                {isTyping && (
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
              
              <div className="chat-input border-t p-3">
                <div className="flex items-center gap-2">
                  <textarea
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder={t('agentAssistant.inputPlaceholder', {}, selectedLanguage)}
                    className="flex-1 p-2 border rounded-lg resize-none h-10 focus:outline-none focus:border-red-300"
                    rows="1"
                  />
                  <Button
                    onClick={handleSendMessage}
                    className="bg-red-600 hover:bg-red-700 text-white rounded-full h-8 w-8 p-0"
                    disabled={!inputMessage.trim()}
                  >
                    <Send size={14} />
                  </Button>
                </div>
                
                <div className="flex justify-between mt-2">
                  <div className="flex gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 w-7 p-0 text-gray-500 hover:text-red-600"
                    >
                      <Paperclip size={14} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`h-7 w-7 p-0 ${isVoiceActive ? 'text-red-600' : 'text-gray-500 hover:text-red-600'}`}
                      onClick={toggleVoice}
                    >
                      {isVoiceActive ? <MicOff size={14} /> : <Mic size={14} />}
                    </Button>
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 text-xs border-red-300 text-red-600 hover:bg-red-50"
                    onClick={startVideoCall}
                  >
                    <Video size={12} className="mr-1" />
                    {t('agentAssistant.startVideoCall', {}, selectedLanguage)}
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AgentAssistant;
