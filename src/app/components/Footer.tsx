import { Link } from 'react-router';
import { Car, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Slogan */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-r from-orange-500 to-red-500 p-2 rounded-lg">
                <Car className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">CarsKart</h3>
                <p className="text-sm text-gray-400">Your Dream Car Awaits</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              India's leading car marketplace - connecting buyers and sellers with the perfect automotive solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-orange-400">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/new-cars" className="text-gray-400 hover:text-orange-400 transition-colors">New Cars</Link></li>
              <li><Link to="/used-cars" className="text-gray-400 hover:text-orange-400 transition-colors">Used Cars</Link></li>
              <li><Link to="/reviews-news" className="text-gray-400 hover:text-orange-400 transition-colors">Reviews & News</Link></li>
              <li><Link to="/sell-car" className="text-gray-400 hover:text-orange-400 transition-colors">Sell Your Car</Link></li>
              <li><Link to="/compare" className="text-gray-400 hover:text-orange-400 transition-colors">Compare Cars</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-orange-400">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4 text-orange-400" />
                <span>support@carskart.com</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone className="w-4 h-4 text-orange-400" />
                <span>+91 1800-123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4 text-orange-400" />
                <span>Mumbai, Maharashtra, India</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-bold text-lg mb-4 text-orange-400">Follow Us</h4>
            <div className="flex gap-3">
              <a 
                href="#" 
                className="bg-white/10 p-3 rounded-lg hover:bg-orange-500 transition-all transform hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="bg-white/10 p-3 rounded-lg hover:bg-blue-400 transition-all transform hover:scale-110"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="bg-white/10 p-3 rounded-lg hover:bg-pink-500 transition-all transform hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="bg-white/10 p-3 rounded-lg hover:bg-blue-600 transition-all transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <div className="mt-6">
              <p className="text-xs text-gray-500">
                © 2026 CarsKart. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
