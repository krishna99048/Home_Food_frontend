import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { ArrowLeft, Plus, X, ChefHat } from 'lucide-react';
import { mealService } from '../services/mealService';
import { fadeUpVariants, staggerContainer } from '../animations/motionVariants';

const CATEGORIES = ['Indian','Chinese','Italian','Mexican','Continental','South Indian','North Indian','Desserts','Beverages','Snacks','Other'];
const SPICE_LEVELS = ['mild','medium','hot','very-hot'];

const PostMeal = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [ingredients, setIngredients] = useState([]);
  const [allergens, setAllergens] = useState([]);
  const [tags, setTags] = useState([]);
  const [newIngredient, setNewIngredient] = useState('');
  const [newAllergen, setNewAllergen] = useState('');
  const [newTag, setNewTag] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { category: 'Indian', spiceLevel: 'medium', isVeg: true, quantity: 1, preparationTime: 30 },
  });

  const createMutation = useMutation({
    mutationFn: (data) => mealService.createMeal(data),
    onSuccess: () => {
      toast.success('Meal listed successfully! 🎉');
      queryClient.invalidateQueries(['meals']);
      queryClient.invalidateQueries(['cook-meals']);
      navigate('/dashboard');
    },
    onError: (err) => toast.error(err.message),
  });

  const onSubmit = (data) => {
    createMutation.mutate({
      ...data,
      price: Number(data.price),
      quantity: Number(data.quantity),
      preparationTime: Number(data.preparationTime),
      isVeg: data.isVeg === 'true' || data.isVeg === true,
      ingredients,
      allergens,
      tags,
      images: imageUrl ? [imageUrl] : [],
    });
  };

  const addToList = (item, list, setList, setInput) => {
    const trimmed = item.trim();
    if (trimmed && !list.includes(trimmed)) {
      setList([...list, trimmed]);
      setInput('');
    }
  };

  const removeFromList = (item, list, setList) => setList(list.filter((i) => i !== item));

  return (
    <div className="min-h-screen pt-20 pb-16">
      <div className="section-container max-w-3xl">
        <div className="mt-6 mb-8">
          <button onClick={() => navigate(-1)} className="btn-ghost mb-4">
            <ArrowLeft size={18} /> Back
          </button>
          <h1 className="section-heading">
            <ChefHat size={28} className="inline text-primary-400 mr-2" />
            Post a <span className="gradient-text">New Meal</span>
          </h1>
          <p className="text-dark-600 dark:text-dark-400 mt-2">Share your homemade recipe with the neighborhood</p>
        </div>

        <motion.form
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >
          {/* Basic Info */}
          <motion.div variants={fadeUpVariants} className="card p-6 space-y-4">
            <h2 className="text-dark-900 dark:text-white font-semibold text-lg">Basic Information</h2>
            <div>
              <label className="input-label">Meal Title *</label>
              <input
                id="meal-title"
                type="text"
                placeholder="e.g. Homemade Butter Chicken"
                className={`input-field ${errors.title ? 'border-red-500' : ''}`}
                {...register('title', {
                  required: 'Title is required',
                  minLength: { value: 3, message: 'At least 3 characters' },
                })}
              />
              {errors.title && <p className="text-red-400 text-xs mt-1">{errors.title.message}</p>}
            </div>
            <div>
              <label className="input-label">Description *</label>
              <textarea
                id="meal-description"
                rows={4}
                placeholder="Describe your meal — ingredients, taste, how it's cooked..."
                className={`input-field resize-none ${errors.description ? 'border-red-500' : ''}`}
                {...register('description', {
                  required: 'Description is required',
                  minLength: { value: 10, message: 'At least 10 characters' },
                })}
              />
              {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>}
            </div>
            <div>
              <label className="input-label">Meal Image URL (optional)</label>
              <input
                type="url"
                placeholder="https://example.com/image.jpg"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="input-field"
              />
              {imageUrl && (
                <img src={imageUrl} alt="preview" className="mt-2 w-32 h-24 object-cover rounded-xl border border-dark-700"
                  onError={(e) => e.target.style.display = 'none'} />
              )}
            </div>
          </motion.div>

          {/* Pricing & Quantity */}
          <motion.div variants={fadeUpVariants} className="card p-6 space-y-4">
            <h2 className="text-dark-900 dark:text-white font-semibold text-lg">Pricing & Availability</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label className="input-label">Price (₹) *</label>
                <input
                  id="meal-price"
                  type="number"
                  min="1"
                  placeholder="150"
                  className={`input-field ${errors.price ? 'border-red-500' : ''}`}
                  {...register('price', { required: 'Price is required', min: { value: 1, message: 'Must be > 0' } })}
                />
                {errors.price && <p className="text-red-400 text-xs mt-1">{errors.price.message}</p>}
              </div>
              <div>
                <label className="input-label">Portions Available *</label>
                <input
                  id="meal-quantity"
                  type="number"
                  min="1"
                  className="input-field"
                  {...register('quantity', { required: true, min: 1 })}
                />
              </div>
              <div>
                <label className="input-label">Prep Time (min)</label>
                <input
                  type="number"
                  min="5"
                  className="input-field"
                  {...register('preparationTime')}
                />
              </div>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div variants={fadeUpVariants} className="card p-6 space-y-4">
            <h2 className="text-dark-900 dark:text-white font-semibold text-lg">Meal Details</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div>
                <label className="input-label">Category</label>
                <select className="input-field" {...register('category')}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="input-label">Diet Type</label>
                <select className="input-field" {...register('isVeg')}>
                  <option value="true">🥦 Vegetarian</option>
                  <option value="false">🍗 Non-Vegetarian</option>
                </select>
              </div>
              <div>
                <label className="input-label">Spice Level</label>
                <select className="input-field appearance-none bg-dark-50 dark:bg-dark-800" {...register('spiceLevel')}>
                  {SPICE_LEVELS.map((s) => (
                    <option key={s} value={s} className="bg-white dark:bg-dark-800 text-dark-900 dark:text-white">{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>

          {/* Ingredients */}
          <motion.div variants={fadeUpVariants} className="card p-6 space-y-4">
            <h2 className="text-dark-900 dark:text-white font-semibold text-lg">Ingredients & Allergens</h2>
            {/* Ingredients */}
            <div>
              <label className="input-label">Ingredients</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="Add ingredient..."
                  value={newIngredient}
                  onChange={(e) => setNewIngredient(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addToList(newIngredient, ingredients, setIngredients, setNewIngredient))}
                  className="input-field"
                />
                <button type="button" onClick={() => addToList(newIngredient, ingredients, setIngredients, setNewIngredient)}
                  className="btn-secondary px-3">
                  <Plus size={16} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {ingredients.map((item) => (
                  <span key={item} className="badge bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-200 border-dark-200 dark:border-dark-700 gap-1.5">
                    {item}
                    <button type="button" onClick={() => removeFromList(item, ingredients, setIngredients)}>
                      <X size={11} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
            {/* Allergens */}
            <div>
              <label className="input-label">Allergens (optional)</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="e.g. Nuts, Dairy, Gluten..."
                  value={newAllergen}
                  onChange={(e) => setNewAllergen(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addToList(newAllergen, allergens, setAllergens, setNewAllergen))}
                  className="input-field"
                />
                <button type="button" onClick={() => addToList(newAllergen, allergens, setAllergens, setNewAllergen)}
                  className="btn-secondary px-3">
                  <Plus size={16} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {allergens.map((item) => (
                  <span key={item} className="badge bg-red-500/10 text-red-400 border-red-500/30 gap-1.5">
                    {item}
                    <button type="button" onClick={() => removeFromList(item, allergens, setAllergens)}>
                      <X size={11} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
            {/* Tags */}
            <div>
              <label className="input-label">Tags (optional)</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder="e.g. spicy, homestyle, mom-recipe..."
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addToList(newTag, tags, setTags, setNewTag))}
                  className="input-field"
                />
                <button type="button" onClick={() => addToList(newTag, tags, setTags, setNewTag)}
                  className="btn-secondary px-3">
                  <Plus size={16} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {tags.map((item) => (
                  <span key={item} className="badge bg-primary-500/10 text-primary-400 border-primary-500/30 gap-1.5">
                    #{item}
                    <button type="button" onClick={() => removeFromList(item, tags, setTags)}>
                      <X size={11} />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Submit */}
          <motion.div variants={fadeUpVariants} className="flex gap-4">
            <button type="button" onClick={() => navigate(-1)} className="btn-secondary flex-1">
              Cancel
            </button>
            <button
              id="post-meal-submit-btn"
              type="submit"
              disabled={createMutation.isPending}
              className="btn-primary flex-1"
            >
              {createMutation.isPending ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Posting...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <ChefHat size={18} /> Post Meal
                </span>
              )}
            </button>
          </motion.div>
        </motion.form>
      </div>
    </div>
  );
};

export default PostMeal;
