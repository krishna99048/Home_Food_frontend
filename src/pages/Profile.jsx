import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { User, MapPin, Phone, Edit3, Save, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { fadeUpVariants, staggerContainer } from '../animations/motionVariants';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      name: user?.name || '',
      phone: user?.phone || '',
      bio: user?.bio || '',
      avatar: user?.avatar || '',
    },
  });

  const updateMutation = useMutation({
    mutationFn: (data) => authService.updateProfile(data),
    onSuccess: (res) => {
      updateUser(res.user);
      toast.success('Profile updated!');
      setIsEditing(false);
    },
    onError: (err) => toast.error(err.message),
  });

  const onSubmit = (data) => updateMutation.mutate(data);

  const cancelEdit = () => {
    reset();
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="section-container max-w-2xl">
        <div className="pt-6 mb-8">
          <h1 className="section-heading">
            My <span className="gradient-text">Profile</span>
          </h1>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          {/* Avatar + Name Card */}
          <motion.div variants={fadeUpVariants} className="card p-6 flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500
                            flex items-center justify-center text-white text-3xl font-bold overflow-hidden shrink-0">
              {user?.avatar
                ? <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                : user?.name?.charAt(0).toUpperCase()
              }
            </div>
            <div>
              <h2 className="text-dark-900 dark:text-white font-display font-bold text-2xl">{user?.name}</h2>
              <p className="text-dark-600 dark:text-dark-400 text-sm">{user?.email}</p>
              <span className="badge badge-status capitalize mt-2">{user?.role}</span>
              {user?.rating > 0 && (
                <p className="text-yellow-400 text-sm mt-1">
                  ⭐ {user.rating.toFixed(1)} ({user.totalReviews} reviews)
                </p>
              )}
            </div>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="btn-secondary ml-auto flex items-center gap-2"
              >
                <Edit3 size={16} /> Edit
              </button>
            )}
          </motion.div>

          {/* Edit Form / Info Display */}
          <motion.div variants={fadeUpVariants} className="card p-6">
            {isEditing ? (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <h3 className="text-dark-900 dark:text-white font-semibold mb-4">Edit Profile</h3>
                <div>
                  <label className="input-label">Full Name</label>
                  <input type="text" className={`input-field ${errors.name ? 'border-red-500' : ''}`}
                    {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Too short' } })} />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="input-label">Phone Number</label>
                  <input type="tel" placeholder="+91 98765 43210" className="input-field"
                    {...register('phone')} />
                </div>
                <div>
                  <label className="input-label">Bio</label>
                  <textarea rows={3} placeholder="Tell us about yourself..." className="input-field resize-none"
                    {...register('bio', { maxLength: { value: 200, message: 'Max 200 characters' } })} />
                </div>
                <div>
                  <label className="input-label">Avatar URL</label>
                  <input type="url" placeholder="https://..." className="input-field"
                    {...register('avatar')} />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={cancelEdit} className="btn-secondary flex-1 flex items-center justify-center gap-2">
                    <X size={16} /> Cancel
                  </button>
                  <button type="submit" disabled={updateMutation.isPending} className="btn-primary flex-1 flex items-center justify-center gap-2">
                    {updateMutation.isPending
                      ? <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Saving...</span>
                      : <><Save size={16} /> Save Changes</>
                    }
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <h3 className="text-dark-900 dark:text-white font-semibold mb-4">Profile Information</h3>
                {[
                  { icon: User, label: 'Full Name', value: user?.name },
                  { icon: Phone, label: 'Phone', value: user?.phone || 'Not set' },
                  { icon: MapPin, label: 'City', value: user?.location?.city || 'Not set' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 p-3 bg-dark-50 dark:bg-dark-800 rounded-xl border border-dark-200 dark:border-dark-700">
                    <Icon size={16} className="text-primary-500 dark:text-primary-400 shrink-0" />
                    <div>
                      <p className="text-dark-500 dark:text-dark-400 text-xs">{label}</p>
                      <p className="text-dark-900 dark:text-white text-sm">{value}</p>
                    </div>
                  </div>
                ))}
                {user?.bio && (
                  <div className="p-3 bg-dark-50 dark:bg-dark-800 rounded-xl border border-dark-200 dark:border-dark-700">
                    <p className="text-dark-500 dark:text-dark-400 text-xs mb-1">Bio</p>
                    <p className="text-dark-900 dark:text-white text-sm">{user.bio}</p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
