import { X, Minus, Plus, Trash2 } from 'lucide-react';

export default function CartSidebar({ isOpen, onClose, items, onUpdateQty, onRemove }) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white z-50 shadow-2xl flex flex-col transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-900 text-lg">Sidebar</h3>
          <button onClick={onClose} className="p-1 text-gray-500 hover:text-gray-900">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto py-4 px-5 space-y-4">
          {items.length === 0 ? (
            <p className="text-center text-gray-400 text-sm pt-8">Your cart is empty</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-20 object-cover rounded-md flex-shrink-0 bg-gray-100"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-900 leading-snug mb-2 line-clamp-2">
                    {item.name}
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQty(item.id, item.qty - 1)}
                      className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="text-xs font-medium w-4 text-center">{item.qty}</span>
                    <button
                      onClick={() => onUpdateQty(item.id, item.qty + 1)}
                      className="w-5 h-5 border border-gray-300 rounded flex items-center justify-center hover:bg-gray-100"
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1.5">${item.price.toFixed(2)}</p>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="text-gray-300 hover:text-red-400 self-start mt-1"
                  aria-label="Remove"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 p-5 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            <button className="w-full py-3 bg-luxe-gold text-white font-semibold text-sm rounded hover:bg-yellow-700 transition-colors">
              Checkout
            </button>
            <button
              onClick={onClose}
              className="w-full py-2.5 border border-gray-200 text-gray-700 font-medium text-sm rounded hover:bg-gray-50 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
