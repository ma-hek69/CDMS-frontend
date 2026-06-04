import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useVerifyOtp } from '../hooks/auth-hooks';

export default function OtpVerification() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;
  
  const { verifyOtp, isLoading, error, isError, isSuccess } = useVerifyOtp();
  
  // Check if email is NOT available, then navigate to register
  useEffect(() => {
    if (!email) {
      navigate('/register');
    }
  }, [email, navigate]);

  // Handle successful OTP verification
  useEffect(() => {
    if (isSuccess) {
      navigate('/cooperative-form', { state: { email } });
    }
  }, [isSuccess, navigate, email]);

  const [otp, setOtp] = useState(new Array(6).fill(''));
  const inputsRef = useRef([]);

  const handleChange = (e, idx) => {
    const val = e.target.value;
    if (/^\d?$/.test(val)) {
      const newOtp = [...otp];
      newOtp[idx] = val;
      setOtp(newOtp);
      if (val && idx < 5) {
        inputsRef.current[idx + 1].focus();
      }
    }
  };

  const handleKeyDown = (e, idx) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      inputsRef.current[idx - 1].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (otp.some(d => d === '')) {
      alert('Please enter complete OTP');
      return;
    }
    
    try {
      await verifyOtp({ email, otp: otp.join('') });
      // Success handling is done in useEffect
    } catch (err) {
      console.error('OTP verification failed:', err);
    }
  };

  // Return null if email is NOT available
  if (!email) return null;

  return (
    <div className="flex items-center justify-center bg-gray-50 p-8 lg:p-12">
      <div className="bg-white rounded-lg p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#022B69]">
          Please Enter OTP from your Entered Email
        </h2>
        
        {/* Display error if exists */}
        {isError && (
          <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded">
            {error?.message || 'OTP verification failed'}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 flex flex-col items-center">
          <p className="mb-4 text-center">Enter the 6-digit OTP sent to {email}</p>
          <div className="flex space-x-2 mb-4">
            {otp.map((digit, idx) => (
              <input
                key={idx}
                type="text"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(e, idx)}
                onKeyDown={e => handleKeyDown(e, idx)}
                ref={el => inputsRef.current[idx] = el}
                className="w-12 h-12 text-center border rounded text-xl focus:outline-none focus:ring-2 focus:ring-[#022B69]"
                inputMode="numeric"
                pattern="\d*"
                autoFocus={idx === 0}
              />
            ))}
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#022B69] text-white py-2 rounded hover:bg-opacity-90 disabled:opacity-50 transition"
          >
            {isLoading ? 'Verifying...' : 'Verify OTP'}
          </button>
        </form>
      </div>
    </div>
  );
}