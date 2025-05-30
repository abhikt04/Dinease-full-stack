import React, { useContext, useState } from 'react';
import { AdminContext } from '../context/AdminContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Login = () => {
  const { setAToken, backendUrl } = useContext(AdminContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setError('');

    // Check for empty fields
    if (!email.trim() || !password.trim()) {
      toast.warning('Please fill in all details');
      return;
    }

    try {
      const response = await fetch(`${backendUrl}/api/admin/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        console.log("Token received from backend:", data.token);
        setAToken(data.token);
        localStorage.setItem('aToken', data.token); // Store in localStorage ✅
        toast.success('Login Successful ✅');

        // Redirect after a short delay
        setTimeout(() => navigate('/admin-dashboard'));
      } else {
        setError(data.message || 'Login failed');
        toast.error(data.message || 'Invalid email or password ❌');
      }
    } catch (err) {
      console.error('Login Error:', err);
      setError('Something went wrong');
      toast.error('Something went wrong');
    }
  };

  return (
    <>
      <form
        onSubmit={onSubmitHandler}
        className="flex items-center justify-center min-h-screen bg-white"
      >
        <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
          <h2 className="text-2xl font-bold text-center mb-6">
            <span className="text-[#E08C30]">Admin</span>{' '}
            <span className="text-gray-800">Login</span>
          </h2>

          {error && (
            <p className="text-red-600 mb-4 text-center font-medium">{error}</p>
          )}

          <div className="space-y-5">
            <div>
              <label
                className="block text-gray-700 font-medium mb-1"
                htmlFor="email"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="example123@gmail.com"
                required
              />
            </div>

            <div>
              <label
                className="block text-gray-700 font-medium mb-1"
                htmlFor="password"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your password"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#E08C30] text-white py-2 rounded-md hover:bg-orange-700 transition duration-200 font-medium"
            >
              Login
            </button>
          </div>
        </div>
      </form>

      {/* ToastContainer */}
      
    </>
  );
};

export default Login;
