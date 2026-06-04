import { useState, useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useLocation, useNavigate } from 'react-router-dom';

export default function CompleteRegistrationForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;
  
//   useEffect(() => {
//     if (!email) navigate('/register');
//   }, [email, navigate]);

  const [formData, setFormData] = useState({
    email: email || '',
    name: '',
    password: '',
  });

  // Fixed: Use options object format
  const mutation = useMutation({
    // mutationFn: CompleteRegistrationForm,
    onSuccess: () => {
      alert('Registration complete! Please login.');
      navigate('/login');
    },
    onError: (error) => alert(error.message),
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

//   if (!email) return null;

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto p-4 space-y-4">
      <div>
        <label className="block mb-1 font-semibold">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          disabled
          className="w-full p-2 border rounded bg-gray-100"
        />
      </div>
      <div>
        <label className="block mb-1 font-semibold">Full Name</label>
        <input
          type="text"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          placeholder="Enter your full name"
        />
      </div>
      <div>
        <label className="block mb-1 font-semibold">Password</label>
        <input
          type="password"
          name="password"
          required
          value={formData.password}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          placeholder="Create a password"
        />
      </div>
      <button
        type="submit"
        disabled={mutation.isPending}
        className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 disabled:opacity-50"
      >
        {mutation.isPending ? 'Registering...' : 'Complete Registration'}
      </button>
    </form>
  );
}