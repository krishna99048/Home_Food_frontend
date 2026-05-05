import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, ShoppingBag, DollarSign, LayoutDashboard, 
  Trash2, Search, Filter, ArrowUpRight, ArrowDownRight,
  TrendingUp, Utensils, ShieldCheck, Mail, Calendar, UserPlus,
  MoreVertical, CheckCircle2, AlertCircle, XCircle, ChefHat
} from 'lucide-react';
import { adminService } from '../services/adminService';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, BarChart, Bar 
} from 'recharts';
import toast from 'react-hot-toast';
import LoadingSpinner from '../components/LoadingSpinner';
import { fadeUpVariants, staggerContainer, scaleIn } from '../animations/motionVariants';

const StatCard = ({ icon: Icon, label, value, trend, color, delay }) => (
  <motion.div 
    variants={scaleIn} 
    custom={delay}
    className="glass-card p-6 relative overflow-hidden group"
  >
    <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 rounded-full opacity-10 ${color}`} />
    <div className="flex items-start justify-between">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-20`}>
        <Icon size={24} className={color.replace('bg-', 'text-')} />
      </div>
      {trend && (
        <span className={`flex items-center text-xs font-bold ${trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
          {trend > 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
          {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div className="mt-4">
      <h3 className="text-dark-500 dark:text-dark-400 text-sm font-medium">{label}</h3>
      <p className="text-dark-900 dark:text-white text-3xl font-display font-bold mt-1">{value}</p>
    </div>
  </motion.div>
);

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const queryClient = useQueryClient();

  const { data: statsData, isLoading: statsLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: () => adminService.getStats(),
  });

  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: () => adminService.getUsers(),
  });

  const deleteUserMutation = useMutation({
    mutationFn: (id) => adminService.deleteUser(id),
    onSuccess: () => {
      toast.success('User deleted successfully');
      queryClient.invalidateQueries(['admin-users']);
      queryClient.invalidateQueries(['admin-stats']);
    },
    onError: (err) => toast.error(err.message),
  });

  const stats = statsData?.stats;
  const chartData = statsData?.chartData || [];
  const users = usersData?.users || [];
  const recentActivity = statsData?.recentActivity || [];

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const TABS = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'meals', label: 'Meals', icon: Utensils },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
  ];

  if (statsLoading || usersLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingSpinner size="xl" />
    </div>
  );

  return (
    <div className="min-h-screen pt-24 pb-16 bg-white dark:bg-dark-950 transition-colors duration-500">
      <div className="section-container">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <motion.div variants={fadeUpVariants} initial="hidden" animate="visible">
            <h1 className="text-4xl font-display font-black text-dark-900 dark:text-white">
              Admin <span className="gradient-text">Control</span>
            </h1>
            <p className="text-dark-500 mt-2 flex items-center gap-2">
              <ShieldCheck size={16} className="text-primary-500" /> System Oversight & Analytics
            </p>
          </motion.div>

          <motion.div 
            variants={fadeUpVariants} 
            className="flex bg-dark-100 dark:bg-dark-900 p-1.5 rounded-2xl border border-dark-200 dark:border-dark-800"
          >
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all
                  ${activeTab === tab.id 
                    ? 'bg-white dark:bg-dark-800 text-primary-500 shadow-sm' 
                    : 'text-dark-500 hover:text-dark-900 dark:hover:text-white'}`}
              >
                <tab.icon size={16} />
                {tab.label}
              </button>
            ))}
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={Users} label="Total Users" value={stats?.users ?? 0} trend={stats?.trends?.users} color="bg-primary-500" delay={0.1} />
                <StatCard icon={Utensils} label="Active Meals" value={stats?.meals ?? 0} trend={stats?.trends?.meals} color="bg-accent-500" delay={0.2} />
                <StatCard icon={ShoppingBag} label="Total Orders" value={stats?.orders ?? 0} trend={stats?.trends?.orders} color="bg-blue-500" delay={0.3} />
                <StatCard icon={DollarSign} label="Total Revenue" value={`₹${stats?.revenue?.toLocaleString() ?? 0}`} trend={stats?.trends?.revenue} color="bg-green-500" delay={0.4} />
              </div>

              {/* Charts Section */}
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-card p-8">
                  <div className="flex items-center justify-between mb-8">
                    <div>
                      <h3 className="text-dark-900 dark:text-white font-bold text-xl">Revenue Growth</h3>
                      <p className="text-dark-500 text-sm">Monthly performance overview</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-primary-500" />
                        <span className="text-xs text-dark-500 font-bold">Revenue</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-[350px] w-full relative">
                    <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                      <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#888888" opacity={0.1} vertical={false} />
                        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '12px', color: '#fff' }}
                          itemStyle={{ color: '#f97316' }}
                        />
                        <Area type="monotone" dataKey="revenue" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="glass-card p-8">
                  <h3 className="text-dark-900 dark:text-white font-bold text-xl mb-6">Recent Activity</h3>
                  <div className="space-y-6">
                    {recentActivity.length === 0 ? (
                      <p className="text-dark-500 text-sm text-center py-10">No recent activity</p>
                    ) : recentActivity.map((item, i) => (
                      <div key={i} className="flex items-center gap-4">
                        <div className={`p-2.5 rounded-xl ${item.type === 'order' ? 'text-blue-500 bg-blue-500/10' : 'text-primary-500 bg-primary-500/10'}`}>
                          {item.type === 'order' ? <ShoppingBag size={20} /> : <UserPlus size={20} />}
                        </div>
                        <div>
                          <p className="text-dark-900 dark:text-white font-bold text-sm line-clamp-1">{item.title}</p>
                          <p className="text-dark-500 text-xs">{new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button className="btn-ghost w-full mt-8 py-3 text-xs uppercase tracking-widest font-black">
                    View Full System Logs
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'users' && (
            <motion.div
              key="users"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card overflow-hidden"
            >
              <div className="p-6 border-b border-dark-200 dark:border-dark-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search users by name or email..."
                    className="input-field pl-10 py-2.5"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="flex gap-2">
                  <button className="btn-ghost py-2.5 px-4 flex items-center gap-2">
                    <Filter size={16} /> Filter
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-dark-50 dark:bg-dark-900/50 text-dark-500 text-xs uppercase tracking-wider font-bold">
                      <th className="px-6 py-4">User</th>
                      <th className="px-6 py-4">Role</th>
                      <th className="px-6 py-4">Joined</th>
                      <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-200 dark:divide-dark-800">
                    {filteredUsers.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-6 py-20 text-center text-dark-500">
                          No users found matching your search.
                        </td>
                      </tr>
                    ) : filteredUsers.map((user) => (
                      <tr key={user._id} className="hover:bg-dark-50 dark:hover:bg-dark-900/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white font-bold text-sm">
                              {user.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="text-dark-900 dark:text-white font-bold text-sm">{user.name}</p>
                              <p className="text-dark-500 text-xs flex items-center gap-1">
                                <Mail size={12} /> {user.email}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`badge text-[10px] uppercase font-black tracking-widest
                            ${user.role === 'admin' ? 'bg-purple-500/10 text-purple-500 border-purple-500/30' : 
                              user.role === 'cook' ? 'bg-orange-500/10 text-orange-500 border-orange-500/30' : 
                              'bg-blue-500/10 text-blue-500 border-blue-500/30'}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-dark-500 text-xs flex items-center gap-1">
                            <Calendar size={12} /> {new Date(user.createdAt).toLocaleDateString()}
                          </p>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button className="p-2 hover:bg-dark-200 dark:hover:bg-dark-800 rounded-lg text-dark-400 hover:text-dark-900 dark:hover:text-white transition-colors">
                              <MoreVertical size={16} />
                            </button>
                            <button 
                              onClick={() => {
                                if(window.confirm('Delete this user permanently?')) {
                                  deleteUserMutation.mutate(user._id);
                                }
                              }}
                              className="p-2 hover:bg-red-500/10 rounded-lg text-dark-400 hover:text-red-500 transition-colors"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'meals' && (
            <motion.div
              key="meals"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card overflow-hidden"
            >
              <MealsTab queryClient={queryClient} />
            </motion.div>
          )}

          {activeTab === 'orders' && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="glass-card overflow-hidden"
            >
              <OrdersTab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const MealsTab = ({ queryClient }) => {
  const { data: mealsData, isLoading } = useQuery({
    queryKey: ['admin-meals'],
    queryFn: () => adminService.getMeals(),
  });

  const deleteMealMutation = useMutation({
    mutationFn: (id) => adminService.deleteMeal(id),
    onSuccess: () => {
      toast.success('Meal removed from platform');
      queryClient.invalidateQueries(['admin-meals']);
      queryClient.invalidateQueries(['admin-stats']);
    }
  });

  if (isLoading) return <div className="p-20 text-center"><LoadingSpinner /></div>;

  const meals = mealsData?.meals || [];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-dark-50 dark:bg-dark-900/50 text-dark-500 text-xs uppercase tracking-wider font-bold">
            <th className="px-6 py-4">Meal & Cook</th>
            <th className="px-6 py-4">Category</th>
            <th className="px-6 py-4">Price</th>
            <th className="px-6 py-4">Orders</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-dark-200 dark:divide-dark-800">
          {meals.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-6 py-20 text-center text-dark-500">
                No meals found on the platform.
              </td>
            </tr>
          ) : meals.map((meal) => (
            <tr key={meal._id} className="hover:bg-dark-50 dark:hover:bg-dark-900/30 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <img src={meal.images[0]} className="w-10 h-10 rounded-lg object-cover" alt="" />
                  <div>
                    <p className="text-dark-900 dark:text-white font-bold text-sm">{meal.title}</p>
                    <p className="text-dark-500 text-xs flex items-center gap-1">
                      <ChefHat size={12} /> {meal.cookId?.name}
                    </p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <span className="badge bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 border-none">{meal.category}</span>
              </td>
              <td className="px-6 py-4 text-dark-900 dark:text-white font-bold text-sm">₹{meal.price}</td>
              <td className="px-6 py-4 text-dark-500 text-sm">{meal.totalOrders || 0}</td>
              <td className="px-6 py-4 text-right">
                <button 
                  onClick={() => window.confirm('Delete this meal?') && deleteMealMutation.mutate(meal._id)}
                  className="p-2 hover:bg-red-500/10 rounded-lg text-dark-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const OrdersTab = () => {
  const { data: ordersData, isLoading } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => adminService.getOrders(),
  });

  if (isLoading) return <div className="p-20 text-center"><LoadingSpinner /></div>;

  const orders = ordersData?.orders || [];

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-dark-50 dark:bg-dark-900/50 text-dark-500 text-xs uppercase tracking-wider font-bold">
            <th className="px-6 py-4">Order ID</th>
            <th className="px-6 py-4">Customer</th>
            <th className="px-6 py-4">Cook</th>
            <th className="px-6 py-4">Amount</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Payment</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-dark-200 dark:divide-dark-800">
          {orders.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-6 py-20 text-center text-dark-500">
                No orders have been placed yet.
              </td>
            </tr>
          ) : orders.map((order) => (
            <tr key={order._id} className="hover:bg-dark-50 dark:hover:bg-dark-900/30 transition-colors text-sm">
              <td className="px-6 py-4 font-mono text-xs text-dark-400">#{order._id.slice(-8).toUpperCase()}</td>
              <td className="px-6 py-4 text-dark-900 dark:text-white font-medium">{order.userId?.name}</td>
              <td className="px-6 py-4 text-dark-900 dark:text-white font-medium">{order.cookId?.name}</td>
              <td className="px-6 py-4 font-bold">₹{order.totalAmount}</td>
              <td className="px-6 py-4">
                <span className={`badge capitalize text-[10px]
                  ${order.status === 'delivered' ? 'status-delivered' : 'status-pending'}`}>
                  {order.status}
                </span>
              </td>
              <td className="px-6 py-4">
                <span className={`flex items-center gap-1.5 text-xs font-bold
                  ${order.paymentStatus === 'paid' ? 'text-green-500' : 'text-yellow-500'}`}>
                  {order.paymentStatus === 'paid' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
                  {order.paymentStatus}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
