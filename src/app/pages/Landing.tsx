import { Link } from 'react-router';
import { Car, Users, Shield, TrendingUp, Sparkles } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-violet-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-red-500/10 to-violet-500/10" />
        
        <div className="max-w-7xl mx-auto px-4 py-20 relative">
          <div className="text-center mb-16">
            {/* Logo */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="bg-gradient-to-r from-orange-500 via-red-500 to-violet-600 p-4 rounded-2xl shadow-2xl">
                <Car className="w-16 h-16 text-white" />
              </div>
            </div>
            
            <h1 className="text-6xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-red-600 to-violet-600">
              CarsKart
            </h1>
            <p className="text-2xl text-gray-600 mb-2">Your Dream Car Awaits</p>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              India's most advanced AI-powered car marketplace - Buy, Sell, and Discover your perfect vehicle
            </p>
          </div>

          {/* Login Portals */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* User Portal */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-all transform group-hover:scale-105">
                <div className="flex items-center justify-center mb-6">
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 rounded-xl">
                    <Users className="w-12 h-12 text-white" />
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-center mb-3 text-gray-800">
                  User Portal
                </h2>
                <p className="text-gray-600 text-center mb-6">
                  Browse thousands of cars, connect with sellers, and find your perfect match
                </p>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-100 p-2 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-orange-600" />
                    </div>
                    <span className="text-gray-700">Browse & Search Cars</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-red-100 p-2 rounded-lg">
                      <Sparkles className="w-5 h-5 text-red-600" />
                    </div>
                    <span className="text-gray-700">AI-Powered Recommendations</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-violet-100 p-2 rounded-lg">
                      <Shield className="w-5 h-5 text-violet-600" />
                    </div>
                    <span className="text-gray-700">Secure Transactions</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Link to="/user-login">
                    <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white py-6 text-lg">
                      User Login
                    </Button>
                  </Link>
                  <Link to="/user-login?register=true">
                    <Button variant="outline" className="w-full border-2 border-orange-500 text-orange-600 hover:bg-orange-50 py-6 text-lg">
                      Register as User
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Admin Portal */}
            <div className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-violet-500 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
              <div className="relative bg-white rounded-2xl shadow-2xl p-8 hover:shadow-3xl transition-all transform group-hover:scale-105">
                <div className="flex items-center justify-center mb-6">
                  <div className="bg-gradient-to-r from-blue-500 to-violet-500 p-4 rounded-xl">
                    <Shield className="w-12 h-12 text-white" />
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold text-center mb-3 text-gray-800">
                  Admin Portal
                </h2>
                <p className="text-gray-600 text-center mb-6">
                  Manage the marketplace, monitor transactions, and oversee operations
                </p>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-gray-700">Analytics Dashboard</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-violet-100 p-2 rounded-lg">
                      <Users className="w-5 h-5 text-violet-600" />
                    </div>
                    <span className="text-gray-700">User Management</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-indigo-100 p-2 rounded-lg">
                      <Car className="w-5 h-5 text-indigo-600" />
                    </div>
                    <span className="text-gray-700">Listing Management</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Link to="/admin-login">
                    <Button className="w-full bg-gradient-to-r from-blue-500 to-violet-500 hover:from-blue-600 hover:to-violet-600 text-white py-6 text-lg">
                      Admin Login
                    </Button>
                  </Link>
                  <Link to="/admin-login?register=true">
                    <Button variant="outline" className="w-full border-2 border-blue-500 text-blue-600 hover:bg-blue-50 py-6 text-lg">
                      Register as Admin
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Access */}
          <div className="text-center mt-16">
            <p className="text-gray-600 mb-4">Or explore without logging in:</p>
            <Link to="/dashboard">
              <Button variant="outline" className="border-2 border-gray-300 hover:border-orange-500 hover:text-orange-600 px-8 py-6 text-lg">
                Browse Marketplace
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-violet-600">
          Why Choose CarsKart?
        </h2>
        
        <div className="grid md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-r from-orange-400 to-red-500 p-3 rounded-lg w-fit mb-4">
              <Car className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">30+ Car Models</h3>
            <p className="text-gray-600">Wide selection from top brands across all segments</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-r from-blue-400 to-violet-500 p-3 rounded-lg w-fit mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Secure Platform</h3>
            <p className="text-gray-600">End-to-end encrypted transactions and data protection</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-r from-green-400 to-emerald-500 p-3 rounded-lg w-fit mb-4">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">Best Prices</h3>
            <p className="text-gray-600">Competitive pricing with exclusive discounts</p>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-3 rounded-lg w-fit mb-4">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-bold mb-2">AI-Powered</h3>
            <p className="text-gray-600">Smart recommendations based on your preferences</p>
          </div>
        </div>
      </div>
    </div>
  );
}
