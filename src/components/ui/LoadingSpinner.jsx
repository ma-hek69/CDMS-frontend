// src/components/ui/LoadingSpinner.jsx
import React from 'react';

const LoadingSpinner = ({ 
  size = 'md', 
  message = 'Loading...', 
  className = '',
  fullScreen = true,
  color = 'blue' 
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  const colorClasses = {
    blue: 'border-blue-700',
    gray: 'border-gray-500',
    white: 'border-white',
    green: 'border-green-600',
    red: 'border-red-600'
  };

  const spinnerClass = `${sizeClasses[size]} ${colorClasses[color]} border-2 border-t-transparent rounded-full animate-spin`;

  const content = (
    <div className={`text-center ${className}`}>
      <div className={`${spinnerClass} mx-auto`} />
      {message && (
        <p className="mt-4 text-sm text-gray-600 animate-pulse">
          {message}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-4">
      {content}
    </div>
  );
};

// Inline spinner for buttons and small spaces
export const InlineSpinner = ({ size = 'sm', color = 'white', className = '' }) => (
  <div className={`${className}`}>
    <div className={`${size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} ${color === 'white' ? 'border-white' : 'border-current'} border-2 border-t-transparent rounded-full animate-spin`} />
  </div>
);

// Loading overlay for specific sections
export const LoadingOverlay = ({ isLoading, children, message = 'Loading...' }) => (
  <div className="relative">
    {children}
    {isLoading && (
      <div className="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10">
        <LoadingSpinner 
          size="md" 
          message={message} 
          fullScreen={false} 
          className="text-gray-700"
        />
      </div>
    )}
  </div>
);

export default LoadingSpinner;