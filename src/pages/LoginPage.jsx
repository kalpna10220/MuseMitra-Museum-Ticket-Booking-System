import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/museums');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9F8F6] px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <span className="text-4xl">🏛️</span>
            <span className="text-3xl font-bold bg-gradient-to-r from-[#8B6F47] to-[#C9B59C] bg-clip-text text-transparent">
              MuseMitra
            </span>
          </Link>
          <h1 className="text-2xl font-bold text-[#2D2417] mt-2">Welcome back</h1>
          <p className="text-[#6B5D4F] mt-1">Sign in to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-[#D9CFC7] rounded-2xl p-8 space-y-5 shadow-xl shadow-[#D9CFC7]/20">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>
          )}
          <div>
            <label htmlFor="login-email" className="block text-sm font-medium text-[#4A3D30] mb-1">Email</label>
            <input id="login-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com"
              className="w-full px-4 py-3 bg-[#F9F8F6] border border-[#D9CFC7] rounded-xl text-[#2D2417] placeholder-[#B0A89E] focus:outline-none focus:border-[#C9B59C] transition-colors" />
          </div>
          <div>
            <label htmlFor="login-password" className="block text-sm font-medium text-[#4A3D30] mb-1">Password</label>
            <input id="login-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••"
              className="w-full px-4 py-3 bg-[#F9F8F6] border border-[#D9CFC7] rounded-xl text-[#2D2417] placeholder-[#B0A89E] focus:outline-none focus:border-[#C9B59C] transition-colors" />
          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-[#C9B59C] to-[#B09A7E] text-white font-semibold rounded-xl hover:from-[#B09A7E] hover:to-[#9A8268] transition-all duration-200 shadow-lg shadow-[#C9B59C]/20 disabled:opacity-50">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
          <p className="text-center text-sm text-[#6B5D4F]">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#8B6F47] hover:text-[#6B4C2A] font-medium">Sign up</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
