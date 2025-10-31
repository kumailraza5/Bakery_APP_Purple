import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#6a0dad] text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Sweet Bliss Bakery</h3>
            <p className="text-purple-100">
              Freshly baked goods made with love and the finest ingredients.
              Bringing sweetness to your life since 2020.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-purple-100">
              <div className="flex items-center">
                <Phone size={18} className="mr-2" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail size={18} className="mr-2" />
                <span>hello@sweetblissbakery.com</span>
              </div>
              <div className="flex items-center">
                <MapPin size={18} className="mr-2" />
                <span>123 Baker Street, Sweet City, SC 12345</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-white text-[#6a0dad] p-3 rounded-full hover:bg-purple-100 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-white text-[#6a0dad] p-3 rounded-full hover:bg-purple-100 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="bg-white text-[#6a0dad] p-3 rounded-full hover:bg-purple-100 transition-colors"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-purple-400 mt-8 pt-8 text-center text-purple-100">
          <p>&copy; {new Date().getFullYear()} Sweet Bliss Bakery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
