import { Link, useLocation } from 'react-router';
import { Car, User, LogOut, MessageSquare, Settings } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';

export default function Header() {
  const location = useLocation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsAdmin(false);
    window.location.href = '/';
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-orange-500 via-red-500 to-violet-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-white p-2 rounded-lg shadow-md group-hover:scale-110 transition-transform">
              <Car className="w-8 h-8 text-orange-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">CarsKart</h1>
              <p className="text-xs text-white/80">Your Dream Car Awaits</p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              to="/dashboard"
              className={`text-white hover:text-yellow-300 transition-colors ${isActive('/dashboard') ? 'font-bold' : ''}`}
            >
              HOME
            </Link>
            <Link 
              to="/new-cars"
              className={`text-white hover:text-yellow-300 transition-colors ${isActive('/new-cars') ? 'font-bold' : ''}`}
            >
              NEW CARS
            </Link>
            <Link 
              to="/used-cars"
              className={`text-white hover:text-yellow-300 transition-colors ${isActive('/used-cars') ? 'font-bold' : ''}`}
            >
              USED CARS
            </Link>
            <Link 
              to="/reviews-news"
              className={`text-white hover:text-yellow-300 transition-colors ${isActive('/reviews-news') ? 'font-bold' : ''}`}
            >
              REVIEWS & NEWS
            </Link>
            <Link 
              to="/sell-car"
              className={`text-white hover:text-yellow-300 transition-colors ${isActive('/sell-car') ? 'font-bold' : ''}`}
            >
              SELL CAR
            </Link>
          </nav>

          {/* User Actions */}
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <>
                <Link to="/user-dashboard">
                  <Button variant="ghost" className="text-white hover:bg-white/20">
                    <User className="w-5 h-5" />
                  </Button>
                </Link>
                <Button variant="ghost" className="text-white hover:bg-white/20">
                  <MessageSquare className="w-5 h-5" />
                </Button>
                {isAdmin && (
                  <Link to="/admin-panel">
                    <Button variant="ghost" className="text-white hover:bg-white/20">
                      <Settings className="w-5 h-5" />
                    </Button>
                  </Link>
                )}
                <Button 
                  variant="ghost" 
                  className="text-white hover:bg-white/20"
                  onClick={handleLogout}
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </>
            ) : (
              <>
                <Link to="/user-login">
                  <Button className="bg-white text-orange-600 hover:bg-yellow-300 hover:text-orange-700">
                    User Login
                  </Button>
                </Link>
                <Link to="/admin-login">
                  <Button className="bg-gradient-to-r from-blue-500 to-violet-500 text-white hover:from-blue-600 hover:to-violet-600">
                    Admin
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
