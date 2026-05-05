import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { Eye, EyeOff, UtensilsCrossed, ChefHat, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fadeUpVariants } from '../animations/motionVariants';

const Register = () => {
  const { register: authRegister } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState('customer');

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: { role: 'customer' },
  });

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const res = await authRegister({ ...data, role: selectedRole });
      toast.success(`Welcome to NeighborPlate, ${res.user.name.split(' ')[0]}! 🎉`);
      navigate(res.user.role === 'cook' ? '/dashboard' : '/meals');
    } catch (err) {
      toast.error(err.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-16 pb-10 bg-white dark:bg-hero-gradient transition-colors duration-500">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-72 h-72 rounded-full bg-primary-500/10 dark:bg-primary-500/8 blur-3xl top-10 -left-20" />
        <div className="absolute w-96 h-96 rounded-full bg-accent-500/10 dark:bg-accent-500/6 blur-3xl bottom-0 right-0" />
      </div>

      <motion.div variants={fadeUpVariants} initial="hidden" animate="visible" className="relative w-full max-w-md">
        <div className="glass-card p-8 rounded-3xl border border-dark-900/10 dark:border-white/10 shadow-2xl bg-white/70 dark:bg-dark-900/70 backdrop-blur-md">
          {/* Header */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-glow">
                <UtensilsCrossed size={22} className="text-white" />
              </div>
              <span className="font-display font-bold text-xl text-dark-900 dark:text-white">
                Neighbor<span className="gradient-text">Plate</span>
              </span>
            </Link>
            <h1 className="font-display font-bold text-2xl text-dark-900 dark:text-white">Create Account</h1>
            <p className="text-dark-600 dark:text-dark-400 text-sm mt-1">Join thousands of food lovers</p>
          </div>

          {/* Role Selector */}
          <div className="mb-6">
            <p className="input-label text-center mb-3">I am a...</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'customer', label: 'Customer', icon: User, desc: 'Order meals' },
                { value: 'cook', label: 'Home Cook', icon: ChefHat, desc: 'Sell meals' },
              ].map(({ value, label, icon: Icon, desc }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setSelectedRole(value)}
                  className={`p-4 rounded-2xl border-2 transition-all duration-200 text-left
                    ${selectedRole === value
                      ? 'border-primary-500 bg-primary-500/10'
                      : 'border-dark-200 dark:border-dark-700 bg-dark-50 dark:bg-dark-800 hover:border-dark-300 dark:hover:border-dark-600'}`}
                >
                  <Icon size={22} className={selectedRole === value ? 'text-primary-500 dark:text-primary-400' : 'text-dark-400 dark:text-dark-500'} />
                  <p className={`font-semibold text-sm mt-2 ${selectedRole === value ? 'text-dark-900 dark:text-white' : 'text-dark-600 dark:text-dark-300'}`}>{label}</p>
                  <p className="text-dark-500 text-xs">{desc}</p>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="input-label">Full Name</label>
              <input
                id="register-name"
                type="text"
                placeholder="John Doe"
                className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                {...register('name', {
                  required: 'Name is required',
                  minLength: { value: 2, message: 'Name must be at least 2 characters' },
                })}
              />
              {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="input-label">Email Address</label>
              <input
                id="register-email"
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

            <div>
              <label className="input-label">Phone Number</label>
              <input
                id="register-phone"
                type="tel"
                placeholder="+91 98765 43210"
                className="input-field"
                {...register('phone')}
              />
            </div>

            <div>
              <label className="input-label">Password</label>
              <div className="relative">
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Min. 6 characters"
                  className={`input-field pr-11 ${errors.password ? 'border-red-500' : ''}`}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: { value: 6, message: 'Password must be at least 6 characters' },
                  })}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-500 dark:text-dark-400 hover:text-dark-900 dark:hover:text-white transition-colors">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>

            <button
              id="register-submit-btn"
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full py-3.5 text-base mt-2"
            >
              {isLoading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account...
                </div>
              ) : `Create ${selectedRole === 'cook' ? 'Cook' : 'Customer'} Account`}
            </button>
          </form>

          <p className="text-center text-dark-600 dark:text-dark-400 text-sm mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-500 dark:text-primary-400 font-semibold hover:text-primary-600 dark:hover:text-primary-300 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
