import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { ShoppingBag, Clock, ChefHat, CheckCircle, XCircle, Truck, Star } from 'lucide-react';
import { orderService, reviewService } from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { staggerContainer, fadeUpVariants } from '../animations/motionVariants';

const STATUS_CONFIG = {
  pending:   { label: 'Pending',   class: 'status-pending',   icon: Clock },
  accepted:  { label: 'Accepted',  class: 'status-accepted',  icon: CheckCircle },
  preparing: { label: 'Preparing', class: 'status-preparing', icon: ChefHat },
  ready:     { label: 'Ready',     class: 'status-ready',     icon: Truck },
  delivered: { label: 'Delivered', class: 'status-delivered', icon: CheckCircle },
  rejected:  { label: 'Rejected',  class: 'status-rejected',  icon: XCircle },
  cancelled: { label: 'Cancelled', class: 'status-cancelled', icon: XCircle },
};

const COOK_ACTIONS = {
  pending:   [{ status: 'accepted', label: 'Accept', variant: 'primary' }, { status: 'rejected', label: 'Reject', variant: 'danger' }],
  accepted:  [{ status: 'preparing', label: 'Start Preparing', variant: 'primary' }],
  preparing: [{ status: 'ready', label: 'Mark Ready', variant: 'primary' }],
  ready:     [{ status: 'delivered', label: 'Mark Delivered', variant: 'success' }],
};

const ReviewModal = ({ order, onClose, onSubmit }) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hovered, setHovered] = useState(0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-3xl p-6 w-full max-w-md shadow-2xl"
      >
        <h3 className="text-dark-900 dark:text-white font-display font-bold text-xl mb-1">Rate Your Meal</h3>
        <p className="text-dark-600 dark:text-dark-400 text-sm mb-5">{order.mealSnapshot?.title}</p>

        <div className="flex items-center justify-center gap-2 mb-5">
          {[1, 2, 3, 4, 5].map((s) => (
            <button key={s} type="button"
              onMouseEnter={() => setHovered(s)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => setRating(s)}
            >
              <Star size={36}
                className={`transition-colors ${s <= (hovered || rating) ? 'text-yellow-400 fill-yellow-400' : 'text-dark-200 dark:text-dark-600'}`} />
            </button>
          ))}
        </div>

        <textarea
          rows={3}
          placeholder="Share your experience (optional)..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="input-field resize-none mb-4"
        />

        <div className="flex gap-3">
          <button onClick={onClose} className="btn-secondary flex-1">Cancel</button>
          <button onClick={() => onSubmit({ orderId: order._id, rating, comment })} className="btn-primary flex-1">
            Submit Review
          </button>
        </div>
      </motion.div>
    </div>
  );
};

const OrderCard = ({ order, isCook, onStatusUpdate, onReview }) => {
  const { status, mealSnapshot, quantity, totalAmount, createdAt, userId, mealId } = order;
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  const StatusIcon = cfg.icon;
  const actions = isCook ? (COOK_ACTIONS[status] || []) : [];
  const canCancel = !isCook && ['pending', 'accepted'].includes(status);
  const canReview = !isCook && status === 'delivered';

  return (
    <motion.div variants={fadeUpVariants} className="card p-5">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-3 min-w-0">
          {mealSnapshot?.image || mealId?.images?.[0] ? (
            <img
              src={mealSnapshot?.image || mealId?.images?.[0]}
              alt={mealSnapshot?.title}
              className="w-16 h-16 rounded-xl object-cover shrink-0"
              onError={(e) => e.target.style.display = 'none'}
            />
          ) : (
            <div className="w-16 h-16 rounded-xl bg-dark-50 dark:bg-dark-800 border border-dark-200 dark:border-dark-700 flex items-center justify-center shrink-0">
              <ShoppingBag size={22} className="text-dark-300 dark:text-dark-500" />
            </div>
          )}
          <div className="min-w-0">
            <p className="text-dark-900 dark:text-white font-semibold truncate">{mealSnapshot?.title || mealId?.title}</p>
            {isCook && userId?.name && (
              <p className="text-dark-500 dark:text-dark-400 text-xs mt-0.5">👤 {userId.name}</p>
            )}
            <p className="text-dark-500 dark:text-dark-400 text-xs mt-0.5">
              {quantity} × ₹{mealSnapshot?.price || mealId?.price} = <span className="text-primary-500 dark:text-primary-400 font-semibold">₹{totalAmount}</span>
            </p>
            <p className="text-dark-400 dark:text-dark-500 text-xs mt-0.5">
              {new Date(createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <span className={`badge border ${cfg.class} shrink-0 flex items-center gap-1`}>
          <StatusIcon size={11} />
          {cfg.label}
        </span>
      </div>

      {/* Order ID */}
      <p className="text-dark-400 dark:text-dark-600 text-xs mb-3 font-mono">#{order._id?.slice(-8).toUpperCase()}</p>

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        {/* Cook actions */}
        {actions.map(({ status: nextStatus, label, variant }) => (
          <button
            key={nextStatus}
            onClick={() => onStatusUpdate(order._id, nextStatus)}
            className={`text-xs px-4 py-2 rounded-lg font-medium transition-all
              ${variant === 'primary' ? 'bg-primary-500 hover:bg-primary-400 text-white' :
                variant === 'success' ? 'bg-green-500 hover:bg-green-400 text-white' :
                'bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30'}`}
          >
            {label}
          </button>
        ))}

        {/* Customer: cancel */}
        {canCancel && (
          <button
            onClick={() => onStatusUpdate(order._id, 'cancelled')}
            className="text-xs px-4 py-2 rounded-lg font-medium bg-dark-100 dark:bg-dark-800 hover:bg-dark-200 dark:hover:bg-dark-700
                       text-red-500 dark:text-red-400 border border-dark-200 dark:border-dark-700 transition-all"
          >
            Cancel Order
          </button>
        )}

        {/* Customer: review */}
        {canReview && (
          <button
            onClick={() => onReview(order)}
            className="text-xs px-4 py-2 rounded-lg font-medium bg-yellow-400/10
                       hover:bg-yellow-400/20 text-yellow-400 border border-yellow-400/30 transition-all
                       flex items-center gap-1"
          >
            <Star size={12} /> Write Review
          </button>
        )}
      </div>

      {/* Rejection reason */}
      {order.rejectionReason && (
        <p className="mt-3 text-xs text-red-500 dark:text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">
          Reason: {order.rejectionReason}
        </p>
      )}
    </motion.div>
  );
};

const Orders = () => {
  const { isCook } = useAuth();
  const queryClient = useQueryClient();
  const [filterStatus, setFilterStatus] = useState('');
  const [reviewingOrder, setReviewingOrder] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ['orders', filterStatus],
    queryFn: () => orderService.getOrders({ status: filterStatus || undefined }),
    refetchInterval: 30000, // Auto-refresh every 30s
  });

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => orderService.updateOrderStatus(id, { status }),
    onSuccess: (_, { status }) => {
      toast.success(`Order ${status}!`);
      queryClient.invalidateQueries(['orders']);
    },
    onError: (err) => toast.error(err.message),
  });

  const reviewMutation = useMutation({
    mutationFn: (data) => reviewService.createReview(data),
    onSuccess: () => {
      toast.success('Review submitted! ⭐');
      setReviewingOrder(null);
      queryClient.invalidateQueries(['orders']);
    },
    onError: (err) => toast.error(err.message),
  });

  const orders = data?.orders || [];

  const STATUS_TABS = ['', 'pending', 'accepted', 'preparing', 'ready', 'delivered', 'cancelled', 'rejected'];

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="section-container">
        <div className="pt-6 mb-8 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="section-heading">
              <ShoppingBag size={28} className="inline text-primary-400 mr-2" />
              {isCook ? 'Incoming Orders' : 'My Orders'}
            </h1>
            <p className="text-dark-600 dark:text-dark-400 mt-1">
              {isCook ? 'Manage and fulfill customer orders' : 'Track your order history'}
            </p>
          </div>
        </div>

        {/* Status filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar mb-8">
          {STATUS_TABS.map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-all border capitalize
                ${filterStatus === s
                  ? 'bg-primary-500 border-primary-500 text-white shadow-glow'
                  : 'bg-white dark:bg-dark-900 border-dark-200 dark:border-dark-700 text-dark-600 dark:text-dark-300 hover:text-dark-900 dark:hover:text-white'}`}
            >
              {s || 'All Orders'}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex justify-center py-24"><LoadingSpinner size="lg" /></div>
        ) : orders.length > 0 ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
          >
            {orders.map((order) => (
              <OrderCard
                key={order._id}
                order={order}
                isCook={isCook}
                onStatusUpdate={(id, status) => statusMutation.mutate({ id, status })}
                onReview={setReviewingOrder}
              />
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-24">
            <div className="text-6xl mb-6">📦</div>
            <h3 className="text-dark-900 dark:text-white font-display font-semibold text-2xl mb-3">No orders found</h3>
            <p className="text-dark-600 dark:text-dark-400">
              {isCook ? 'No incoming orders yet. Share your meals!' : 'You haven\'t placed any orders yet.'}
            </p>
          </div>
        )}
      </div>

      {/* Review Modal */}
      {reviewingOrder && (
        <ReviewModal
          order={reviewingOrder}
          onClose={() => setReviewingOrder(null)}
          onSubmit={(data) => reviewMutation.mutate(data)}
        />
      )}
    </div>
  );
};

export default Orders;
