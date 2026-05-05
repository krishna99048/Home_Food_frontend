import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  ChefHat, TrendingUp, ShoppingBag, Star, Plus,
  Edit3, Trash2, ToggleLeft, ToggleRight, DollarSign,
} from 'lucide-react';
import { mealService } from '../services/mealService';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { staggerContainer, fadeUpVariants, scaleIn } from '../animations/motionVariants';

const StatCard = ({ icon: Icon, label, value, color, delay }) => (
  <motion.div variants={scaleIn} custom={delay}
    className="card p-5 flex items-center gap-4">
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${color}`}>
      <Icon size={22} className="text-white" />
    </div>
    <div>
      <p className="text-dark-600 dark:text-dark-400 text-sm">{label}</p>
      <p className="text-dark-900 dark:text-white font-display font-bold text-2xl">{value}</p>
    </div>
  </motion.div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [deletingId, setDeletingId] = useState(null);

  const { data: statsData, isLoading: statsLoading } = useQuery({
    queryKey: ['cook-stats'],
    queryFn: () => mealService.getCookStats(),
  });

  const { data: mealsData, isLoading: mealsLoading } = useQuery({
    queryKey: ['cook-meals'],
    queryFn: () => mealService.getMyCookMeals(),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => mealService.deleteMeal(id),
    onSuccess: () => {
      toast.success('Meal deleted.');
      queryClient.invalidateQueries(['cook-meals']);
      queryClient.invalidateQueries(['cook-stats']);
      setDeletingId(null);
    },
    onError: (err) => { toast.error(err.message); setDeletingId(null); },
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, isAvailable }) => mealService.updateMeal(id, { isAvailable }),
    onSuccess: (_, { isAvailable }) => {
      toast.success(isAvailable ? 'Meal is now available.' : 'Meal marked unavailable.');
      queryClient.invalidateQueries(['cook-meals']);
    },
    onError: (err) => toast.error(err.message),
  });

  const stats = statsData?.stats;
  const meals = mealsData?.meals || [];
  const recentOrders = statsData?.recentOrders || [];

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="section-container">
        {/* Header */}
        <div className="pt-6 mb-8 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="section-heading">
              Cook <span className="gradient-text">Dashboard</span>
            </h1>
            <p className="text-dark-600 dark:text-dark-400 mt-1">
              Welcome back, <span className="text-primary-500 dark:text-primary-400 font-semibold">{user?.name?.split(' ')[0]}</span>! 👨‍🍳
            </p>
          </div>
          <Link to="/post-meal" id="dashboard-post-meal-btn" className="btn-primary">
            <Plus size={18} /> Post New Meal
          </Link>
        </div>

        {/* Stats */}
        {statsLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card p-5 h-24 skeleton" />
            ))}
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10"
          >
            <StatCard icon={ChefHat}    label="Total Meals"    value={stats?.totalMeals ?? 0}    color="bg-gradient-to-br from-primary-500 to-primary-700" />
            <StatCard icon={ShoppingBag} label="Total Orders"   value={stats?.totalOrders ?? 0}   color="bg-gradient-to-br from-blue-500 to-blue-700" />
            <StatCard icon={DollarSign} label="Total Revenue"  value={`₹${(stats?.totalRevenue ?? 0).toLocaleString('en-IN')}`} color="bg-gradient-to-br from-green-500 to-green-700" />
            <StatCard icon={Star}       label="Avg Rating"     value={stats?.rating ? `${stats.rating} ⭐` : 'N/A'} color="bg-gradient-to-br from-yellow-500 to-orange-600" />
          </motion.div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* My Meals */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-dark-900 dark:text-white font-display font-bold text-xl">My Meals</h2>
              <span className="text-dark-500 dark:text-dark-400 text-sm">{meals.length} total</span>
            </div>

            {mealsLoading ? (
              <div className="flex justify-center py-12"><LoadingSpinner size="lg" /></div>
            ) : meals.length === 0 ? (
              <div className="card p-10 text-center">
                <div className="text-5xl mb-4">🍱</div>
                <p className="text-dark-600 dark:text-dark-400 mb-4">You haven't listed any meals yet.</p>
                <Link to="/post-meal" className="btn-primary">
                  <Plus size={16} /> Post Your First Meal
                </Link>
              </div>
            ) : (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                {meals.map((meal, i) => (
                  <motion.div key={meal._id} variants={fadeUpVariants} custom={i}
                    className="card p-4 flex items-center gap-4">
                    {/* Image */}
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-dark-100 dark:bg-dark-800">
                      {meal.images?.[0] ? (
                        <img src={meal.images[0]} alt={meal.title}
                          className="w-full h-full object-cover"
                          onError={(e) => e.target.style.display = 'none'} />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <ChefHat size={22} className="text-dark-300 dark:text-dark-500" />
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-dark-900 dark:text-white font-semibold truncate">{meal.title}</p>
                        {!meal.isAvailable && (
                          <span className="badge bg-dark-700 text-dark-400 border-dark-600 text-xs">Hidden</span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-xs text-dark-500 dark:text-dark-400 mt-0.5">
                        <span className="text-primary-400 font-semibold">₹{meal.price}</span>
                        <span>{meal.quantity} left</span>
                        {meal.rating > 0 && (
                          <span className="flex items-center gap-0.5">
                            <Star size={11} className="text-yellow-400 fill-yellow-400" /> {meal.rating}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => toggleMutation.mutate({ id: meal._id, isAvailable: !meal.isAvailable })}
                        title={meal.isAvailable ? 'Mark unavailable' : 'Mark available'}
                        className="p-2 rounded-lg hover:bg-dark-800 transition-colors"
                      >
                        {meal.isAvailable
                          ? <ToggleRight size={22} className="text-green-500 dark:text-green-400" />
                          : <ToggleLeft size={22} className="text-dark-300 dark:text-dark-500" />}
                      </button>
                      <Link to={`/meals/${meal._id}/edit`}
                        className="p-2 rounded-lg hover:bg-dark-100 dark:hover:bg-dark-800 text-dark-400 hover:text-dark-900 dark:hover:text-white transition-colors">
                        <Edit3 size={17} />
                      </Link>
                      <button
                        onClick={() => {
                          if (window.confirm('Delete this meal?')) {
                            setDeletingId(meal._id);
                            deleteMutation.mutate(meal._id);
                          }
                        }}
                        disabled={deletingId === meal._id}
                        className="p-2 rounded-lg hover:bg-red-500/10 text-dark-400 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Recent Orders Sidebar */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-dark-900 dark:text-white font-display font-bold text-xl">Recent Orders</h2>
              <Link to="/orders" className="text-primary-500 dark:text-primary-400 text-sm hover:text-primary-400 dark:hover:text-primary-300">View all</Link>
            </div>

            {recentOrders.length === 0 ? (
              <div className="card p-6 text-center">
                <ShoppingBag size={32} className="text-dark-300 dark:text-dark-600 mx-auto mb-3" />
                <p className="text-dark-500 dark:text-dark-400 text-sm">No orders yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentOrders.map((order) => (
                  <div key={order._id} className="card p-4">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-dark-900 dark:text-white text-sm font-medium truncate">
                        {order.mealId?.title || order.mealSnapshot?.title}
                      </p>
                      <span className={`badge border text-xs capitalize
                        ${order.status === 'pending' ? 'status-pending' :
                          order.status === 'delivered' ? 'status-delivered' : 'status-accepted'}`}>
                        {order.status}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-dark-500 dark:text-dark-400">
                      <span>{order.userId?.name}</span>
                      <span className="text-primary-400 font-semibold">₹{order.totalAmount}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
