import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight, MapPin, Star, Shield, Zap,
  ChefHat, Users, UtensilsCrossed, TrendingUp,
  Search, ShoppingCart, Heart, Clock
} from 'lucide-react';
import MealCard from '../components/MealCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { mealService } from '../services/mealService';
import { staggerContainer, fadeUpVariants, scaleIn } from '../animations/motionVariants';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Discover Local Flavors',
    description: 'Explore a variety of homemade dishes from passionate cooks in your immediate neighborhood.',
    icon: Search,
    color: 'text-primary-500',
  },
  {
    step: '02',
    title: 'Easy One-Click Order',
    description: 'Select your favorites, customize quantity, and place your order securely in seconds.',
    icon: ShoppingCart,
    color: 'text-accent-500',
  },
  {
    step: '03',
    title: 'Freshly Prepared',
    description: 'Your neighbor starts cooking your meal only after you order, ensuring maximum freshness.',
    icon: ChefHat,
    color: 'text-orange-500',
  },
  {
    step: '04',
    title: 'Enjoy & Review',
    description: 'Pick up your warm meal or get it delivered. Enjoy authentic taste and share your experience.',
    icon: Star,
    color: 'text-green-500',
  },
];

const Home = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const { data: featuredData, isLoading: featuredLoading } = useQuery({
    queryKey: ['meals-featured'],
    queryFn: () => mealService.getMeals({ limit: 6, sortBy: 'rating', order: 'desc' }),
  });

  const { data: statsData } = useQuery({
    queryKey: ['public-stats'],
    queryFn: () => mealService.getPublicStats(),
  });

  const { data: catData } = useQuery({
    queryKey: ['categories'],
    queryFn: () => mealService.getCategories(),
  });

  const CATEGORY_MAP = {
    'Indian': { emoji: '🍛', color: 'from-orange-500 to-red-600' },
    'Chinese': { emoji: '🍜', color: 'from-red-500 to-pink-600' },
    'Italian': { emoji: '🍝', color: 'from-green-500 to-teal-600' },
    'South Indian': { emoji: '🫓', color: 'from-yellow-500 to-orange-600' },
    'Desserts': { emoji: '🍮', color: 'from-purple-500 to-indigo-600' },
    'Snacks': { emoji: '🥪', color: 'from-blue-500 to-cyan-600' },
  };

  const dynamicCategories = (catData?.categories || []).map(cat => ({
    name: cat,
    emoji: CATEGORY_MAP[cat]?.emoji || '🍱',
    color: CATEGORY_MAP[cat]?.color || 'from-primary-500 to-primary-700'
  }));

  const meals = featuredData?.meals || [];
  const publicStats = statsData?.stats || { meals: 24, orders: 50, cooks: 12, cities: 5 };

  return (
    <div className="min-h-screen bg-transparent relative overflow-hidden">
      {/* ── Background Elements ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] bg-primary-500/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -120, 0],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[10%] -right-[10%] w-[60%] h-[60%] bg-accent-500/10 rounded-full blur-[150px]"
        />
      </div>

      {/* ── Hero Section ── */}
      <section className="relative min-h-screen flex items-center pt-20">
        <div className="section-container relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full mb-10
                            bg-white/5 dark:bg-white/5 backdrop-blur-xl border border-white/20 dark:border-white/10
                            shadow-[0_8px_32px_rgba(0,0,0,0.05)]">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-500 animate-pulse shadow-[0_0_15px_rgba(240,90,29,0.8)]" />
              <span className="text-secondary-900 dark:text-white text-[10px] font-black tracking-[0.2em] uppercase">
                Premium Homemade Dining
              </span>
            </div>

            <h1 className="font-display font-bold text-7xl md:text-[9rem] text-secondary-950 dark:text-white leading-[0.85] mb-12 -ml-1">
              Eat <span className="text-primary-500 italic">Well</span> <br />
              <span className="relative">
                Live <span className="text-primary-500 italic">Better.</span>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 1, duration: 1.5, ease: "circOut" }}
                  className="absolute -bottom-4 left-0 h-1.5 bg-gradient-to-r from-primary-500/50 to-transparent rounded-full"
                />
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-secondary-600 dark:text-secondary-400 leading-relaxed mb-12 max-w-xl font-medium">
              Savor the authenticity of home-cooked gourmet meals, prepared with love by your talented neighbors. 
              <span className="block mt-4 text-primary-500 font-bold">Fresh. Healthy. Soulful.</span>
            </p>

            <div className="flex flex-wrap gap-6">
              <Link
                to="/meals"
                className="btn-primary !py-6 !px-12 text-lg group overflow-hidden relative"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Discover Kitchens <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform duration-500" />
                </span>
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </Link>

              <Link
                to="/register"
                className="btn-secondary !py-6 !px-12 text-lg group"
              >
                <ChefHat size={24} className="group-hover:rotate-12 transition-transform duration-500" /> Become a Cook
              </Link>
            </div>

            {/* Quick Stats Overlay */}
            <div className="grid grid-cols-3 gap-12 mt-20 pt-10 border-t border-secondary-200 dark:border-white/10">
              {[
                { label: 'Artisan Cooks', value: `${publicStats.cooks}+` },
                { label: 'Meals Served', value: `${publicStats.orders}+` },
                { label: 'Rating', value: '4.9/5' },
              ].map((s, i) => (
                <motion.div 
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                >
                  <p className="text-3xl font-display font-bold text-secondary-950 dark:text-white mb-1">{s.value}</p>
                  <p className="text-[10px] font-black text-secondary-500 uppercase tracking-widest leading-none">{s.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            {/* Main Hero Image with Glass Border */}
            <div className="relative z-10 rounded-[4rem] overflow-hidden aspect-[4/5] border-[12px] border-white/50 dark:border-white/5 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)]">
              <img 
                src="/hero.png" 
                alt="Exquisite Gourmet Dish" 
                className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-[3s] ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              
              {/* Floating Badge on Image */}
              <div className="absolute bottom-10 left-10 right-10 p-8 rounded-[2.5rem] bg-white/10 backdrop-blur-2xl border border-white/20 text-white shadow-2xl">
                <div className="flex items-center gap-4 mb-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white/20 bg-dark-800 overflow-hidden">
                        <img src={`https://i.pravatar.cc/100?img=${i+20}`} alt="User" />
                      </div>
                    ))}
                  </div>
                  <span className="text-xs font-bold tracking-wider uppercase">Loved by 2k+ Foodies</span>
                </div>
                <p className="font-display text-2xl font-bold italic leading-tight">"The best butter chicken I've ever had in my life!"</p>
              </div>
            </div>

            {/* Decorative Floating Elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 backdrop-blur-3xl rounded-full border border-white/20 flex items-center justify-center text-5xl shadow-2xl"
            >
              🥗
            </motion.div>
            <motion.div
              animate={{ y: [0, 30, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 backdrop-blur-3xl rounded-[2.5rem] border border-white/20 flex items-center justify-center text-4xl shadow-2xl"
            >
              🥘
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity }}
          className="absolute bottom-12 left-12 flex items-center gap-4 text-secondary-400"
        >
          <div className="w-12 h-px bg-secondary-300 dark:bg-white/20" />
          <span className="text-[10px] font-black tracking-[0.3em] uppercase">Scroll to Explore</span>
        </motion.div>
      </section>

      {/* ── Categories Section ── */}
      <section className="py-32 relative overflow-hidden">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 text-primary-500 font-black tracking-[0.3em] text-[10px] uppercase mb-4">
                  <UtensilsCrossed size={14} /> Cuisines of the world
                </div>
                <h2 className="section-heading !text-6xl md:!text-7xl">
                  What are you <br />
                  <span className="text-primary-500 italic">craving?</span>
                </h2>
              </motion.div>
            </div>
            <Link to="/meals" className="btn-secondary !rounded-full !px-10 !py-5 text-base group">
              Explore All Dishes <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            {dynamicCategories.map((cat, i) => (
              <motion.div
                key={cat.name}
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
              >
                <Link
                  to={`/meals?category=${cat.name}`}
                  className="group relative flex flex-col items-center p-10 rounded-[3rem] bg-white/40 dark:bg-dark-900/40 backdrop-blur-md 
                             border border-secondary-200/50 dark:border-white/5 hover:border-primary-500/30 
                             transition-all duration-700 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] group overflow-hidden"
                >
                  <div className={`w-20 h-20 rounded-[1.75rem] bg-gradient-to-br ${cat.color}
                                    flex items-center justify-center text-4xl mb-6
                                    group-hover:rotate-[10deg] group-hover:scale-110 transition-all duration-700 shadow-xl relative z-10`}>
                    {cat.emoji}
                  </div>
                  <span className="text-secondary-950 dark:text-white font-black text-sm group-hover:text-primary-600 transition-colors relative z-10 text-center tracking-tight">
                    {cat.name}
                  </span>
                  
                  {/* Decorative background element */}
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary-500/10 rounded-full blur-3xl group-hover:bg-primary-500/20 transition-all duration-700" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Section ── */}
      <section className="py-32 bg-secondary-50/50 dark:bg-dark-900/20 backdrop-blur-3xl border-y border-secondary-200/50 dark:border-white/5">
        <div className="section-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 text-primary-500 font-black tracking-[0.3em] text-[10px] uppercase mb-4">
                <TrendingUp size={16} /> Highly Rated This Week
              </div>
              <h2 className="section-heading !text-6xl md:!text-7xl">
                Trending <span className="text-primary-500 italic">Kitchens</span>
              </h2>
            </motion.div>
            <div className="flex items-center gap-6 p-4 rounded-[2rem] bg-white/50 dark:bg-white/5 border border-secondary-200/50 dark:border-white/10 backdrop-blur-md">
              <div className="flex items-center -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white dark:border-dark-950 bg-secondary-200 overflow-hidden shadow-sm">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full border-4 border-white dark:border-dark-950 bg-primary-500 flex items-center justify-center text-xs text-white font-black">
                  +2k
                </div>
              </div>
              <div className="flex flex-col">
                <p className="text-[10px] font-black text-secondary-900 dark:text-white uppercase tracking-widest">Global Community</p>
                <p className="text-[9px] text-secondary-500 font-bold uppercase mt-0.5">Growing Every Day</p>
              </div>
            </div>
          </div>

          {featuredLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3].map(i => <div key={i} className="h-[500px] rounded-[3rem] skeleton" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {meals.map((meal, i) => (
                <motion.div
                  key={meal._id}
                  variants={fadeUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                >
                  <MealCard meal={meal} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-32 relative overflow-hidden">
        <div className="section-container">
          <div className="text-center max-w-4xl mx-auto mb-24">
            <div className="flex items-center justify-center gap-3 text-primary-500 font-black tracking-[0.3em] text-[10px] uppercase mb-4">
              <Zap size={16} /> Seamless Experience
            </div>
            <h2 className="section-heading !text-6xl md:!text-7xl mb-8">How it <span className="text-primary-500 italic">works</span></h2>
            <p className="section-subheading mx-auto text-xl font-medium">Four simple steps to bring authentic flavors from a neighbor's kitchen directly to your table.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            {HOW_IT_WORKS.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group relative p-10 rounded-[3rem] bg-white/40 dark:bg-dark-900/40 backdrop-blur-md border border-secondary-200/50 dark:border-white/5
                           hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] transition-all duration-700 text-center"
              >
                <div className="w-24 h-24 rounded-[2.5rem] bg-secondary-100 dark:bg-white/5 flex items-center justify-center mx-auto mb-10
                                group-hover:bg-primary-500 group-hover:text-white group-hover:rotate-[10deg] transition-all duration-700 shadow-sm">
                  <item.icon size={40} className="group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="absolute top-8 right-10 text-5xl font-display font-black text-secondary-900/5 dark:text-white/5 group-hover:text-primary-500/10 transition-colors duration-700">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-secondary-950 dark:text-white mb-6 tracking-tight">{item.title}</h3>
                <p className="text-secondary-600 dark:text-secondary-400 text-sm leading-relaxed font-medium">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cook Banner Section ── */}
      <section className="py-32">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-[4rem] overflow-hidden bg-secondary-950 min-h-[600px] flex items-center shadow-[0_50px_100px_-20px_rgba(0,0,0,0.4)]"
          >
            {/* Background Image */}
            <img 
              src="/cook-banner.png" 
              alt="Become a Cook" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 brightness-75 scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-secondary-950 via-secondary-950/80 to-transparent" />
            
            <div className="relative z-10 p-16 md:p-24 max-w-3xl">
              <div className="flex items-center gap-3 text-primary-400 font-black tracking-[0.3em] text-[10px] uppercase mb-8">
                <ChefHat size={24} /> Empowerment through cooking
              </div>
              <h2 className="text-6xl md:text-8xl font-display font-bold text-white mb-10 leading-[0.9] tracking-tight">
                Turn your <span className="text-primary-500 italic">passion</span> <br />
                into a profession.
              </h2>
              <p className="text-white/70 text-xl md:text-2xl mb-12 leading-relaxed font-medium max-w-xl">
                Join a community of thousands of home cooks sharing their authentic heritage recipes with the neighborhood.
              </p>
              <div className="flex flex-wrap gap-8">
                <Link to="/register" className="btn-primary !px-12 !py-6 text-lg shadow-[0_20px_40px_-10px_rgba(240,90,29,0.5)]">
                  Start Your Kitchen <ArrowRight size={24} className="ml-2" />
                </Link>
                <Link to="/meals" className="px-12 py-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white font-black text-lg hover:bg-white/20 transition-all">
                  Learn More
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Trust & Values ── */}
      <section className="py-32 border-t border-secondary-200/50 dark:border-white/5 relative overflow-hidden">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { 
                icon: Shield, 
                title: 'Safe & Verified', 
                desc: 'Every artisan cook undergoes a multi-step verification process to ensure premium quality and hygiene.',
                color: 'text-sky-500',
                bgColor: 'bg-sky-500/10'
              },
              { 
                icon: Clock, 
                title: 'Freshly Prepared', 
                desc: 'Zero mass production. Your meal is crafted individually only after you place your order.',
                color: 'text-amber-500',
                bgColor: 'bg-amber-500/10'
              },
              { 
                icon: Heart, 
                title: 'Heritage Recipes', 
                desc: 'Authentic family secrets passed down through generations, served warm with love.',
                color: 'text-red-500',
                bgColor: 'bg-red-500/10'
              },
            ].map((value, i) => (
              <motion.div 
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8 }}
                className="flex flex-col items-center text-center group"
              >
                <div className={`w-24 h-24 rounded-[2.5rem] ${value.bgColor} flex items-center justify-center mb-8 border border-white/20 shadow-sm
                                group-hover:scale-110 group-hover:rotate-[10deg] transition-all duration-700 ${value.color}`}>
                  <value.icon size={40} />
                </div>
                <h4 className="text-2xl font-bold text-secondary-950 dark:text-white mb-4 tracking-tight">{value.title}</h4>
                <p className="text-secondary-600 dark:text-secondary-400 leading-relaxed text-sm font-medium px-4">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;


