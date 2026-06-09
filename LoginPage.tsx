import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Diamond, Eye, EyeOff, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const emailError = !email
    ? touched.email ? 'Please enter your email address.' : ''
    : !emailRegex.test(email) ? 'Please enter a valid email address.' : '';

  const passwordError = !password
    ? touched.password ? 'Please enter your password.' : ''
    : password.length < 6 ? 'Password must be at least 6 characters.' : '';

  const isValid = emailRegex.test(email) && password.length >= 6;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      login();
    }, 1200);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left - Fashion Visual */}
      <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-royal-950" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-96 h-96 bg-navy-400 rounded-full blur-[120px]" />
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-royal-500 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-navy-300 rounded-full blur-[80px]" />
        </div>
        
        {/* Pattern overlay */}
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        
        <div className="relative z-10 flex flex-col justify-center px-16 xl:px-24 w-full">
          <div className="flex items-center gap-4 mb-12">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-navy-400 to-royal-500 flex items-center justify-center shadow-2xl shadow-navy-500/40">
              <Diamond size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-white text-3xl font-bold tracking-wider">ASHTOM</h1>
              <p className="text-white/30 text-xs tracking-[0.3em] uppercase">by AMHUK Fashion</p>
            </div>
          </div>

          <h2 className="text-4xl xl:text-5xl font-bold text-white leading-tight mb-6 font-display">
            Return & Exchange<br />
            <span className="bg-gradient-to-r from-navy-300 to-royal-400 bg-clip-text text-transparent">
              ERP Dashboard
            </span>
          </h2>
          <p className="text-white/50 text-lg leading-relaxed max-w-lg mb-12">
            Manage returns, exchanges, refunds, and pickups with enterprise-grade efficiency. Built for modern D2C fashion brands.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 max-w-md">
            {[
              { label: 'Orders Managed', value: '50K+' },
              { label: 'Success Rate', value: '99.2%' },
              { label: 'Brands Trust Us', value: '200+' },
            ].map(stat => (
              <div key={stat.label} className="text-center p-4 rounded-2xl bg-white/5 border border-white/10">
                <p className="text-white text-2xl font-bold">{stat.value}</p>
                <p className="text-white/40 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 flex items-center gap-2 text-white/30 text-sm">
            <Sparkles size={14} />
            <span>Enterprise-grade • SOC2 Compliant • 99.99% Uptime</span>
          </div>
        </div>
      </div>

      {/* Right - Login Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-gray-50 relative">
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-10 right-10 w-32 h-32 bg-navy-200 rounded-full blur-[60px]" />
          <div className="absolute bottom-20 left-10 w-24 h-24 bg-royal-200 rounded-full blur-[50px]" />
        </div>

        <div className="w-full max-w-md relative z-10">
          {/* Mobile brand */}
          <div className="lg:hidden flex items-center gap-3 mb-10 justify-center">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-navy-500 to-royal-600 flex items-center justify-center">
              <Diamond size={22} className="text-white" />
            </div>
            <div>
              <h1 className="text-gray-900 text-xl font-bold tracking-wider">ASHTOM</h1>
              <p className="text-gray-400 text-[9px] tracking-[0.25em] uppercase">AMHUK Fashion</p>
            </div>
          </div>

          <div className="text-center lg:text-left mb-8">
            <h3 className="text-2xl font-bold text-gray-900">Welcome back</h3>
            <p className="text-gray-500 mt-2">Sign in to your admin dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@ashtom.in"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm
                  focus:border-navy-400 focus:ring-2 focus:ring-navy-100 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm
                    focus:border-navy-400 focus:ring-2 focus:ring-navy-100 transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={e => setRemember(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-navy-600 focus:ring-navy-500"
                />
                <span className="text-sm text-gray-600">Remember me</span>
              </label>
              <button type="button" className="text-sm text-navy-600 hover:text-navy-700 font-medium">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-navy-600 to-royal-600 text-white font-semibold
                hover:shadow-xl hover:shadow-navy-500/30 transition-all duration-300 flex items-center justify-center gap-2
                disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-400 text-xs">
              Protected by enterprise security • v2.4.1
            </p>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-navy-50 border border-navy-100">
            <p className="text-xs text-navy-700 font-medium text-center">
              💡 Demo: Click "Sign In" with any credentials to explore
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
