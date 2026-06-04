import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRegister } from '../hooks/auth-hooks';
import toast from 'react-hot-toast';

export default function EmailRegistrationForm() {
  const [email, setEmail] = useState('');
  const [localError, setLocalError] = useState('');
  
  const navigate = useNavigate();

  const { register, isLoading, error, isError, isSuccess } = useRegister();

  // Navigate on successful registration
  useEffect(() => {
    if (isSuccess) {
      toast.success('Registration successful! Please check your email for the OTP.');
      navigate('/verify-otp', { state: { email } });
    }
  }, [isSuccess, navigate, email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setLocalError('');
    
    if (!email.trim()) {
      setLocalError('Email is required');
      return;
    }

    try {
      // Send the raw string email, NOT an object
      await register(email);
    } catch (err) {
      console.error('Registration failed:', err);
      toast.error(err.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="flex items-center justify-center bg-gray-50 p-8 lg:p-12">
      <div className="bg-white rounded-lg p-8 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#022B69]">
          Sign Up with Email
        </h2>
        
        {(isError || localError) && (
          <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded">
            {error?.message || localError}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <label className="block mb-2 font-semibold text-gray-700">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full p-2 border rounded mb-4 focus:outline-none focus:ring-2 focus:ring-[#022B69]"
            placeholder="Enter your email"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#022B69] text-white py-2 rounded hover:bg-opacity-90 disabled:opacity-50 transition"
          >
            {isLoading ? 'Sending...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
}
