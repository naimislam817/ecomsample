export default function PromotionalBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <div className="relative rounded-2xl overflow-hidden min-h-[240px] flex items-center">
        {/* Background */}
        <img
          src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1200&q=80"
          alt="Summer Sale"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />

        {/* Content */}
        <div className="relative z-10 p-8 sm:p-12">
          <p className="text-white/80 text-xs font-bold tracking-[0.3em] uppercase mb-2">
            30% OFF — Limited Time
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-serif leading-tight">
            Summer Sale
            <br />
            starts today.
          </h2>
          <a
            href="#products"
            className="mt-6 inline-flex items-center px-6 py-3 bg-white text-gray-900 font-semibold text-sm rounded hover:bg-luxe-gold hover:text-white transition-colors"
          >
            Shop the Sale
          </a>
        </div>
      </div>
    </section>
  );
}
