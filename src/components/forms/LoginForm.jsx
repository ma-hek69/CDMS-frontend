import React, { useState } from 'react';
import Logo from '../../assets/coop.jpg'; // Adjust path as needed
import { useNavigate } from 'react-router-dom';

const LoginForm = ({
  onSubmit = () => {},
  title = "Login to Your Account",
  className = "",
  emailPlaceholder = "you@example.com",
  passwordPlaceholder = "••••••••",
  buttonText = "Sign In",
  error = "",
  isLoading = false,
  disabled = false
}) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false); // <-- added state here
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (fieldErrors[name]) {
      setFieldErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, formData[name]);
  };

  const validateField = (name, value) => {
    const newErrors = { ...fieldErrors };

    switch (name) {
      case 'email':
        if (!value) {
          newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          newErrors.email = 'Please enter a valid email';
        } else {
          delete newErrors.email;
        }
        break;
      case 'password':
        if (!value) {
          newErrors.password = 'Password is required';
        } else if (value.length < 6) {
          newErrors.password = 'Password must be at least 6 characters';
        } else {
          delete newErrors.password;
        }
        break;
      default:
        break;
    }

    setFieldErrors(newErrors);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setFieldErrors(newErrors);
    setTouched({ email: true, password: true });

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const getFieldClassName = (fieldName) => {
    const baseClass =
      "w-full px-4 py-3 border-2 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 bg-white";
    const hasError = fieldErrors[fieldName] && touched[fieldName];
    const errorClass = hasError
      ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
      : 'border-gray-200 hover:border-gray-300';
    const disabledClass = (isLoading || disabled) ? 'bg-gray-50 cursor-not-allowed opacity-60' : '';

    return `${baseClass} ${errorClass} ${disabledClass}`;
  };

  return (
    <div className={`flex min-h-4/5 ${className}`}>
      {/* Welcome Section */}
      <div className="hidden lg:flex flex-1 items-center justify-center rounded-2xl bg-[#022B69] overflow-hidden">
        <div className="relative z-10 text-center text-white p-2">
          <img src={Logo} alt="logo" className="w-24 h-24 mx-auto mb-4" />
          <h5 className="lg:text-2xl font-bold mb-6 leading-tight">
            Welcome to <span className="text-white">Our Platform</span>
          </h5>
          <p className="text-lg text-blue-100 mb-8 max-w-md mx-auto leading-relaxed">
            Are you a authorized person for a financial cooperative and wish to register your Financial Cooperative now? Please be sure, you are allowed to login into the system once your financial cooperative's data has been reviewed and verified from CDMS. Register your financial cooperative now. (के तपाईं वित्तीय सहकारीको लागि अधिकृत व्यक्ति हुनुहुन्छ र अहिले नै आफ्नो वित्तीय सहकारी दर्ता गर्न चाहनुहुन्छ? कृपया सुनिश्चित गर्नुहोस् कि तपाईंको वित्तीय सहकारीको डेटा CDMS बाट समीक्षा र प्रमाणित भएपछि तपाईंलाई प्रणालीमा लगइन गर्न अनुमति छ। अहिले नै आफ्नो वित्तीय सहकारी दर्ता गर्नुहोस् । )
          </p>
        </div>
      </div>

      {/* Login Form Section */}
      <div className="w-full lg:flex-1 flex items-center justify-center ml-0">
        <div className="w-full max-w-md">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100"
            noValidate
          >
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-[#022B69] rounded-full mx-auto mb-2 flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-1">{title}</h2>
              <p className="text-gray-500 text-sm">Please sign in to your account</p>
            </div>

            {error && (
              <div
                className="mb-4 p-3 bg-red-50 border-l-4 border-red-400 rounded-r-lg"
                role="alert"
                aria-live="assertive"
              >
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg
                      className="h-5 w-5 text-red-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg
                      className="h-5 w-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207"
                      />
                    </svg>
                  </div>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`${getFieldClassName('email')} pl-10`}
                    placeholder={emailPlaceholder}
                    disabled={isLoading || disabled}
                    autoComplete="email"
                    aria-invalid={!!fieldErrors.email}
                    aria-describedby="email-error"
                    required
                  />
                </div>
                {fieldErrors.email && touched.email && (
                  <p
                    id="email-error"
                    className="mt-2 text-sm text-red-600 flex items-center"
                    role="alert"
                  >
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {fieldErrors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg
                      className="h-5 w-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                  </div>

                  {/* Password input */}
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"} // toggle here
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className={`${getFieldClassName('password')} pl-10 pr-10`} // add padding right for icon
                    placeholder={passwordPlaceholder}
                    disabled={isLoading || disabled}
                    autoComplete="current-password"
                    aria-invalid={!!fieldErrors.password}
                    aria-describedby="password-error"
                    required
                  />

                  {/* Eye toggle button */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 focus:outline-none"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 011.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" />
                      </svg>
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
                {fieldErrors.password && touched.password && (
                  <p
                    id="password-error"
                    className="mt-2 text-sm text-red-600 flex items-center"
                    role="alert"
                  >
                    <svg
                      className="w-4 h-4 mr-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              {/* Forgot password */}
              <div className="flex items-center justify-between pt-1 pb-1">
                <button
                  type="button"
                  className="text-sm text-blue-600 hover:text-blue-800 focus:outline-none focus:underline transition-colors duration-200"
                  disabled={isLoading || disabled}
                  onClick={() => navigate('/forgot-password')}
                >
                  Forgot password?
                </button>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={isLoading || disabled}
              className={`w-full py-3 px-4 text-sm font-semibold rounded-lg transition-all duration-200 transform text-center ${
                isLoading || disabled
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-[#022B69] text-white focus:outline-none focus:ring-4 focus:ring-blue-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl'
              }`}
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Signing In...
                </span>
              ) : (
                buttonText
              )}
            </button>

            {/* Signup link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{' '}
                <button
                  type="button"
                  className="text-blue-600 hover:text-blue-800 font-semibold focus:outline-none focus:underline transition-colors duration-200"
                  onClick={() => navigate('/register')}
                >
                  Register your financial cooperative now
                </button>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
