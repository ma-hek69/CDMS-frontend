import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { QUERY_CLIENT_CONFIG, ROUTES } from './config/constants';
import LoadingSpinner from './components/ui/LoadingSpinner';
import ErrorBoundary from './components/ui/ErrorBoundary';
import ProtectedRoute from './components/auth/ProtectedRoute';
import EmailRegistrationForm from './pages/Register';
import OtpVerification from './pages/VerifyOtp';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import { Toaster } from 'react-hot-toast';
import CooperativeVerificationPage from './components/ui/CooperativeVerification';
import CoopsAnalyzer from './components/CoopsAnalyzer';
import VerifyDetail from './pages/VerifyDetail';
import FiscalYearSetup from './pages/FiscalyearSetup';

// Lazy load components for code splitting
const LoginPage = React.lazy(() => import('./pages/LoginPage'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const CooperativeStepperForm = React.lazy(() => import('./pages/CooperativeStepperForm'));
const CooperativeDetail = React.lazy(() => import('./components/Reports/CooperativeDetails'));
const CompleteRegistrationForm = React.lazy(() => import('./pages/RegistrationForm'));
const NepalCooperativeTable = React.lazy(() => import('./components/Reports/CooperativeReport'));
const CooperativeListForReport = React.lazy(() => import('./components/Reports/CooperativeList'));
const CooperativeListForVerification = React.lazy(() => import('./pages/CooperativeTableContainer'));

// const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'));

// Create a query client instance
const queryClient = new QueryClient(QUERY_CLIENT_CONFIG);

// Loading fallback component


// Main App component
const App = () => {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <Router>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-grow">

              <Suspense fallback={<LoadingSpinner message="Loading application..." />}>
                <Routes>
                  {/* Public routes - only accessible when not authenticated */}
                  <Route
                    path={ROUTES.LOGIN}
                    element={
                      <LoginPage />
                    }
                  />

                  {/* Protected routes - only accessible when authenticated */}
                  <Route
                    path={ROUTES.DASHBOARD}
                    element={
                       <ProtectedRoute >
                        <Dashboard />
                      </ProtectedRoute>

                    }
                  />
                  <Route
                    path={ROUTES.REGISTER}
                    element={

                      <EmailRegistrationForm />

                    }
                  />
                  <Route
                    path={ROUTES.VERIFY_OTP}
                    element={
                      <OtpVerification />
                    }
                  />
                  <Route path={ROUTES.COOPERATIVE_DETAIL} element={<CooperativeDetail />} />

                  <Route
                    path={ROUTES.COMPLETE_REGISTRATION}
                    element={
                      <CompleteRegistrationForm />
                    }
                  />
                  <Route
                    path={'/reports/summary'}
                    element={
                      <ProtectedRoute>
                        <NepalCooperativeTable />
                      </ProtectedRoute>

                    }
                  />
                  <Route
                    path={'/cooperative-list'}
                    element={
                        <ProtectedRoute>
                        <CooperativeListForVerification />
                      </ProtectedRoute>

                    }
                  />
                  <Route
                    path={'/coops-analyzer'}
                    element={
                      <ProtectedRoute>
                        <CoopsAnalyzer />
                      </ProtectedRoute>

                    }
                  />
                  <Route
                    path={'/cooperative-verification/:id'}
                    element={
                      <ProtectedRoute>
                        <CooperativeVerificationPage />
                      </ProtectedRoute>

                    }
                  />
                   
                  <Route
                    path={'/reports/detail'}
                    element={
                      <ProtectedRoute>
                        <CooperativeListForReport />
                      </ProtectedRoute>
                    }
                  />

                    <Route
                    path="/verify-detail"
                    element={
                   <ProtectedRoute >
                   <VerifyDetail />
                   </ProtectedRoute>
                    }
                    />

                    <Route
                    path="/setup"
                    element={
                      <ProtectedRoute requiredRoles={['SuperAdmin']}>
                        <FiscalYearSetup />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path={'/cooperative-form'}
                    element={
                      <CooperativeStepperForm />
                    }
                  />

                  {/* Default redirect */}
                  <Route
                    path={ROUTES.HOME}
                    element={<Navigate to={ROUTES.DASHBOARD} replace />}
                  />

                  {/* 404 Page */}
                  {/* <Route 
                  path="*" 
                  element={
                    <Suspense fallback={<PageLoader message="Loading..." />}>
                      <NotFoundPage />
                    </Suspense>
                  } 
                /> */}
                </Routes>
              </Suspense>
            </main>

          </div>
          <Footer />
        </Router>
        <Toaster position="top-center" />


        {/* React Query Devtools - only in development */}
        <ReactQueryDevtools
          initialIsOpen={false}
          position="bottom-right"
          buttonStyle={{
            background: '#3B82F6',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            padding: '8px 12px',
            fontSize: '12px',
            fontWeight: '500',
          }}
        />

      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;