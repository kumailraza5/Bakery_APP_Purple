import { ChevronRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const featuredProducts = [
    {
      id: 1,
      name: 'Chocolate Delight Cake',
      price: 45.99,
      image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 2,
      name: 'French Croissants',
      price: 4.99,
      image: 'https://images.pexels.com/photos/2135677/pexels-photo-2135677.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 3,
      name: 'Artisan Sourdough',
      price: 8.99,
      image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
    {
      id: 4,
      name: 'Macarons Assortment',
      price: 24.99,
      image: 'https://images.pexels.com/photos/792612/pexels-photo-792612.jpeg?auto=compress&cs=tinysrgb&w=600',
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-[#6a0dad] to-purple-600 text-white py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Freshly Baked Goodness, Daily
            </h1>
            <p className="text-xl md:text-2xl text-purple-100 mb-8">
              Indulge in our handcrafted pastries, cakes, and breads made with love and the finest ingredients.
            </p>
            <Link
              to="/menu"
              className="inline-flex items-center bg-white text-[#6a0dad] px-8 py-4 rounded-full text-lg font-semibold hover:bg-purple-50 transition-all shadow-lg hover:shadow-xl"
            >
              Explore Our Menu
              <ChevronRight className="ml-2" size={24} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Products</h2>
            <p className="text-gray-600 text-lg">Discover our most popular treats</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md">
                    <Star className="text-yellow-400 fill-yellow-400" size={20} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-2xl font-bold text-[#6a0dad]">
                    ${product.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-flex items-center text-[#6a0dad] font-semibold text-lg hover:text-purple-700 transition-colors"
            >
              View All Products
              <ChevronRight className="ml-1" size={20} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-purple-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-2xl shadow-md">
              <div className="w-16 h-16 bg-[#6a0dad] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🍰</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Fresh Daily</h3>
              <p className="text-gray-600">
                Everything is baked fresh every morning using premium ingredients
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md">
              <div className="w-16 h-16 bg-[#6a0dad] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">👨‍🍳</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Expert Bakers</h3>
              <p className="text-gray-600">
                Our skilled team brings years of baking expertise and passion
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-md">
              <div className="w-16 h-16 bg-[#6a0dad] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🎂</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Custom Orders</h3>
              <p className="text-gray-600">
                Special occasions deserve special cakes. Let us create your dream dessert
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
