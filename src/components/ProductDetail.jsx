import { useState } from 'react';
import { ShoppingCart, Zap, Truck, RotateCcw, Shield } from 'lucide-react';
import StarRating from './StarRating';
import { featuredProduct } from '../data/products';

export default function ProductDetail({ onAddToCart }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(featuredProduct.colors[0]);
  const [qty, setQty] = useState(1);

  const handleAddToCart = () => {
    onAddToCart({
      id: featuredProduct.id,
      name: featuredProduct.name,
      price: featuredProduct.price,
      image: featuredProduct.images[0],
    });
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <h2 className="text-2xl font-bold text-gray-900 mb-8 font-serif">Featured Product</h2>
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Image Gallery */}
          <div className="flex gap-3 p-6 bg-gray-50">
            {/* Thumbnails */}
            <div className="flex flex-col gap-2">
              {featuredProduct.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-16 h-20 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-colors ${
                    selectedImage === i ? 'border-luxe-gold' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            {/* Main Image */}
            <div className="flex-1 rounded-xl overflow-hidden aspect-[3/4]">
              <img
                src={featuredProduct.images[selectedImage]}
                alt={featuredProduct.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold tracking-widest text-luxe-gold uppercase mb-1">LUXE</p>
              <h3 className="text-xl font-bold text-gray-900 font-serif mb-2">
                {featuredProduct.name}
              </h3>
              <p className="text-2xl font-bold text-gray-900 mb-3">
                ${featuredProduct.price.toFixed(2)}
              </p>
              <StarRating rating={4.7} reviews={128} />
              <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                {featuredProduct.description}
              </p>

              {/* Size */}
              <div className="mt-5">
                <p className="text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Size</p>
                <div className="flex gap-2">
                  {featuredProduct.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-9 h-9 text-xs font-semibold border rounded transition-colors ${
                        selectedSize === size
                          ? 'bg-gray-900 text-white border-gray-900'
                          : 'border-gray-200 text-gray-700 hover:border-gray-400'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color */}
              <div className="mt-4">
                <p className="text-xs font-bold text-gray-700 mb-2 uppercase tracking-wider">Color</p>
                <div className="flex gap-2">
                  {featuredProduct.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`w-7 h-7 rounded-full border-2 transition-all ${
                        selectedColor === color ? 'border-luxe-gold scale-110' : 'border-gray-200'
                      }`}
                      style={{ backgroundColor: color }}
                      aria-label={`Color ${color}`}
                    />
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="mt-4 flex items-center gap-3">
                <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">Qty</p>
                <div className="flex items-center border border-gray-200 rounded">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-sm font-medium">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 space-y-3">
              <button
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gray-900 text-white font-semibold text-sm rounded hover:bg-gray-700 transition-colors"
              >
                <ShoppingCart size={16} />
                Add to Cart
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-3 bg-luxe-gold text-white font-semibold text-sm rounded hover:bg-yellow-700 transition-colors">
                <Zap size={16} />
                Buy Now
              </button>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                {[
                  { icon: Truck, label: 'Free Shipping' },
                  { icon: RotateCcw, label: 'Easy Returns' },
                  { icon: Shield, label: 'Secure Payment' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1 text-center">
                    <Icon size={18} className="text-gray-500" />
                    <span className="text-[10px] text-gray-500 leading-tight">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
