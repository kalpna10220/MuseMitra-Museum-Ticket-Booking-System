import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/museums');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full px-4 py-3 bg-[#F9F8F6] border border-[#D9CFC7] rounded-xl text-[#2D2417] placeholder-[#B0A89E] focus:outline-none focus:border-[#C9B59C] transition-colors";

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F9F8F6] px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <span className="text-4xl">🏛️</span>
            <span className="text-3xl font-bold bg-gradient-to-r from-[#8B6F47] to-[#C9B59C] bg-clip-text text-transparent">MuseMitra</span>
          </Link>
          <h1 className="text-2xl font-bold text-[#2D2417] mt-2">Create an account</h1>
          <p className="text-[#6B5D4F] mt-1">Join MuseMitra and explore museums</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-[#D9CFC7] rounded-2xl p-8 space-y-5 shadow-xl shadow-[#D9CFC7]/20">
          {error && <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">{error}</div>}
          <div>
            <label htmlFor="reg-name" className="block text-sm font-medium text-[#4A3D30] mb-1">Full Name</label>
            <input id="reg-name" type="text" value={name} onChange={(e) => setName(e.target.value)} required placeholder="John Doe" className={inputClass} />
          </div>
          <div>
            <label htmlFor="reg-email" className="block text-sm font-medium text-[#4A3D30] mb-1">Email</label>
            <input id="reg-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" className={inputClass} />
          </div>
          <div>
            <label htmlFor="reg-password" className="block text-sm font-medium text-[#4A3D30] mb-1">Password</label>
            <input id="reg-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="At least 6 characters" className={inputClass} />
          </div>
          <div>
            <label htmlFor="reg-confirm" className="block text-sm font-medium text-[#4A3D30] mb-1">Confirm Password</label>
            <input id="reg-confirm" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required placeholder="Repeat your password" className={inputClass} />
          </div>
          <button type="submit" disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-[#C9B59C] to-[#B09A7E] text-white font-semibold rounded-xl hover:from-[#B09A7E] hover:to-[#9A8268] transition-all duration-200 shadow-lg shadow-[#C9B59C]/20 disabled:opacity-50">
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
          <p className="text-center text-sm text-[#6B5D4F]">
            Already have an account?{' '}
            <Link to="/login" className="text-[#8B6F47] hover:text-[#6B4C2A] font-medium">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
