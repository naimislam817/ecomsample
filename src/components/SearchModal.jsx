import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { products } from '../data/products';

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');

  const results = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
          <Search size={18} className="text-gray-400 flex-shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            className="flex-1 text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
          />
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700">
            <X size={18} />
          </button>
        </div>

        {/* Results */}
        {results.length > 0 && (
          <ul className="max-h-72 overflow-y-auto divide-y divide-gray-50">
            {results.map((p) => (
              <li key={p.id}>
                <button
                  onClick={onClose}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-10 h-12 object-cover rounded bg-gray-100 flex-shrink-0"
                  />
                  <div>
                    <p className="text-xs font-bold text-luxe-gold uppercase tracking-wider">
                      {p.brand}
                    </p>
                    <p className="text-sm font-medium text-gray-900">{p.name}</p>
                    <p className="text-xs text-gray-500">${p.price}</p>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        )}

        {query && results.length === 0 && (
          <p className="px-4 py-6 text-sm text-gray-400 text-center">
            No results for "{query}"
          </p>
        )}

        {!query && (
          <p className="px-4 py-6 text-sm text-gray-400 text-center">
            Start typing to search products…
          </p>
        )}
      </div>
    </div>
  );
}
