// src/pages/LoginPage.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useLogin, useAuth } from '../hooks/auth-hooks';
import LoginForm from '../components/forms/LoginForm';

const LoginPage = () => {
  const [localError, setLocalError] = useState('');
  const navigate = useNavigate();
  
  const { login, isLoading, error, isError, isSuccess } = useLogin();
  const { isAuthenticated } = useAuth();
  
  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);
  
  // Handle login success
  useEffect(() => {
    if (isSuccess) {
      toast.success('Login successful!');
      navigate('/dashboard');
    }
  }, [isSuccess, navigate]);
  
  // Handle login errors
  useEffect(() => {
    if (isError && error) {
      let errorMessage = 'Login failed. Please try again.';
      
      // Handle different error types
      if (error.message?.includes('401') || error.message?.includes('credentials')) {
        errorMessage = 'Email or password is incorrect';
      } else if (error.message?.includes('429')) {
        errorMessage = 'Too many login attempts. Please try again later.';
      } else if (error.message?.includes('500')) {
        errorMessage = 'Server error. Please try again later.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      toast.error(errorMessage);
      setLocalError(errorMessage);
    }
  }, [isError, error]);
  
  const handleLogin = async (formData) => {
    // Clear previous errors
    setLocalError('');
    
    try {
      await login(formData);
      // Success handling is done in useEffect
    } catch (err) {
      // Error handling is done in useEffect
      console.error('Login failed:', err);
    }
  };
  
  const handleFormChange = () => {
    // Clear errors when user starts typing
    if (localError) {
      setLocalError('');
    }
   
  };

  return (
    <div className="flex items-center justify-center bg-gray-50 p-8 lg:p-12">
      <LoginForm
        onSubmit={handleLogin}
        onChange={handleFormChange}
        title="Sign In to Your Account"
        emailPlaceholder="Enter your email"
        passwordPlaceholder="Enter your password"
        buttonText={isLoading ? "Signing In..." : "Sign In"}
        error={localError}
        disabled={isLoading}
      />
    </div>
  );
};

export default LoginPage;