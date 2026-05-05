import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AnimatePresence, motion } from 'framer-motion';
import toast from 'react-hot-toast';
import {
  Star, MapPin, Clock, Flame, Leaf, ChefHat,
  ShoppingCart, ArrowLeft, Minus, Plus, Shield,
  CreditCard, Wallet, Send, X, CheckCircle
} from 'lucide-react';
import { mealService } from '../services/mealService';
import { orderService, reviewService } from '../services/orderService';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { fadeUpVariants, staggerContainer } from '../animations/motionVariants';

const SPICE_LABELS = { mild: '🟢 Mild', medium: '🟡 Medium', hot: '🟠 Hot', 'very-hot': '🔴 Very Hot' };

const CheckoutModal = ({ meal, quantity, onClose, onConfirm, isPending }) => {
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [instructions, setInstructions] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');

  const totalPrice = meal.price * quantity;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-dark-950/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-white dark:bg-dark-900 border border-dark-200 dark:border-dark-700 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col"
      >
        {/* Header */}
        <div className="p-6 border-b border-dark-100 dark:border-dark-800 flex items-center justify-between">
          <div>
            <h2 className="text-dark-900 dark:text-white font-display font-bold text-2xl">Confirm Your Order</h2>
            <p className="text-dark-500 text-sm mt-0.5">Finalize your meal details</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-dark-100 dark:hover:bg-dark-800 rounded-xl transition-colors">
            <X size={20} className="text-dark-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left: Summary */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <img src={meal.images[0]} alt={meal.title} className="w-20 h-20 rounded-2xl object-cover shadow-md" />
                <div>
                  <h3 className="text-dark-900 dark:text-white font-bold text-lg">{meal.title}</h3>
                  <p className="text-dark-500 text-sm">{quantity} servings × ₹{meal.price}</p>
                  <p className="text-primary-500 font-bold text-xl mt-1">₹{totalPrice.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="divider opacity-30" />

              <div>
                <h4 className="text-dark-900 dark:text-white font-semibold text-sm mb-3 flex items-center gap-2">
                  <Wallet size={16} className="text-primary-500" /> Payment Method
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'cash', label: 'Cash on Pickup', icon: Wallet },
                    { id: 'online', label: 'Online Pay', icon: CreditCard },
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setPaymentMethod(p.id)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-2xl border-2 transition-all
                        ${paymentMethod === p.id 
                          ? 'border-primary-500 bg-primary-500/10' 
                          : 'border-dark-100 dark:border-dark-800 bg-dark-50 dark:bg-dark-950 hover:border-dark-200 dark:hover:border-dark-700'}`}
                    >
                      <p.icon size={20} className={paymentMethod === p.id ? 'text-primary-500' : 'text-dark-400'} />
                      <span className={`text-xs font-semibold ${paymentMethod === p.id ? 'text-dark-900 dark:text-white' : 'text-dark-500'}`}>{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Delivery Details */}
            <div className="space-y-4">
              <h4 className="text-dark-900 dark:text-white font-semibold text-sm mb-1 flex items-center gap-2">
                <MapPin size={16} className="text-primary-500" /> Delivery Address
              </h4>
              <div className="space-y-3">
                <input 
                  type="text" 
                  placeholder="Street Address / Door No." 
                  className="input-field py-2.5 text-sm"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                />
                <div className="grid grid-cols-2 gap-3">
                  <input 
                    type="text" 
                    placeholder="City" 
                    className="input-field py-2.5 text-sm"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                  <input 
                    type="text" 
                    placeholder="Pincode" 
                    className="input-field py-2.5 text-sm"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                  />
                </div>
                <div>
                  <h4 className="text-dark-900 dark:text-white font-semibold text-sm mb-2 flex items-center gap-2 mt-4">
                    <Send size={16} className="text-primary-500" /> Special Instructions
                  </h4>
                  <textarea 
                    rows={2} 
                    placeholder="Extra spicy, no salt, etc." 
                    className="input-field text-sm"
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 bg-dark-50 dark:bg-dark-950 border-t border-dark-100 dark:border-dark-800">
          <button
            onClick={() => onConfirm({ 
              mealId: meal._id, 
              quantity, 
              paymentMethod, 
              specialInstructions: instructions,
              deliveryAddress: { address, city, pincode }
            })}
            disabled={isPending}
            className="btn-primary w-full py-4 text-lg shadow-glow hover:shadow-glow-lg group"
          >
            {isPending ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {paymentMethod === 'online' ? 'Initiating Payment...' : 'Processing Order...'}
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                {paymentMethod === 'online' ? 'Pay Now & Confirm' : 'Confirm & Place Order'} 
                <ArrowLeft size={20} className="rotate-180 group-hover:translate-x-1 transition-transform" />
              </span>
            )}
          </button>
          
          {paymentMethod === 'online' && (
            <div className="mt-4 flex items-center justify-center gap-4 opacity-60 grayscale hover:grayscale-0 transition-all">
              <img src="https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg" alt="Razorpay" className="h-4" />
              <div className="w-px h-3 bg-dark-300" />
              <div className="flex items-center gap-1 text-[10px] text-dark-500 font-bold uppercase tracking-widest">
                <Shield size={10} /> Secure SSL Encrypted
              </div>
            </div>
          )}
          
          <p className="text-center text-dark-500 text-[10px] mt-4 uppercase tracking-widest font-bold">
            By placing this order, you agree to NeighborPlate Terms & Conditions
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const PaymentOverlay = ({ order, user, onComplete, onCancel }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState('info'); // info -> method -> processing -> verified

  const handlePayment = async () => {
    try {
      setIsProcessing(true);
      
      // 1. Initiate payment on backend to get Razorpay Order ID
      const { data } = await orderService.initiatePayment(order._id);
      
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_6kP6w9mK5o6XvY', // Public Key
        amount: data.amount,
        currency: data.currency,
        name: 'NeighborPlate',
        description: `Order for ${order.mealSnapshot.title}`,
        image: '/logo.png',
        order_id: data.orderId,
        handler: async (response) => {
          setStep('processing'); // Show "Verifying" step
          try {
            await orderService.verifyPayment({
              ...response,
              orderId: order._id
            });
            setStep('verified');
            setTimeout(() => onComplete(), 1500);
          } catch (err) {
            toast.error('Payment verification failed.');
            setStep('method');
            setIsProcessing(false);
          }
        },
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: { color: '#f97316' },
        modal: {
          ondismiss: () => {
            setIsProcessing(false);
            setStep('method');
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error('Could not initiate payment.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl"
      >
        <div className="bg-[#1c2438] p-5 text-white flex items-center justify-between">
          <img src="https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg" alt="Razorpay" className="h-4 brightness-0 invert" />
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold opacity-60 tracking-widest uppercase">Amount</span>
            <span className="text-sm font-bold">₹{order.totalAmount}.00</span>
          </div>
        </div>
        
        <div className="p-6">
          {step === 'info' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <div className="flex items-center gap-3 mb-6 p-3 bg-dark-50 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold">
                  {user?.name?.charAt(0)}
                </div>
                <div>
                  <p className="text-dark-900 font-bold text-sm">{user?.name}</p>
                  <p className="text-dark-500 text-xs">{user?.email}</p>
                </div>
              </div>
              
              <h4 className="text-dark-900 font-bold text-sm mb-4">Choose Payment Method</h4>
              <div className="space-y-3">
                {[
                  { id: 'upi', label: 'UPI (GPay, PhonePe, Paytm)', icon: '📱' },
                  { id: 'card', label: 'Cards (Visa, Mastercard, RuPay)', icon: '💳' },
                  { id: 'nb', label: 'Netbanking', icon: '🏦' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setStep('method')}
                    className="w-full flex items-center justify-between p-4 rounded-xl border border-dark-100 hover:border-primary-500 hover:bg-primary-50/30 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{m.icon}</span>
                      <span className="text-dark-700 font-medium text-sm">{m.label}</span>
                    </div>
                    <ArrowLeft size={16} className="rotate-180 text-dark-300 group-hover:text-primary-500 transition-colors" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'method' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="text-center">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield size={28} className="text-green-600" />
              </div>
              <h3 className="text-dark-900 font-bold text-lg mb-2">Secure Payment</h3>
              <p className="text-dark-500 text-sm mb-8">You are paying <span className="font-bold text-dark-900">₹{order.totalAmount}</span> to NeighborPlate</p>
              
              <button
                onClick={handlePayment}
                className="w-full py-4 rounded-xl bg-[#3395ff] text-white font-bold text-lg hover:bg-[#2274cc] transition-all shadow-lg"
              >
                Pay Now
              </button>
              <button onClick={() => setStep('info')} className="mt-4 text-dark-400 text-sm hover:text-dark-600">
                Go Back
              </button>
            </motion.div>
          )}

          {step === 'processing' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-10 text-center">
              <div className="relative w-20 h-20 mx-auto mb-6">
                <div className="absolute inset-0 border-4 border-primary-100 rounded-full" />
                <div className="absolute inset-0 border-4 border-primary-600 rounded-full border-t-transparent animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Shield size={24} className="text-primary-600 animate-pulse" />
                </div>
              </div>
              <h3 className="text-dark-900 font-bold text-lg mb-2">Verifying Payment</h3>
              <p className="text-dark-500 text-sm">Please wait while we verify with your bank...</p>
            </motion.div>
          )}

          {step === 'verified' && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              className="py-10 text-center"
            >
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow-success">
                <motion.div
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <CheckCircle size={40} className="text-white" />
                </motion.div>
              </div>
              <h3 className="text-dark-900 font-bold text-2xl mb-2">Payment Verified!</h3>
              <p className="text-dark-500 text-sm">Your order has been successfully placed.</p>
            </motion.div>
          )}
        </div>
        
        <div className="p-4 bg-dark-50 border-t border-dark-100 flex items-center justify-between">
          <div className="flex items-center gap-1 text-[10px] text-dark-400 font-bold uppercase tracking-tighter">
            <Shield size={10} /> Secured by Razorpay
          </div>
          {step !== 'verified' && (
            <button onClick={onCancel} className="text-[10px] text-red-400 font-bold uppercase hover:text-red-500 transition-colors">
              Cancel
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const MealDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user, isCustomer } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [processingOrder, setProcessingOrder] = useState(null);
  const queryClient = useQueryClient();

  const { data: mealData, isLoading } = useQuery({
    queryKey: ['meal', id],
    queryFn: () => mealService.getMealById(id),
  });

  const { data: reviewsData } = useQuery({
    queryKey: ['reviews', id],
    queryFn: () => reviewService.getMealReviews(id),
    enabled: !!id,
  });

  const orderMutation = useMutation({
    mutationFn: (data) => orderService.placeOrder(data),
    onSuccess: (res) => {
      if (res.order.paymentMethod === 'online') {
        setProcessingOrder(res.order);
        setIsCheckoutOpen(false);
      } else {
        toast.success('Order placed successfully! 🎉');
        queryClient.invalidateQueries(['orders']);
        navigate('/orders');
      }
    },
    onError: (err) => toast.error(err.message),
  });

  const meal = mealData?.meal;
  const reviews = reviewsData?.reviews || [];

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center">
      <LoadingSpinner size="xl" />
    </div>
  );

  if (!meal) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">🍽️</div>
        <h2 className="text-dark-900 dark:text-white text-2xl font-bold mb-2">Meal not found</h2>
        <button onClick={() => navigate('/meals')} className="btn-primary mt-4">
          Browse Meals
        </button>
      </div>
    </div>
  );

  const { title, description, price, category, images, cookId, rating,
    totalReviews, isVeg, spiceLevel, preparationTime, quantity: availableQty,
    ingredients, allergens, tags } = meal;

  const handleOrder = () => {
    if (!isAuthenticated) { 
      toast.error('Please login to place an order.');
      navigate('/login', { state: { from: { pathname: `/meals/${id}` } } }); 
      return; 
    }
    if (!isCustomer) { 
      toast.error('Only customers can place orders.'); 
      return; 
    }
    setIsCheckoutOpen(true);
  };

  const totalPrice = price * quantity;

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="section-container">
        {/* Back */}
        <button onClick={() => navigate(-1)} className="btn-ghost mb-6 mt-4">
          <ArrowLeft size={18} /> Back
        </button>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Image */}
          <motion.div variants={fadeUpVariants} initial="hidden" animate="visible">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <img
                src={images?.[0] || 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700&h=500&fit=crop'}
                alt={title}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=700&h=500&fit=crop'; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/40 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className={`badge ${isVeg ? 'badge-veg' : 'badge-nonveg'}`}>
                  <Leaf size={10} /> {isVeg ? 'Veg' : 'Non-Veg'}
                </span>
                <span className="badge bg-white/80 dark:bg-dark-900/80 text-dark-800 dark:text-dark-200 border border-dark-200 dark:border-dark-700 backdrop-blur-sm">{category}</span>
              </div>
              <div className="absolute bottom-4 right-4">
                <span className="glass-card px-3 py-1.5 text-sm font-semibold text-dark-900 dark:text-white flex items-center gap-1">
                  {SPICE_LABELS[spiceLevel] || '🟡 Medium'}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Details */}
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-5">
            <motion.div variants={fadeUpVariants}>
              <h1 className="font-display font-bold text-3xl text-dark-900 dark:text-white mb-2">{title}</h1>
              <div className="flex items-center gap-4 flex-wrap">
                {rating > 0 && (
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-dark-900 dark:text-white font-semibold">{rating.toFixed(1)}</span>
                    <span className="text-dark-500 dark:text-dark-400 text-sm">({totalReviews} reviews)</span>
                  </div>
                )}
                <div className="flex items-center gap-1 text-dark-500 dark:text-dark-400 text-sm">
                  <Clock size={14} /> {preparationTime} min prep
                </div>
                <div className="text-dark-500 dark:text-dark-400 text-sm">
                  {availableQty} portions left
                </div>
              </div>
            </motion.div>

            {/* Cook Info */}
            <motion.div variants={fadeUpVariants} className="glass-card p-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500 to-accent-500
                              flex items-center justify-center text-white font-bold text-lg overflow-hidden shrink-0">
                {cookId?.avatar
                  ? <img src={cookId.avatar} alt={cookId?.name} className="w-full h-full object-cover" />
                  : cookId?.name?.charAt(0).toUpperCase()
                }
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-dark-900 dark:text-white font-semibold">{cookId?.name}</p>
                  <ChefHat size={14} className="text-primary-500 dark:text-primary-400" />
                </div>
                <div className="flex items-center gap-3 text-xs text-dark-500 dark:text-dark-400">
                  {cookId?.rating > 0 && (
                    <span className="flex items-center gap-1">
                      <Star size={11} className="text-yellow-400 fill-yellow-400" />
                      {cookId.rating.toFixed(1)} ({cookId.totalReviews} reviews)
                    </span>
                  )}
                  {cookId?.location?.city && (
                    <span className="flex items-center gap-1">
                      <MapPin size={11} /> {cookId.location.city}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Price */}
            <motion.div variants={fadeUpVariants} className="flex items-center gap-3">
              <span className="font-display font-bold text-4xl text-primary-500 dark:text-primary-400">₹{price}</span>
              <span className="text-dark-500 dark:text-dark-400">per serving</span>
            </motion.div>

            {/* Quantity Selector */}
            {availableQty > 0 ? (
              <motion.div variants={fadeUpVariants} className="flex items-center gap-4">
                <div className="flex items-center gap-3 bg-dark-100 dark:bg-dark-800 border border-dark-200 dark:border-dark-700 rounded-xl p-1">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 rounded-lg bg-dark-200 dark:bg-dark-700 hover:bg-dark-300 dark:hover:bg-dark-600 text-dark-900 dark:text-white flex items-center justify-center transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="text-dark-900 dark:text-white font-bold text-lg w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(availableQty, q + 1))}
                    className="w-9 h-9 rounded-lg bg-dark-200 dark:bg-dark-700 hover:bg-dark-300 dark:hover:bg-dark-600 text-dark-900 dark:text-white flex items-center justify-center transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <div>
                  <p className="text-dark-500 dark:text-dark-400 text-xs">Total</p>
                  <p className="text-dark-900 dark:text-white font-bold text-xl">₹{totalPrice.toLocaleString('en-IN')}</p>
                </div>
              </motion.div>
            ) : (
              <div className="badge bg-red-500/10 text-red-400 border-red-500/30 text-sm px-4 py-2">
                Sold Out
              </div>
            )}

            {/* Order Button */}
            <motion.div variants={fadeUpVariants}>
              <button
                id="place-order-btn"
                onClick={handleOrder}
                disabled={orderMutation.isPending || availableQty === 0}
                className="btn-primary w-full py-4 text-base disabled:opacity-50"
              >
                <span className="flex items-center justify-center gap-2">
                  <ShoppingCart size={20} />
                  {availableQty > 0 ? `Place Order · ₹${totalPrice.toLocaleString('en-IN')}` : 'Sold Out'}
                </span>
              </button>
              <div className="flex items-center justify-center gap-2 mt-3 text-dark-500 dark:text-dark-400 text-xs">
                <Shield size={13} /> Safe & secure ordering
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mt-12 border-b border-dark-800 flex gap-6">
          {['details', 'ingredients', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-sm font-medium capitalize transition-colors border-b-2 -mb-px
                ${activeTab === tab ? 'text-primary-500 dark:text-primary-400 border-primary-500 dark:border-primary-400' : 'text-dark-500 dark:text-dark-400 border-transparent hover:text-dark-900 dark:hover:text-white'}`}
            >
              {tab} {tab === 'reviews' && reviews.length > 0 && `(${reviews.length})`}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {activeTab === 'details' && (
            <div className="space-y-4">
              <p className="text-dark-700 dark:text-dark-300 leading-relaxed">{description}</p>
              {tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {tags.map((tag) => (
                    <span key={tag} className="badge bg-dark-800 text-dark-300 border-dark-700">#{tag}</span>
                  ))}
                </div>
              )}
            </div>
          )}
          {activeTab === 'ingredients' && (
            <div className="grid sm:grid-cols-2 gap-6">
              {ingredients?.length > 0 && (
                <div>
                  <h3 className="text-dark-900 dark:text-white font-semibold mb-3">Ingredients</h3>
                  <ul className="space-y-2">
                    {ingredients.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-dark-700 dark:text-dark-300 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {allergens?.length > 0 && (
                <div>
                  <h3 className="text-dark-900 dark:text-white font-semibold mb-3">⚠️ Allergens</h3>
                  <div className="flex flex-wrap gap-2">
                    {allergens.map((a) => (
                      <span key={a} className="badge bg-red-500/10 text-red-400 border-red-500/30">{a}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
          {activeTab === 'reviews' && (
            <div className="space-y-4">
              {reviews.length === 0 ? (
                <p className="text-dark-400 text-center py-10">No reviews yet. Be the first!</p>
              ) : (
                reviews.map((review) => (
                  <div key={review._id} className="glass-card p-5 rounded-2xl">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-accent-500
                                      flex items-center justify-center text-white text-sm font-bold">
                        {review.userId?.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-dark-900 dark:text-white font-medium text-sm">{review.userId?.name}</p>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} size={12}
                              className={i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-dark-300 dark:text-dark-600'} />
                          ))}
                        </div>
                      </div>
                      <p className="text-dark-500 text-xs ml-auto">
                        {new Date(review.createdAt).toLocaleDateString('en-IN')}
                      </p>
                    </div>
                    {review.comment && <p className="text-dark-700 dark:text-dark-300 text-sm">{review.comment}</p>}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* Checkout Modal */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <CheckoutModal
            meal={meal}
            quantity={quantity}
            isPending={orderMutation.isPending}
            onClose={() => setIsCheckoutOpen(false)}
            onConfirm={(data) => orderMutation.mutate(data)}
          />
        )}
      </AnimatePresence>

      {/* Payment Overlay */}
      <AnimatePresence>
        {processingOrder && (
          <PaymentOverlay
            order={processingOrder}
            user={user}
            onCancel={() => setProcessingOrder(null)}
            onComplete={() => {
              queryClient.invalidateQueries(['orders']);
              setProcessingOrder(null);
              navigate('/orders');
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default MealDetails;
