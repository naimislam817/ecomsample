import { useState } from 'react';
import { ShoppingBag, Heart, Search, Menu, X } from 'lucide-react';

export default function Navbar({ cartCount, onCartOpen, onSearchOpen }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = ['Home', 'Shop', 'Collections', 'About', 'Contact'];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="font-serif text-2xl font-bold tracking-widest text-gray-900">
            LUXE
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors tracking-wide"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={onSearchOpen}
              className="p-2 text-gray-600 hover:text-gray-900 transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-900 transition-colors" aria-label="Wishlist">
              <Heart size={20} />
            </button>
            <button
              onClick={onCartOpen}
              className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors"
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-luxe-gold text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <a
              href="#"
              className="hidden md:inline-flex items-center px-4 py-2 border border-gray-900 text-sm font-medium text-gray-900 hover:bg-gray-900 hover:text-white transition-colors rounded"
            >
              Sign In
            </a>
            <button
              className="md:hidden p-2 text-gray-600"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white py-3 px-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="block text-sm font-medium text-gray-700 hover:text-gray-900 py-1"
            >
              {link}
            </a>
          ))}
          <a href="#" className="block text-sm font-medium text-gray-700 py-1">
            Sign In
          </a>
        </div>
      )}
    </nav>
  );
}
