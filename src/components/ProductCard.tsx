import React, { useMemo, useState } from 'react';
import { ShoppingCart, Star, Clock, Truck } from 'lucide-react';
import { Product, Review } from '../types';
import { useCart } from '../context/CartContext';
import { reviews } from '../data/reviews';

interface ProductCardProps {
  product: Product;
}

// Only one export below, all duplicates removed


export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  // Get reviews for this product
  const productReviews: Review[] = useMemo(() => reviews.filter(r => r.productId === product.id), [product.id]);
  // Review form state
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  // Add review handler (demo: store in localStorage)
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReview = {
      id: 'review-' + Date.now(),
      userId: 'demo-user',
      userName: 'Demo User',
      productId: product.id,
      rating: reviewForm.rating,
      comment: reviewForm.comment,
      createdAt: new Date()
    };
    // Save to localStorage (append)
    const allReviews = JSON.parse(localStorage.getItem('lavs_reviews') || '[]');
    allReviews.push(newReview);
    localStorage.setItem('lavs_reviews', JSON.stringify(allReviews));
    setReviewSubmitted(true);
    setReviewForm({ rating: 5, comment: '' });
  };

  // Use both static and local reviews
  const localReviews = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('lavs_reviews') || '[]').filter((r: Review) => r.productId === product.id);
    } catch {
      return [];
    }
  }, [product.id, reviewSubmitted]);
  const allProductReviews = [...productReviews, ...localReviews];
  const allAvgRating = allProductReviews.length
    ? (allProductReviews.reduce((sum, r) => sum + r.rating, 0) / allProductReviews.length).toFixed(1)
    : null;

  const handleAddToCart = () => {
    addToCart(product);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'pure-milk': return 'bg-blue-100 text-blue-800';
      case 'badham-milk': return 'bg-amber-100 text-amber-800';
      case 'flavored-shake': return 'bg-purple-100 text-purple-800';
      case 'dry-fruits-shake': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="card-bg rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 overflow-hidden group border border-amber-100/30 dark:border-slate-800/60 backdrop-blur-md">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 group-hover:rotate-2 transition-transform duration-700 rounded-t-2xl shadow-lg"
        />
        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white font-bold text-lg bg-red-500 px-4 py-2 rounded-lg">
              Sold Out
            </span>
          </div>
        )}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold shadow bg-white/80 dark:bg-slate-800/80 border border-amber-100/40 dark:border-slate-700/40 ${getCategoryColor(product.category)}`}>
            {product.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <div className="bg-white/90 dark:bg-slate-800/90 rounded-full p-2 shadow-lg border border-amber-100/40 dark:border-slate-700/40 animate-bounce">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-bold">{allAvgRating || '--'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-3">
          <h3 className="text-xl font-extrabold text-primary mb-2 tracking-tight group-hover:text-amber-600 transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-secondary text-sm leading-relaxed">{product.description}</p>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-accent drop-shadow">₹{product.price}</span>
            <span className="text-sm text-secondary">/ {product.size}</span>
          </div>
          <div className="flex items-center space-x-1 text-sm text-secondary">
            <Clock className="w-4 h-4" />
            <span>8-15 min</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex flex-wrap gap-2">
            {product.features.slice(0, 2).map((feature, index) => (
              <span
                key={index}
                className="bg-amber-50 dark:bg-slate-800 text-amber-700 dark:text-amber-300 px-2 py-1 rounded-md text-xs font-bold shadow"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        {/* Ratings and Reviews Section */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="font-bold text-sm">{allAvgRating || '--'}</span>
            <span className="text-xs text-gray-500">({allProductReviews.length} reviews)</span>
          </div>
          <div className="space-y-1 mb-2">
            {allProductReviews.slice(0,2).map((review) => (
              <div key={review.id} className="text-xs text-gray-700 dark:text-gray-300">
                <span className="font-bold">{review.userName}</span>: {review.comment}
              </div>
            ))}
            {allProductReviews.length > 2 && (
              <div className="text-xs text-blue-500">+{allProductReviews.length - 2} more reviews</div>
            )}
            {allProductReviews.length === 0 && (
              <div className="text-xs text-gray-400">No reviews yet</div>
            )}
          </div>
          {/* Review Submission Form */}
          <form onSubmit={handleReviewSubmit} className="bg-gray-50 dark:bg-slate-800 p-2 rounded-lg shadow flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold">Your Rating:</span>
              {[1,2,3,4,5].map(star => (
                <button
                  type="button"
                  key={star}
                  className={star <= reviewForm.rating ? 'text-yellow-400' : 'text-gray-300'}
                  onClick={() => setReviewForm(f => ({ ...f, rating: star }))}
                >
                  <Star className="w-4 h-4" />
                </button>
              ))}
            </div>
            <textarea
              required
              minLength={5}
              maxLength={120}
              value={reviewForm.comment}
              onChange={e => setReviewForm(f => ({ ...f, comment: e.target.value }))}
              className="w-full p-2 rounded border text-xs"
              placeholder="Write your review..."
            />
            <button type="submit" className="bg-amber-500 text-white rounded px-3 py-1 font-bold text-xs self-end">Submit Review</button>
            {reviewSubmitted && <span className="text-green-600 text-xs">Thank you for your review!</span>}
          </form>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1 text-sm text-secondary">
            <Truck className="w-4 h-4 animate-bounce" />
            <span>Express Delivery</span>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-bold transition-all duration-200 shadow-lg border-2 border-amber-200 dark:border-slate-700 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white ${
              product.inStock
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:shadow-2xl transform hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};