import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Eye, EyeOff, UtensilsCrossed, ChefHat, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fadeUpVariants } from '../animations/motionVariants';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const from = location.state?.from?.pathname || '/';

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const res = await login(data);
      toast.success(`Welcome back, ${res.user.name.split(' ')[0]}! 👋`);
      navigate(res.user.role === 'cook' ? '/dashboard' : from);
    } catch (err) {
      toast.error(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16 bg-white dark:bg-hero-gradient transition-colors duration-500">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-72 h-72 rounded-full bg-primary-500/10 dark:bg-primary-500/8 blur-3xl top-10 -left-20" />
        <div className="absolute w-96 h-96 rounded-full bg-accent-500/10 dark:bg-accent-500/6 blur-3xl bottom-0 right-0" />
      </div>

      <motion.div
        variants={fadeUpVariants}
        initial="hidden"
        animate="visible"
        className="relative w-full max-w-md"
      >
        {/* Card */}
        <div className="glass-card p-8 rounded-3xl border border-dark-900/10 dark:border-white/10 shadow-2xl bg-white/70 dark:bg-dark-900/70 backdrop-blur-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-glow">
                <UtensilsCrossed size={22} className="text-white" />
              </div>
              <span className="font-display font-bold text-xl text-dark-900 dark:text-white">
                Neighbor<span className="gradient-text">Plate</span>
              </span>
            </Link>
            <h1 className="font-display font-bold text-2xl text-dark-900 dark:text-white">Welcome back!</h1>
            <p className="text-dark-600 dark:text-dark-400 text-sm mt-1">Sign in to your account</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <label className="input-label">Email Address</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                {...register('email', {
                  required: 'Email is required',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email address' },
                })}
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="input-label">Password</label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  className={`input-field pr-11 ${errors.password ? 'border-red-500' : ''}`}
                  {...register('password', { required: 'Password is required' })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-500 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <button
              id="login-submit-btn"
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-3.5 text-base"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </div>
              ) : 'Sign In'}
            </button>
          </form>

          {/* Demo accounts */}
          <div className="mt-6 p-4 bg-dark-100 dark:bg-dark-800/50 rounded-xl border border-dark-200 dark:border-dark-700">
            <p className="text-dark-600 dark:text-dark-400 text-xs mb-3 font-medium">🧪 Demo Accounts</p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  document.getElementById('login-email').value = 'admin@gharse.com';
                  document.getElementById('login-password').value = 'adminpassword123';
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg
                           bg-red-500/10 border border-red-500/30 text-red-400 text-[10px]
                           hover:bg-red-500/20 transition-colors"
              >
                <ShieldCheck size={12} /> Admin
              </button>
              <button
                type="button"
                onClick={() => {
                  document.getElementById('login-email').value = 'cook@demo.com';
                  document.getElementById('login-password').value = 'demo123';
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg
                           bg-primary-500/10 border border-primary-500/30 text-primary-400 text-[10px]
                           hover:bg-primary-500/20 transition-colors"
              >
                <ChefHat size={12} /> Cook
              </button>
              <button
                type="button"
                onClick={() => {
                  document.getElementById('login-email').value = 'customer@demo.com';
                  document.getElementById('login-password').value = 'demo123';
                }}
                className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg
                           bg-accent-500/10 border border-accent-500/30 text-accent-400 text-[10px]
                           hover:bg-accent-500/20 transition-colors"
              >
                <User size={12} /> Customer
              </button>
            </div>
          </div>

          <p className="text-center text-dark-600 dark:text-dark-400 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-500 dark:text-primary-400 font-semibold hover:text-primary-600 dark:hover:text-primary-300 transition-colors">
              Sign up free
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
