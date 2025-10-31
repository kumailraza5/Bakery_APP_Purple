import { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface MenuProps {
  onAddToCart: (product: Product) => void;
}

export default function Menu({ onAddToCart }: MenuProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const products: Product[] = [
    {
      id: 1,
      name: 'Chocolate Delight Cake',
      price: 45.99,
      category: 'Cakes',
      image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Rich chocolate cake with velvety frosting',
    },
    {
      id: 2,
      name: 'Vanilla Dream Cake',
      price: 42.99,
      category: 'Cakes',
      image: 'https://images.pexels.com/photos/1120468/pexels-photo-1120468.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Light and fluffy vanilla sponge cake',
    },
    {
      id: 3,
      name: 'Red Velvet Cake',
      price: 48.99,
      category: 'Cakes',
      image: 'https://images.pexels.com/photos/1721934/pexels-photo-1721934.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Classic red velvet with cream cheese frosting',
    },
    {
      id: 4,
      name: 'French Croissants',
      price: 4.99,
      category: 'Pastries',
      image: 'https://images.pexels.com/photos/2135677/pexels-photo-2135677.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Buttery, flaky croissants baked fresh',
    },
    {
      id: 5,
      name: 'Almond Danish',
      price: 5.99,
      category: 'Pastries',
      image: 'https://images.pexels.com/photos/1030945/pexels-photo-1030945.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Sweet danish filled with almond paste',
    },
    {
      id: 6,
      name: 'Chocolate Éclair',
      price: 6.99,
      category: 'Pastries',
      image: 'https://images.pexels.com/photos/2693447/pexels-photo-2693447.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Light pastry filled with cream and chocolate',
    },
    {
      id: 7,
      name: 'Artisan Sourdough',
      price: 8.99,
      category: 'Bread',
      image: 'https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Traditional sourdough with crispy crust',
    },
    {
      id: 8,
      name: 'Whole Wheat Bread',
      price: 6.99,
      category: 'Bread',
      image: 'https://images.pexels.com/photos/1775039/pexels-photo-1775039.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Hearty whole wheat bread',
    },
    {
      id: 9,
      name: 'Baguette',
      price: 5.99,
      category: 'Bread',
      image: 'https://images.pexels.com/photos/1775047/pexels-photo-1775047.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Classic French baguette',
    },
    {
      id: 10,
      name: 'Chocolate Chip Cookies',
      price: 12.99,
      category: 'Cookies',
      image: 'https://images.pexels.com/photos/230325/pexels-photo-230325.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Dozen of chewy chocolate chip cookies',
    },
    {
      id: 11,
      name: 'Oatmeal Raisin Cookies',
      price: 11.99,
      category: 'Cookies',
      image: 'https://images.pexels.com/photos/1055270/pexels-photo-1055270.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Classic oatmeal cookies with raisins',
    },
    {
      id: 12,
      name: 'Macarons Assortment',
      price: 24.99,
      category: 'Cookies',
      image: 'https://images.pexels.com/photos/792612/pexels-photo-792612.jpeg?auto=compress&cs=tinysrgb&w=600',
      description: 'Box of 12 colorful French macarons',
    },
  ];

  const categories = ['All', 'Cakes', 'Pastries', 'Bread', 'Cookies'];

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-purple-50">
      <div className="bg-gradient-to-r from-[#6a0dad] to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Menu</h1>
          <p className="text-xl text-purple-100">
            Discover our delicious selection of freshly baked goods
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-[#6a0dad] text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-purple-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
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
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all" />
              </div>
              <div className="p-6">
                <span className="text-sm text-purple-600 font-semibold">
                  {product.category}
                </span>
                <h3 className="text-xl font-bold text-gray-800 mt-1 mb-2">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-[#6a0dad]">
                    ${product.price.toFixed(2)}
                  </span>
                  <button
                    onClick={() => onAddToCart(product)}
                    className="bg-[#6a0dad] text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-purple-700 transition-colors shadow-md hover:shadow-lg"
                  >
                    <ShoppingCart size={18} />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
