// src/components/ui/ErrorBoundary.jsx
import React from 'react';

// Main Error Boundary Class Component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false, 
      error: null, 
      errorInfo: null 
    };
  }

  static getDerivedStateFromError(error) {
    // Update state so the next render will show the fallback UI
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error details
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    this.setState({
      error: error,
      errorInfo: errorInfo
    });

    // Log to external error reporting service (uncomment when needed)
    // this.logErrorToService(error, errorInfo);
  }

  // Optional: Log errors to external service
  logErrorToService = (error, errorInfo) => {
    // Example implementations:
    // Sentry.captureException(error, { extra: errorInfo });
    // LogRocket.captureException(error);
    // Custom API call to your error tracking service
    console.log('Logging error to external service:', { error, errorInfo });
  };

  handleReload = () => {
    window.location.reload();
  };

  handleReset = () => {
    this.setState({ 
      hasError: false, 
      error: null, 
      errorInfo: null 
    });
  };

  render() {
    if (this.state.hasError) {
      // Use custom fallback if provided, otherwise use default
      if (this.props.fallback) {
        return this.props.fallback;
      }

      if (this.props.FallbackComponent) {
        return (
          <this.props.FallbackComponent
            error={this.state.error}
            errorInfo={this.state.errorInfo}
            resetError={this.handleReset}
            reloadPage={this.handleReload}
          />
        );
      }

      // Default fallback UI
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
          <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg 
                className="w-8 h-8 text-red-600" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" 
                />
              </svg>
            </div>
            
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              {this.props.title || "Oops! Something went wrong"}
            </h2>
            
            <p className="text-gray-600 mb-6">
              {this.props.message || "We're sorry, but an unexpected error occurred. Please try refreshing the page or contact support if the problem persists."}
            </p>

            <div className="space-y-3">
              <button
                onClick={this.handleReload}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-150 font-medium"
              >
                Reload Page
              </button>
              
              <button
                onClick={this.handleReset}
                className="w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition duration-150 font-medium"
              >
                Try Again
              </button>

              {this.props.onContactSupport && (
                <button
                  onClick={this.props.onContactSupport}
                  className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-150 font-medium"
                >
                  Contact Support
                </button>
              )}
            </div>

            {/* Error details in development */}
            {(process.env.NODE_ENV === 'development' || this.props.showErrorDetails) && this.state.error && (
              <details className="mt-6 text-left">
                <summary className="cursor-pointer text-sm font-medium text-gray-700 hover:text-gray-900 focus:outline-none">
                  Error Details (Development)
                </summary>
                <div className="mt-2 p-3 bg-gray-100 rounded-md text-xs">
                  <div className="font-medium text-red-600 mb-2">Error:</div>
                  <pre className="whitespace-pre-wrap text-gray-800 mb-3 overflow-auto">
                    {this.state.error.toString()}
                  </pre>
                  
                  {this.state.errorInfo && (
                    <>
                      <div className="font-medium text-red-600 mb-2">Component Stack:</div>
                      <pre className="whitespace-pre-wrap text-gray-800 text-xs overflow-auto">
                        {this.state.errorInfo.componentStack}
                      </pre>
                    </>
                  )}

                  {this.state.error.stack && (
                    <>
                      <div className="font-medium text-red-600 mb-2 mt-3">Stack Trace:</div>
                      <pre className="whitespace-pre-wrap text-gray-800 text-xs overflow-auto">
                        {this.state.error.stack}
                      </pre>
                    </>
                  )}
                </div>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Functional Error Fallback Component
export const ErrorFallback = ({ 
  error, 
  resetErrorBoundary,
  errorInfo,
  title = "Something went wrong",
  message = "An unexpected error occurred. Please try again.",
  showErrorDetails = false,
  onContactSupport
}) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-6 text-center">
      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg 
          className="w-8 h-8 text-red-600" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" 
          />
        </svg>
      </div>
      
      <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
      <p className="text-gray-600 mb-6">{message}</p>

      <div className="space-y-3">
        <button
          onClick={resetErrorBoundary}
          className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-150 font-medium"
        >
          Try Again
        </button>
        
        <button
          onClick={() => window.location.reload()}
          className="w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition duration-150 font-medium"
        >
          Reload Page
        </button>

        {onContactSupport && (
          <button
            onClick={onContactSupport}
            className="w-full px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition duration-150 font-medium"
          >
            Contact Support
          </button>
        )}
      </div>

      {/* Error details in development */}
      {(process.env.NODE_ENV === 'development' || showErrorDetails) && error && (
        <details className="mt-6 text-left">
          <summary className="cursor-pointer text-sm font-medium text-gray-700 hover:text-gray-900 focus:outline-none">
            Error Details (Development)
          </summary>
          <div className="mt-2 p-3 bg-gray-100 rounded-md text-xs">
            <pre className="whitespace-pre-wrap text-gray-800 overflow-auto">
              {error.toString()}
            </pre>
            {error.stack && (
              <>
                <div className="font-medium text-red-600 mb-2 mt-3">Stack Trace:</div>
                <pre className="whitespace-pre-wrap text-gray-800 text-xs overflow-auto">
                  {error.stack}
                </pre>
              </>
            )}
          </div>
        </details>
      )}
    </div>
  </div>
);

// Compact Error Fallback for smaller components
export const CompactErrorFallback = ({ 
  error, 
  resetErrorBoundary, 
  message = "Something went wrong" 
}) => (
  <div className="bg-red-50 border border-red-200 rounded-md p-4 m-4">
    <div className="flex">
      <div className="flex-shrink-0">
        <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
        </svg>
      </div>
      <div className="ml-3">
        <h3 className="text-sm font-medium text-red-800">{message}</h3>
        <div className="mt-2">
          <button
            onClick={resetErrorBoundary}
            className="text-sm bg-red-100 text-red-800 px-2 py-1 rounded hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500"
          >
            Try again
          </button>
        </div>
        {process.env.NODE_ENV === 'development' && error && (
          <details className="mt-2">
            <summary className="text-xs text-red-700 cursor-pointer">Show error</summary>
            <pre className="text-xs text-red-700 mt-1 whitespace-pre-wrap overflow-auto">
              {error.toString()}
            </pre>
          </details>
        )}
      </div>
    </div>
  </div>
);

// Higher-order component for easy wrapping
export const withErrorBoundary = (Component, errorBoundaryProps = {}) => {
  const WrappedComponent = (props) => (
    <ErrorBoundary {...errorBoundaryProps}>
      <Component {...props} />
    </ErrorBoundary>
  );

  WrappedComponent.displayName = `withErrorBoundary(${Component.displayName || Component.name})`;
  return WrappedComponent;
};

// Hook for programmatic error throwing (useful for testing)
export const useThrowError = () => {
  const [, setState] = React.useState();
  return React.useCallback((error) => {
    setState(() => {
      throw error;
    });
  }, []);
};

export default ErrorBoundary;

// Usage Examples:

/*
// 1. Basic Usage
import ErrorBoundary from './components/ui/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <YourComponent />
    </ErrorBoundary>
  );
}

// 2. With Custom Props
function App() {
  return (
    <ErrorBoundary
      title="Application Error"
      message="The application encountered an error. Our team has been notified."
      onContactSupport={() => window.open('/support', '_blank')}
    >
      <YourComponent />
    </ErrorBoundary>
  );
}

// 3. With Custom Fallback Component
import { ErrorFallback } from './components/ui/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <YourComponent />
    </ErrorBoundary>
  );
}

// 4. Using HOC
import { withErrorBoundary } from './components/ui/ErrorBoundary';

const SafeComponent = withErrorBoundary(YourComponent, {
  title: "Component Error",
  message: "This component failed to load."
});

// 5. Multiple Error Boundaries for Different Sections
function App() {
  return (
    <div>
      <ErrorBoundary title="Navigation Error">
        <Navigation />
      </ErrorBoundary>
      
      <ErrorBoundary 
        title="Content Error"
        FallbackComponent={CompactErrorFallback}
      >
        <MainContent />
      </ErrorBoundary>
      
      <ErrorBoundary title="Sidebar Error">
        <Sidebar />
      </ErrorBoundary>
    </div>
  );
}

// 6. Testing Error Boundaries
import { useThrowError } from './components/ui/ErrorBoundary';

function TestComponent() {
  const throwError = useThrowError();
  
  return (
    <button onClick={() => throwError(new Error('Test error'))}>
      Throw Test Error
    </button>
  );
}
*/