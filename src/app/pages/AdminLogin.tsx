import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router';
import { Shield, Mail, Lock, Key } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card } from '../components/ui/card';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isRegister = searchParams.get('register') === 'true';
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    adminKey: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock authentication - in real app, this would connect to backend
    localStorage.setItem('user', JSON.stringify({ email: formData.email, role: 'admin' }));
    navigate('/admin-panel');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-violet-50 to-indigo-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-gradient-to-r from-blue-500 to-violet-500 p-4 rounded-xl">
              <Shield className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {isRegister ? 'Admin Registration' : 'Admin Portal'}
          </h1>
          <p className="text-gray-600">
            {isRegister ? 'Register as an administrator' : 'Secure access to admin dashboard'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <Label htmlFor="email" className="flex items-center gap-2 mb-2">
              <Mail className="w-4 h-4" />
              Admin Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter admin email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="border-2 focus:border-blue-500"
            />
          </div>

          <div>
            <Label htmlFor="password" className="flex items-center gap-2 mb-2">
              <Lock className="w-4 h-4" />
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
              className="border-2 focus:border-blue-500"
            />
          </div>

          {isRegister && (
            <div>
              <Label htmlFor="adminKey" className="flex items-center gap-2 mb-2">
                <Key className="w-4 h-4" />
                Admin Access Key
              </Label>
              <Input
                id="adminKey"
                type="text"
                placeholder="Enter admin access key"
                value={formData.adminKey}
                onChange={(e) => setFormData({ ...formData, adminKey: e.target.value })}
                required
                className="border-2 focus:border-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                Contact system administrator for access key
              </p>
            </div>
          )}

          <Button 
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-violet-500 hover:from-blue-600 hover:to-violet-600 text-white py-6 text-lg"
          >
            {isRegister ? 'Register Admin' : 'Admin Login'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            {isRegister ? 'Already registered?' : "Need admin access?"}
            {' '}
            <Link 
              to={isRegister ? '/admin-login' : '/admin-login?register=true'}
              className="text-blue-600 font-semibold hover:text-blue-700"
            >
              {isRegister ? 'Login' : 'Register'}
            </Link>
          </p>
        </div>

        <div className="mt-4 text-center">
          <Link to="/" className="text-gray-500 hover:text-gray-700 text-sm">
            ← Back to Home
          </Link>
        </div>
      </Card>
    </div>
  );
}
