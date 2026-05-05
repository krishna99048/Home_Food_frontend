import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UtensilsCrossed, Menu, X, ChefHat, ShoppingBag,
  User, LogOut, Home, Search, Bell, ShieldCheck, Heart
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { user, isAuthenticated, isCook, isAdmin, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsProfileOpen(false);
    setIsMobileOpen(false);
  };

  const navLinks = [
    { to: '/', label: 'Home', icon: <Home size={18} /> },
    { to: '/meals', label: 'Explore', icon: <Search size={18} /> },
    ...(isAuthenticated ? [{ to: '/orders', label: 'Orders', icon: <ShoppingBag size={18} /> }] : []),
    ...(isCook ? [{ to: '/dashboard', label: 'Kitchen', icon: <ChefHat size={18} /> }] : []),
    ...(isAdmin ? [{ to: '/admin', label: 'Admin', icon: <ShieldCheck size={18} /> }] : []),
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4 ${
        isScrolled ? 'py-4' : 'py-8'
      }`}
    >
      <div className={`max-w-7xl mx-auto transition-all duration-700 rounded-[2.5rem] ${
        isScrolled 
          ? 'bg-white/70 dark:bg-dark-950/70 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/20 dark:border-white/5 px-8' 
          : 'bg-white/10 dark:bg-dark-900/10 backdrop-blur-md border border-white/10 dark:border-white/5 px-4 shadow-sm'
      }`}>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-[1.25rem] bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700
                            flex items-center justify-center shadow-[0_10px_20px_-5px_rgba(240,90,29,0.4)]
                            group-hover:rotate-[10deg] transition-all duration-500">
              <UtensilsCrossed size={26} className="text-white" />
              <div className="absolute -inset-2 bg-primary-500/30 blur-xl rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl tracking-tight text-secondary-900 dark:text-white leading-none">
                Ghar<span className="text-primary-500 italic font-normal">Bhojan</span>
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-secondary-500/80 dark:text-secondary-400/80 mt-1">
                Gourmet Home Food
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-2 bg-secondary-100/50 dark:bg-dark-900/50 p-1.5 rounded-2xl border border-secondary-200/50 dark:border-secondary-800/50">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300
                   ${isActive
                     ? 'text-white shadow-lg'
                     : 'text-secondary-600 dark:text-secondary-400 hover:text-secondary-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-dark-800'
                   }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.div
                        layoutId="nav-bg"
                        className="absolute inset-0 bg-primary-500 rounded-xl -z-10"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative flex items-center gap-2">
                      {link.label}
                    </span>
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Desktop Right Section */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            
            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                {isCook && (
                  <Link to="/post-meal" className="btn-primary !py-2.5 !px-5 text-xs">
                    <ChefHat size={16} /> Post Meal
                  </Link>
                )}
                
                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex items-center gap-3 p-1 pr-4 rounded-2xl
                               bg-secondary-100 dark:bg-dark-900 border border-secondary-200 dark:border-secondary-800
                               hover:border-primary-500/50 transition-all duration-300 group"
                  >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600
                                    flex items-center justify-center text-white text-sm font-bold overflow-hidden shadow-sm">
                      {user?.avatar
                        ? <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                        : user?.name?.charAt(0).toUpperCase()
                      }
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-bold text-secondary-900 dark:text-white leading-none">
                        {user?.name?.split(' ')[0]}
                      </p>
                      <p className="text-[10px] text-secondary-500 dark:text-secondary-400 capitalize mt-0.5">
                        {user?.role}
                      </p>
                    </div>
                  </button>

                  <AnimatePresence>
                    {isProfileOpen && (
                      <>
                        <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                        <motion.div
                          initial={{ opacity: 0, y: 15, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 15, scale: 0.95 }}
                          transition={{ type: "spring", damping: 20, stiffness: 300 }}
                          className="absolute right-0 mt-3 w-64 bg-white dark:bg-dark-950 border border-secondary-200 dark:border-secondary-800
                                     rounded-3xl shadow-premium overflow-hidden z-50 p-2"
                        >
                          <div className="px-4 py-4 mb-1">
                            <p className="text-secondary-900 dark:text-white font-bold">{user?.name}</p>
                            <p className="text-secondary-500 dark:text-secondary-400 text-xs truncate">{user?.email}</p>
                          </div>
                          
                          <div className="space-y-1">
                            <Link
                              to="/profile"
                              onClick={() => setIsProfileOpen(false)}
                              className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-secondary-600 dark:text-secondary-300
                                         hover:text-primary-500 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-500/10 rounded-2xl transition-all"
                            >
                              <div className="w-8 h-8 rounded-lg bg-secondary-100 dark:bg-dark-800 flex items-center justify-center">
                                <User size={16} />
                              </div>
                              Account Settings
                            </Link>
                            <button
                              onClick={handleLogout}
                              className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-red-500
                                         hover:bg-red-50 dark:hover:bg-red-500/10 rounded-2xl transition-all"
                            >
                              <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-500/10 flex items-center justify-center">
                                <LogOut size={16} />
                              </div>
                              Sign Out
                            </button>
                          </div>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link to="/login" className="btn-ghost !px-6 font-bold">Log In</Link>
                <Link to="/register" className="btn-primary !py-2.5 !px-6 shadow-glow">Join Now</Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <button
              className="p-3 rounded-2xl bg-secondary-100 dark:bg-dark-900 text-secondary-600 dark:text-secondary-400 hover:text-primary-500
                         transition-all duration-300 border border-secondary-200 dark:border-secondary-800"
              onClick={() => setIsMobileOpen(!isMobileOpen)}
            >
              {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-24 left-6 right-6 bg-white/95 dark:bg-dark-950/95 backdrop-blur-2xl 
                       border border-secondary-200 dark:border-secondary-800 rounded-[2.5rem] shadow-premium overflow-hidden"
          >
            <div className="p-6 space-y-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setIsMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-4 px-6 py-4 rounded-2xl text-base font-bold transition-all
                     ${isActive
                       ? 'text-primary-500 bg-primary-500/10'
                       : 'text-secondary-600 dark:text-secondary-300'
                     }`
                  }
                >
                  <div className={`p-2 rounded-xl ${
                    window.location.pathname === link.to ? 'bg-primary-500 text-white' : 'bg-secondary-100 dark:bg-dark-800'
                  }`}>
                    {link.icon}
                  </div>
                  {link.label}
                </NavLink>
              ))}
              
              <div className="pt-4 mt-4 border-t border-secondary-200 dark:border-secondary-800 grid grid-cols-2 gap-3">
                {isAuthenticated ? (
                  <>
                    {isCook && (
                      <Link
                        to="/post-meal"
                        onClick={() => setIsMobileOpen(false)}
                        className="btn-primary py-4 rounded-2xl text-sm"
                      >
                        <ChefHat size={18} /> Post Meal
                      </Link>
                    )}
                    <button onClick={handleLogout} className="btn-secondary py-4 rounded-2xl text-red-500">
                      <LogOut size={18} /> Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setIsMobileOpen(false)} className="btn-secondary py-4 rounded-2xl text-center">
                      Sign In
                    </Link>
                    <Link to="/register" onClick={() => setIsMobileOpen(false)} className="btn-primary py-4 rounded-2xl text-center">
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;

