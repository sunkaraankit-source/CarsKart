import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { 
  Users, Car, TrendingUp, DollarSign, Activity, 
  MessageSquare, Settings, BarChart3 
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const salesData = [
  { month: 'Jan', sales: 45, revenue: 450 },
  { month: 'Feb', sales: 52, revenue: 520 },
  { month: 'Mar', sales: 61, revenue: 610 },
  { month: 'Apr', sales: 58, revenue: 580 },
  { month: 'May', sales: 70, revenue: 700 },
  { month: 'Jun', sales: 85, revenue: 850 },
];

const categoryData = [
  { name: 'Sedan', value: 35 },
  { name: 'SUV', value: 45 },
  { name: 'Hatchback', value: 15 },
  { name: 'Others', value: 5 },
];

const COLORS = ['#FF8042', '#00C49F', '#FFBB28', '#0088FE'];

export default function AdminPanel() {
  const [stats] = useState({
    totalUsers: 1247,
    totalListings: 342,
    activeSales: 87,
    totalRevenue: 12500000,
    newUsers: 156,
    pendingApprovals: 23,
    activeChats: 145,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="bg-gradient-to-r from-blue-500 via-violet-500 to-indigo-600 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-white mb-2">Admin Control Panel</h1>
          <p className="text-white/90">Manage marketplace operations and analytics</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 bg-gradient-to-br from-orange-400 to-red-500 text-white">
            <Users className="w-10 h-10 mb-3" />
            <p className="text-sm opacity-90">Total Users</p>
            <p className="text-3xl font-bold">{stats.totalUsers}</p>
            <p className="text-xs mt-2 opacity-75">+{stats.newUsers} this month</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-400 to-violet-500 text-white">
            <Car className="w-10 h-10 mb-3" />
            <p className="text-sm opacity-90">Total Listings</p>
            <p className="text-3xl font-bold">{stats.totalListings}</p>
            <p className="text-xs mt-2 opacity-75">{stats.pendingApprovals} pending</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-400 to-emerald-500 text-white">
            <TrendingUp className="w-10 h-10 mb-3" />
            <p className="text-sm opacity-90">Active Sales</p>
            <p className="text-3xl font-bold">{stats.activeSales}</p>
            <p className="text-xs mt-2 opacity-75">This month</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-yellow-400 to-orange-500 text-white">
            <DollarSign className="w-10 h-10 mb-3" />
            <p className="text-sm opacity-90">Revenue</p>
            <p className="text-3xl font-bold">₹{(stats.totalRevenue / 1000000).toFixed(1)}M</p>
            <p className="text-xs mt-2 opacity-75">Total earnings</p>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="analytics" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="listings" className="flex items-center gap-2">
              <Car className="w-4 h-4" />
              Listings
            </TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Activity
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Sales Trend */}
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">Monthly Sales Trend</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="sales" stroke="#FF6B6B" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </Card>

              {/* Revenue Chart */}
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">Revenue Growth</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="revenue" fill="#4ECDC4" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Category Distribution */}
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">Cars by Category</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.name}: ${entry.value}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Card>

              {/* Quick Stats */}
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">System Health</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Active Chats</span>
                    <span className="text-2xl font-bold text-blue-600">{stats.activeChats}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Pending Approvals</span>
                    <span className="text-2xl font-bold text-orange-600">{stats.pendingApprovals}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Server Uptime</span>
                    <span className="text-2xl font-bold text-green-600">99.8%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Response Time</span>
                    <span className="text-2xl font-bold text-violet-600">245ms</span>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">User Management</h3>
              <div className="space-y-3">
                {[
                  { name: 'Rajesh Kumar', email: 'rajesh@email.com', role: 'Buyer', status: 'Active' },
                  { name: 'Priya Sharma', email: 'priya@email.com', role: 'Seller', status: 'Active' },
                  { name: 'Amit Patel', email: 'amit@email.com', role: 'Seller', status: 'Pending' },
                ].map((user, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">{user.role}</span>
                      <span className={`px-3 py-1 rounded-full text-xs ${
                        user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {user.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="listings">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Recent Listings</h3>
              <p className="text-gray-600">Manage car listings, approvals, and modifications</p>
              <div className="mt-4 space-y-2">
                {['Maruti Swift - Pending', 'Hyundai Creta - Approved', 'Tata Nexon - Under Review'].map((item, i) => (
                  <div key={i} className="p-3 bg-gray-50 rounded-lg">{item}</div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="activity">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { action: 'New user registered', time: '5 mins ago', type: 'user' },
                  { action: 'Car listing approved', time: '12 mins ago', type: 'listing' },
                  { action: 'Payment completed', time: '25 mins ago', type: 'payment' },
                  { action: 'Chat support request', time: '1 hour ago', type: 'support' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className={`p-2 rounded-lg ${
                      activity.type === 'user' ? 'bg-blue-100' :
                      activity.type === 'listing' ? 'bg-green-100' :
                      activity.type === 'payment' ? 'bg-orange-100' : 'bg-violet-100'
                    }`}>
                      {activity.type === 'user' && <Users className="w-5 h-5 text-blue-600" />}
                      {activity.type === 'listing' && <Car className="w-5 h-5 text-green-600" />}
                      {activity.type === 'payment' && <DollarSign className="w-5 h-5 text-orange-600" />}
                      {activity.type === 'support' && <MessageSquare className="w-5 h-5 text-violet-600" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{activity.action}</p>
                      <p className="text-sm text-gray-600">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}
