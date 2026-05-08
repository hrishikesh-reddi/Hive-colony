import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Hexagon, ArrowRight, Github, User as UserIcon, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAppContext } from '../context/AppContext';
import { authApi } from '../lib/api';
import toast from 'react-hot-toast';

export function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAppContext();
  const navigate = useNavigate();

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLogin) {
        const { token, user } = await authApi.login({ email, password });
        login(token, user);
        toast.success('Welcome back! 🐝', {
          style: { background: '#333', color: '#fff', borderRadius: '12px' },
        });
        navigate('/');
      } else {
        const { token, user } = await authApi.register({ username, email, password, displayName });
        login(token, user);
        toast.success('Account created! Welcome to Hive 🐝', {
          style: { background: '#333', color: '#fff', borderRadius: '12px' },
        });
        navigate('/');
      }
    } catch (err: any) {
      toast.error(err.message || 'Something went wrong', {
        style: { background: '#333', color: '#fff', borderRadius: '12px' },
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Left side - Decorative / Branding */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-[#0a0a0a] border-r border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/10 to-amber-900/10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-20"></div>
        
        <div className="relative z-10 flex flex-col justify-between p-12 h-full">
          <Link to="/" className="flex items-center gap-2 group w-fit">
            <div className="bg-gradient-to-tr from-amber-500 to-orange-600 p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
              <Hexagon className="w-8 h-8 text-[#0a0a0a] fill-[#0a0a0a]/20" strokeWidth={2} />
            </div>
            <span className="text-3xl font-bold tracking-tight text-white uppercase">HIVE</span>
          </Link>
          
          <div className="mb-10">
            <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
              Connect with <br/> the <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">future</span>.
            </h1>
            <p className="text-xl text-slate-400 max-w-md">
              Join the most vibrant community of creators, developers, and thinkers.
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Auth Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
        {/* Mobile Header */}
        <Link to="/" className="absolute top-8 left-6 flex items-center gap-2 lg:hidden">
            <div className="bg-gradient-to-tr from-amber-500 to-orange-600 p-1.5 rounded-lg">
              <Hexagon className="w-6 h-6 text-[#0a0a0a] fill-[#0a0a0a]/20" />
            </div>
            <span className="text-2xl font-bold text-white uppercase">HIVE</span>
        </Link>

        <motion.div 
          key={isLogin ? 'login' : 'signup'}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-md space-y-8"
        >
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-2">
              {isLogin ? 'Welcome back' : 'Create an account'}
            </h2>
            <p className="text-slate-400">
              {isLogin ? 'Enter your details to access your account' : 'Join Hive to connect with others'}
            </p>
          </div>

          <form className="space-y-4 pt-4" onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-300 ml-1">Display Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <UserIcon className="h-5 w-5 text-slate-500" />
                    </div>
                    <input
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="block w-full pl-11 pr-4 py-3 bg-[#0a0a0a] border border-white/5 rounded-xl text-white placeholder-slate-500 focus:ring-1 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
                      placeholder="Your Name"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-slate-300 ml-1">Username</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <span className="text-slate-500 font-bold">@</span>
                    </div>
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="block w-full pl-10 pr-4 py-3 bg-[#0a0a0a] border border-white/5 rounded-xl text-white placeholder-slate-500 focus:ring-1 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
                      placeholder="johndoe"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-11 pr-4 py-3 bg-[#0a0a0a] border border-white/5 rounded-xl text-white placeholder-slate-500 focus:ring-1 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-11 pr-4 py-3 bg-[#0a0a0a] border border-white/5 rounded-xl text-white placeholder-slate-500 focus:ring-1 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
                  placeholder="••••••••"
                  minLength={6}
                />
              </div>
            </div>

            <Button
              id="auth-submit-btn"
              type="submit"
              fullWidth
              className="h-12 text-base mt-6 bg-amber-500 hover:bg-amber-400 text-black font-bold border-0 group transition-colors"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </form>

          <p className="text-center text-slate-400 mt-8">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-amber-500 hover:text-amber-400 font-bold hover:underline focus:outline-none transition-colors"
            >
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
