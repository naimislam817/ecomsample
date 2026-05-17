export default function Hero() {
  return (
    <section className="relative min-h-[520px] lg:min-h-[600px] bg-gray-900 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&q=80"
          alt="Hero"
          className="w-full h-full object-cover object-top opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center py-20">
        <div className="max-w-lg">
          <p className="text-luxe-gold text-sm font-semibold tracking-[0.3em] uppercase mb-4">
            New Collection 2024
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 font-serif">
            LUXURY
            <br />
            REDEFINED.
          </h1>
          <p className="text-gray-300 text-base mb-3">
            Discover exclusive collections and impeccable style.
          </p>
          <p className="text-luxe-gold font-semibold text-sm mb-8">
            Up to 40% off selected items.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#products"
              className="inline-flex items-center px-6 py-3 bg-luxe-gold text-white font-semibold text-sm rounded hover:bg-yellow-700 transition-colors"
            >
              Shop Now
            </a>
            <a
              href="#"
              className="inline-flex items-center px-6 py-3 border border-white text-white font-semibold text-sm rounded hover:bg-white hover:text-gray-900 transition-colors"
            >
              View Lookbook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
