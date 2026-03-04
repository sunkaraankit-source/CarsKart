import Header from '../components/Header';
import Footer from '../components/Footer';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Heart, ShoppingCart, MessageSquare, Settings, User, Car } from 'lucide-react';
import { Button } from '../components/ui/button';

export default function UserDashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="bg-gradient-to-r from-orange-500 via-red-500 to-violet-600 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-white mb-2">My Dashboard</h1>
          <p className="text-white/90">Manage your profile, listings, and favorites</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-blue-400 to-cyan-500 text-white">
            <Heart className="w-8 h-8 mb-2" />
            <p className="text-sm opacity-90">Saved Cars</p>
            <p className="text-3xl font-bold">12</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-green-400 to-emerald-500 text-white">
            <ShoppingCart className="w-8 h-8 mb-2" />
            <p className="text-sm opacity-90">Active Offers</p>
            <p className="text-3xl font-bold">3</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-orange-400 to-red-500 text-white">
            <MessageSquare className="w-8 h-8 mb-2" />
            <p className="text-sm opacity-90">Messages</p>
            <p className="text-3xl font-bold">8</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-violet-400 to-purple-500 text-white">
            <Car className="w-8 h-8 mb-2" />
            <p className="text-sm opacity-90">My Listings</p>
            <p className="text-3xl font-bold">2</p>
          </Card>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="saved">Saved Cars</TabsTrigger>
            <TabsTrigger value="offers">My Offers</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card className="p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center text-white text-3xl font-bold">
                  RK
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Rajesh Kumar</h2>
                  <p className="text-gray-600">rajesh.k@email.com</p>
                </div>
              </div>
              <Button className="bg-gradient-to-r from-orange-500 to-red-500">
                <Settings className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </Card>
          </TabsContent>

          <TabsContent value="saved">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Your Saved Cars</h3>
              <p className="text-gray-600">You have 12 cars saved for later viewing</p>
            </Card>
          </TabsContent>

          <TabsContent value="offers">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Active Offers</h3>
              <div className="space-y-3">
                {[
                  { car: 'Maruti Swift', offer: '₹5.5L', status: 'Pending' },
                  { car: 'Hyundai Creta', offer: '₹10.5L', status: 'Accepted' },
                  { car: 'Tata Nexon', offer: '₹14.2L', status: 'Counter Offer' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold">{item.car}</p>
                      <p className="text-sm text-gray-600">Your offer: {item.offer}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      item.status === 'Accepted' ? 'bg-green-100 text-green-700' :
                      item.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="messages">
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4">Your Messages</h3>
              <p className="text-gray-600">You have 8 unread messages from sellers</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
}
