import { useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import StarRating from './StarRating';

export default function ProductCard({ product, onAddToCart }) {
  const [wishlisted, setWishlisted] = useState(false);

  return (
    <div className="group relative bg-white rounded-lg overflow-hidden border border-gray-100 hover:shadow-md transition-shadow">
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.tag && (
          <span className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider ${
            product.tag === 'Sale' ? 'bg-red-500 text-white' : 'bg-luxe-gold text-white'
          }`}>
            {product.tag}
          </span>
        )}
        <button
          onClick={() => setWishlisted(!wishlisted)}
          className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm hover:scale-110 transition-transform"
          aria-label="Wishlist"
        >
          <Heart
            size={14}
            className={wishlisted ? 'fill-red-500 text-red-500' : 'text-gray-400'}
          />
        </button>
      </div>

      {/* Info */}
      <div className="p-3">
        <p className="text-[10px] font-bold tracking-widest text-luxe-gold uppercase mb-0.5">
          {product.brand}
        </p>
        <p className="text-sm font-semibold text-gray-900 mb-1 truncate">{product.name}</p>
        <StarRating rating={product.rating} reviews={product.reviews} />
        <div className="flex items-center justify-between mt-2">
          <div>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through mr-1">
                ${product.originalPrice}
              </span>
            )}
            <span className="text-sm font-bold text-gray-900">${product.price}</span>
          </div>
        </div>
        <button
          onClick={() => onAddToCart(product)}
          className="mt-2 w-full flex items-center justify-center gap-1.5 py-2 bg-gray-900 text-white text-xs font-semibold rounded hover:bg-luxe-gold transition-colors"
        >
          <ShoppingCart size={13} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
