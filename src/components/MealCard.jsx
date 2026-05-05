import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, MapPin, Clock, Flame, ShoppingCart, Leaf, ChevronRight } from 'lucide-react';
import { cardVariants, fadeUpVariants } from '../animations/motionVariants';

const SPICE_COLORS = {
  mild: 'text-accent-500',
  medium: 'text-amber-500',
  hot: 'text-orange-500',
  'very-hot': 'text-red-500',
};

const PLACEHOLDER_IMAGES = [
  'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=450&fit=crop',
  'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&h=450&fit=crop',
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=450&fit=crop',
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=450&fit=crop',
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=450&fit=crop',
];

const MealCard = ({ meal, index = 0 }) => {
  const {
    _id, title, description, price, category,
    images, cookId, rating, totalReviews,
    isVeg, spiceLevel, preparationTime, quantity,
  } = meal;

  const image = images?.[0] || PLACEHOLDER_IMAGES[index % PLACEHOLDER_IMAGES.length];
  const cookName = cookId?.name || 'Home Cook';
  const city = cookId?.location?.city || meal.location?.city || '';

  return (
    <motion.div
      custom={index}
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover="hover"
      className="h-full"
    >
      <motion.div 
        variants={cardVariants} 
        className="card group h-full flex flex-col bg-white/40 dark:bg-dark-900/40 backdrop-blur-sm border-secondary-200/50 dark:border-white/5 rounded-[2.5rem] overflow-hidden hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] transition-all duration-700"
      >
        {/* Image Section */}
        <Link to={`/meals/${_id}`} className="relative overflow-hidden block aspect-[5/4] m-3 rounded-[2rem] shadow-lg">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            loading="lazy"
            onError={(e) => {
              e.target.src = PLACEHOLDER_IMAGES[0];
            }}
          />
          
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-secondary-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

          {/* Badges Overlay */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            <span className={`badge ${isVeg ? 'badge-veg' : 'badge-nonveg'} backdrop-blur-xl !bg-white/80 !text-secondary-900 !border-none !px-4 !py-1.5 shadow-sm`}>
              <div className={`w-2 h-2 rounded-full ${isVeg ? 'bg-accent-500' : 'bg-red-500'} shadow-[0_0_10px_rgba(34,197,94,0.5)]`} />
              {isVeg ? 'Veg' : 'Non-Veg'}
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700">
             <div className="flex items-center gap-3 text-white text-[10px] font-black uppercase tracking-[0.2em] bg-primary-600/90 backdrop-blur-md px-6 py-3.5 rounded-2xl justify-center shadow-2xl hover:bg-primary-500 transition-colors">
                View Dish Details <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
             </div>
          </div>

          {/* Spice Level Badge */}
          <div className="absolute top-4 right-4 w-10 h-10 rounded-2xl bg-white/80 backdrop-blur-xl flex items-center justify-center shadow-premium border border-white/20">
            <Flame size={20} className={SPICE_COLORS[spiceLevel] || 'text-orange-500'} />
          </div>
        </Link>

        {/* Content Section */}
        <div className="flex flex-col flex-1 p-8 pt-4">
          {/* Category & Rating */}
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary-500 bg-primary-500/5 px-3 py-1 rounded-full">{category}</span>
            {rating > 0 && (
              <div className="flex items-center gap-1.5 bg-secondary-50 dark:bg-white/5 px-3 py-1.5 rounded-xl border border-secondary-100 dark:border-white/10">
                <Star size={12} className="text-amber-500 fill-amber-500" />
                <span className="text-xs font-black text-secondary-950 dark:text-white">{rating.toFixed(1)}</span>
              </div>
            )}
          </div>

          {/* Title */}
          <Link
            to={`/meals/${_id}`}
            className="font-display font-bold text-2xl text-secondary-950 dark:text-white mb-3
                       hover:text-primary-600 transition-colors line-clamp-1 leading-tight tracking-tight"
          >
            {title}
          </Link>

          {/* Description */}
          <p className="text-secondary-600 dark:text-secondary-400 text-sm leading-relaxed line-clamp-2 mb-6 font-medium">
            {description}
          </p>

          {/* Cook Info */}
          <div className="flex items-center gap-4 mb-8 p-3 rounded-2xl bg-white dark:bg-white/5 border border-secondary-100 dark:border-white/10 shadow-sm">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600
                              flex items-center justify-center text-white text-sm font-black overflow-hidden shadow-glow">
                {cookName.charAt(0).toUpperCase()}
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-accent-500 border-2 border-white dark:border-dark-900 rounded-full" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-black text-secondary-950 dark:text-white leading-none mb-1.5">{cookName}</span>
              <div className="flex items-center gap-1 text-[10px] text-secondary-500 font-bold uppercase tracking-wider">
                <MapPin size={10} className="text-primary-500" /> {city || 'Neighborhood Kitchen'}
              </div>
            </div>
          </div>

          {/* Footer: Price & Time */}
          <div className="flex items-center justify-between mt-auto pt-6 border-t border-secondary-100 dark:border-white/5">
            <div className="flex flex-col">
              <span className="text-[9px] font-black text-secondary-400 uppercase tracking-[0.2em] leading-none mb-2">Price per serving</span>
              <div className="flex items-baseline gap-1">
                <span className="text-secondary-950 dark:text-white font-display font-bold text-2xl">
                  ₹{price.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-2">
              <div className="flex items-center gap-2 bg-secondary-50 dark:bg-white/5 px-3 py-1.5 rounded-xl border border-secondary-100 dark:border-white/10">
                <Clock size={14} className="text-primary-500" />
                <span className="text-[10px] font-black text-secondary-900 dark:text-white uppercase tracking-wider">{preparationTime || 30} MIN</span>
              </div>
              <div className="text-[9px] font-black text-accent-600 dark:text-accent-400 bg-accent-500/10 px-2.5 py-1 rounded-full uppercase tracking-widest border border-accent-500/20">
                {quantity} Left
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MealCard;

