import { categories } from '../data/products';

export default function FeaturedCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h2 className="text-2xl font-bold text-gray-900 mb-8 font-serif">Featured Categories</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <a
            key={cat.id}
            href="#"
            className="group relative rounded-lg overflow-hidden aspect-[3/4] cursor-pointer"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <span className="absolute bottom-4 left-0 right-0 text-center text-white font-semibold text-lg tracking-wide">
              {cat.name}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
