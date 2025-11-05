import { useState, useEffect, createContext, useContext } from 'react';

// Authentication states
export const AUTH_STATES = {
  SIGNED_OUT: 'signedOut',
  SIGNED_IN: 'signedIn',
  FORGOT_PASSWORD: 'forgotPassword',
  RESET_PASSWORD: 'resetPassword'
};

// Create context for Cognito authentication
const CognitoContext = createContext();

// Cognito authentication provider component
export const CognitoAuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState(AUTH_STATES.SIGNED_OUT);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check for existing session on component mount
  useEffect(() => {
    checkAuthState();
  }, []);

  // Check if user is already authenticated
  const checkAuthState = async () => {
    try {
      setLoading(true);
      
      // In a real implementation, this would check with AWS Cognito
      // For this demo, we'll check localStorage
      const storedUser = localStorage.getItem('alhambra_user');
      
      if (storedUser) {
        const userData = JSON.parse(storedUser);
        setUser(userData);
        setAuthState(AUTH_STATES.SIGNED_IN);
      } else {
        setAuthState(AUTH_STATES.SIGNED_OUT);
      }
    } catch (err) {
      console.error('Error checking authentication state:', err);
      setError(err.message);
      setAuthState(AUTH_STATES.SIGNED_OUT);
    } finally {
      setLoading(false);
    }
  };

  // Sign in function
  const signIn = async (username, password) => {
    try {
      setLoading(true);
      
      // In a real implementation, this would call AWS Cognito
      // For this demo, we'll simulate authentication
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simple validation
      if (!username || !password) {
        throw new Error('Username and password are required');
      }
      
      // Demo credentials check
      if (username === 'demo@alhambrabank.com' && password === 'Password123') {
        const userData = {
          username,
          name: 'Demo User',
          email: username,
          sub: 'demo-user-id',
          created_at: new Date().toISOString()
        };
        
        // Store in localStorage for persistence
        localStorage.setItem('alhambra_user', JSON.stringify(userData));
        
        setUser(userData);
        setAuthState(AUTH_STATES.SIGNED_IN);
        return { success: true };
      } else {
        throw new Error('Invalid username or password');
      }
    } catch (err) {
      console.error('Error signing in:', err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Sign out function
  const signOut = async () => {
    try {
      setLoading(true);
      
      // In a real implementation, this would call AWS Cognito
      // For this demo, we'll just clear localStorage
      localStorage.removeItem('alhambra_user');
      
      setUser(null);
      setAuthState(AUTH_STATES.SIGNED_OUT);
      return { success: true };
    } catch (err) {
      console.error('Error signing out:', err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Forgot password function
  const forgotPassword = async (username) => {
    try {
      setLoading(true);
      
      // In a real implementation, this would call AWS Cognito
      // For this demo, we'll just simulate the process
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simple validation
      if (!username) {
        throw new Error('Username is required');
      }
      
      // Set auth state to forgot password
      setAuthState(AUTH_STATES.FORGOT_PASSWORD);
      
      return { success: true };
    } catch (err) {
      console.error('Error initiating forgot password:', err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Submit new password function
  const submitNewPassword = async (username, code, newPassword) => {
    try {
      setLoading(true);
      
      // In a real implementation, this would call AWS Cognito
      // For this demo, we'll just simulate the process
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simple validation
      if (!username || !code || !newPassword) {
        throw new Error('Username, code, and new password are required');
      }
      
      // Set auth state back to signed out
      setAuthState(AUTH_STATES.SIGNED_OUT);
      
      return { success: true };
    } catch (err) {
      console.error('Error submitting new password:', err);
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  // Context value
  const value = {
    authState,
    user,
    loading,
    error,
    signIn,
    signOut,
    forgotPassword,
    submitNewPassword
  };

  return (
    <CognitoContext.Provider value={value}>
      {children}
    </CognitoContext.Provider>
  );
};

// Custom hook to use Cognito authentication
export const useCognitoAuth = () => {
  const context = useContext(CognitoContext);
  
  if (!context) {
    // If no provider is found, return a mock implementation
    // This allows the components to work even without the provider
    return {
      authState: AUTH_STATES.SIGNED_OUT,
      user: null,
      loading: false,
      error: null,
      signIn: async () => ({ success: false, error: 'Auth provider not found' }),
      signOut: async () => ({ success: false, error: 'Auth provider not found' }),
      forgotPassword: async () => ({ success: false, error: 'Auth provider not found' }),
      submitNewPassword: async () => ({ success: false, error: 'Auth provider not found' })
    };
  }
  
  return context;
};
