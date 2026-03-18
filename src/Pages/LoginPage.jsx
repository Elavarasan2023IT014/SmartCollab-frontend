import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Sparkles, CheckCircle } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom'; // ← Added useSearchParams
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from 'axios';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const [searchParams] = useSearchParams(); // ← To read ?redirect=invite

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Please fill in both email and password.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('https://smartcollab-backend.onrender.com/api/auth/login', {
        email: email.trim(),
        password,
      });

      const { token, user } = response.data;

      if (token) {
        localStorage.setItem('authToken', token);
        localStorage.setItem('user', JSON.stringify(user));
      }

      toast.success('Login successful! Welcome back 👋');

      // === NEW: Handle pending project invitation ===
      const pendingToken = localStorage.getItem('pendingInviteToken');
      if (pendingToken) {
        try {
          await axios.post(
            `https://smartcollab-backend.onrender.com/api/projects/invite/accept/${pendingToken}`,
            {},
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          localStorage.removeItem('pendingInviteToken'); // Clean up
        } catch (err) {
          const msg = err.response?.data?.message || 'Failed to accept invitation';
          toast.error(msg);
          localStorage.removeItem('pendingInviteToken'); // Clean up even on error
        }
      }

      // Redirect after a short delay to let toasts show
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);

    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Invalid email or password. Please try again.';

      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ToastContainer position="top-right" theme="light" autoClose={4000} />

      <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="absolute top-8 left-8 flex items-center space-x-3">
          <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-black">CollabFlow</span>
        </div>

        {/* Main Card */}
        <div className="w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="grid lg:grid-cols-2">
            {/* Left Side: Features */}
            <div className="bg-black text-white p-10 lg:p-12 flex flex-col justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-6 leading-tight">
                  Welcome Back to Smart Collaboration
                </h1>
                <p className="text-gray-400 text-lg mb-10">
                  Connect with your team, manage tasks, and stay productive all in one place.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-white bg-opacity-10 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-1">Real-time Messaging</h3>
                      <p className="text-gray-400">Stay connected with instant chat and notifications</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-white bg-opacity-10 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-1">Task Management</h3>
                      <p className="text-gray-400">Organize and track your work effortlessly</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-white bg-opacity-10 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-1">Smart Notifications</h3>
                      <p className="text-gray-400">Never miss what matters most</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 w-20 h-1 bg-white opacity-20"></div>
            </div>

            {/* Right Side: Login Form */}
            <div className="p-10 lg:p-12 flex items-center">
              <div className="w-full max-w-md mx-auto">
                <div className="text-center lg:text-left mb-8">
                  <h2 className="text-3xl font-bold text-black mb-2">Sign In</h2>
                  <p className="text-gray-500">Enter your credentials to access your account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none placeholder-gray-400"
                        placeholder="you@example.com"
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        id="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full pl-12 pr-12 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none placeholder-gray-400"
                        placeholder="Enter your password"
                        required
                        disabled={loading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-black"
                        disabled={loading}
                      >
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
                        disabled={loading}
                      />
                      <span className="text-sm text-gray-600">Remember me</span>
                    </label>
                    <Link to="/forgot-password" className="text-sm font-medium text-black hover:underline">
                      Forgot password?
                    </Link>
                  </div>

                  {/* Sign In Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-black text-white py-3.5 rounded-lg font-medium hover:bg-gray-800 transition-all flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-md hover:shadow-lg group"
                  >
                    <span>{loading ? 'Signing In...' : 'Sign In'}</span>
                    {!loading && <ArrowRight className="w-5 w-5 group-hover:translate-x-1 transition-transform" />}
                  </button>
                </form>

                {/* Sign Up Link */}
                <div className="mt-6 text-center text-sm text-gray-600">
                  Don't have an account?{' '}
                  <Link to="/register" className="font-medium text-black hover:underline">
                    Sign up here
                  </Link>
                </div>

                {/* Terms & Privacy */}
                <p className="mt-8 text-xs text-center text-gray-500">
                  By signing in, you agree to our{' '}
                  <Link to="/terms" className="text-black hover:underline">Terms of Service</Link> and{' '}
                  <Link to="/privacy" className="text-black hover:underline">Privacy Policy</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}