import React, { useState } from 'react';
import { AUTH_STATES, useCognitoAuth } from '../auth/cognito';
import { t } from '../translations';

const Login = ({ language }) => {
  const { signIn, forgotPassword, submitNewPassword, loading, error } = useCognitoAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [authState, setAuthState] = useState(AUTH_STATES.SIGNED_OUT);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    
    if (!username || !password) {
      setErrorMessage(t('login.fieldRequired', {}, language));
      return;
    }
    
    const result = await signIn(username, password);
    
    if (result.success) {
      setSuccessMessage(t('login.loginSuccess', {}, language));
      // Redirect or update UI as needed
      window.location.href = '/dashboard'; // Example redirect
    } else {
      setErrorMessage(result.error || t('login.loginError', {}, language));
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    
    if (!email) {
      setErrorMessage(t('login.fieldRequired', {}, language));
      return;
    }
    
    const result = await forgotPassword(email);
    
    if (result.success) {
      setAuthState(AUTH_STATES.FORGOT_PASSWORD);
      setSuccessMessage('Reset code sent to your email');
    } else {
      setErrorMessage(result.error || 'Failed to send reset code');
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');
    
    if (!email || !resetCode || !newPassword) {
      setErrorMessage(t('login.fieldRequired', {}, language));
      return;
    }
    
    const result = await submitNewPassword(email, resetCode, newPassword);
    
    if (result.success) {
      // Return to sign in form
      setAuthState(AUTH_STATES.SIGNED_OUT);
    } else {
      setErrorMessage(result.error || 'Failed to reset password');
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="bg-primary p-6">
        <h2 className="text-2xl font-bold text-white">
          {authState === AUTH_STATES.FORGOT_PASSWORD
            ? t('login.resetPasswordTitle', {}, language)
            : t('login.signInTitle', {}, language)}
        </h2>
      </div>
      
      <div className="p-6">
        {errorMessage && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
            {errorMessage}
          </div>
        )}
        
        {successMessage && (
          <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
            {successMessage}
          </div>
        )}
        
        {authState === AUTH_STATES.SIGNED_OUT && (
          <form onSubmit={handleSignIn}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                {t('login.username', {}, language)}
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={t('login.usernamePlaceholder', {}, language)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                {t('login.password', {}, language)}
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t('login.passwordPlaceholder', {}, language)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div className="flex items-center justify-between mb-6">
              <button
                type="submit"
                disabled={loading}
                className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {loading ? t('login.signingIn', {}, language) : t('login.signIn', {}, language)}
              </button>
              
              <button
                type="button"
                onClick={() => setAuthState(AUTH_STATES.FORGOT_PASSWORD)}
                className="text-primary hover:underline text-sm"
              >
                {t('login.forgotPassword', {}, language)}
              </button>
            </div>
          </form>
        )}
        
        {authState === AUTH_STATES.FORGOT_PASSWORD && (
          <form onSubmit={handleResetPassword}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                {t('login.email', {}, language)}
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('login.emailPlaceholder', {}, language)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="resetCode">
                {t('login.resetCode', {}, language)}
              </label>
              <input
                id="resetCode"
                type="text"
                value={resetCode}
                onChange={(e) => setResetCode(e.target.value)}
                placeholder={t('login.resetCodePlaceholder', {}, language)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="newPassword">
                {t('login.newPassword', {}, language)}
              </label>
              <input
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder={t('login.newPasswordPlaceholder', {}, language)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
            
            <div className="flex items-center justify-between mb-6">
              <button
                type="submit"
                disabled={loading}
                className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {loading ? t('login.resetting', {}, language) : t('login.resetPassword', {}, language)}
              </button>
              
              <button
                type="button"
                onClick={() => setAuthState(AUTH_STATES.SIGNED_OUT)}
                className="flex items-center"
              >
                <span className="text-primary hover:underline text-sm">
                  {t('login.backToSignIn', {}, language)}
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
