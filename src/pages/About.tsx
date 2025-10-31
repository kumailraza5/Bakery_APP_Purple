import { Heart, Users, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-r from-[#6a0dad] to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-purple-100">Our story of sweetness and passion</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12">
            <img
              src="https://images.pexels.com/photos/1070850/pexels-photo-1070850.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Bakery interior"
              className="w-full h-96 object-cover"
            />
            <div className="p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
                <p>
                  Sweet Bliss Bakery was born from a simple dream: to bring joy to people's
                  lives through the art of baking. Founded in 2020 by master baker Elena
                  Martinez, our bakery has become a beloved cornerstone of the community.
                </p>
                <p>
                  What started as a small home kitchen operation has blossomed into a
                  full-fledged bakery, serving hundreds of happy customers daily. We believe
                  that every bite should tell a story, and every pastry should bring a smile.
                </p>
                <p>
                  Our commitment to quality means we source only the finest ingredients, work
                  with local farmers whenever possible, and bake everything fresh each morning.
                  No preservatives, no shortcuts – just pure, delicious goodness.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-purple-50 rounded-3xl p-8 md:p-12 mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Our Mission
            </h2>
            <p className="text-xl text-gray-700 text-center max-w-3xl mx-auto leading-relaxed">
              To create moments of joy and comfort through exceptional baked goods crafted with
              love, passion, and the finest ingredients. We strive to be more than just a
              bakery – we're a place where memories are made and traditions are born.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#6a0dad] rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Made with Love</h3>
              <p className="text-gray-600">
                Every item is crafted with care and attention to detail
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-[#6a0dad] rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Community Focused</h3>
              <p className="text-gray-600">
                We're proud to serve and support our local community
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-[#6a0dad] rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-white" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Award Winning</h3>
              <p className="text-gray-600">
                Recognized for excellence in baking and customer service
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <img
              src="https://images.pexels.com/photos/1070945/pexels-photo-1070945.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Baker at work"
              className="w-full h-72 object-cover rounded-2xl shadow-lg"
            />
            <img
              src="https://images.pexels.com/photos/2531546/pexels-photo-2531546.jpeg?auto=compress&cs=tinysrgb&w=600"
              alt="Fresh pastries"
              className="w-full h-72 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
