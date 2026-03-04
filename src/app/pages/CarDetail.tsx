import { useState } from 'react';
import { useParams, Link } from 'react-router';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { cars } from '../data/carsData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { 
  Fuel, Settings, MapPin, Calendar, Gauge, Users, Package, Droplet,
  MessageSquare, Phone, Mail, IndianRupee, TrendingDown, Send, CheckCircle
} from 'lucide-react';

const carImages: { [key: string]: string } = {
  '1': "https://images.unsplash.com/photo-1753803932015-b8f45c1a6043?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBoYXRjaGJhY2slMjBjYXIlMjBjaXR5fGVufDF8fHx8MTc3MjYzMjAwNnww&ixlib=rb-4.1.0&q=80&w=1080",
  '2': "https://images.unsplash.com/photo-1758411898312-8592bb81e30d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHN1diUyMGNhciUyMG1vZGVybnxlbnwxfHx8fDE3NzI2MzIwMDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  '3': "https://images.unsplash.com/photo-1609661753389-7ce5596ca82f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwZWxlY3RyaWMlMjBzdXYlMjBmdXR1cmlzdGljfGVufDF8fHx8MTc3MjYzMjAwN3ww&ixlib=rb-4.1.0&q=80&w=1080",
};

export default function CarDetail() {
  const { id } = useParams();
  const car = cars.find(c => c.id === id);
  
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState<Array<{ sender: string; text: string; time: string }>>([
    { sender: 'seller', text: 'Hello! Interested in this car?', time: '10:30 AM' }
  ]);
  const [offerPrice, setOfferPrice] = useState('');
  const [inspectionRequested, setInspectionRequested] = useState(false);

  if (!car) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold text-gray-800">Car Not Found</h1>
          <Link to="/dashboard">
            <Button className="mt-6">Back to Dashboard</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      setMessages([...messages, {
        sender: 'buyer',
        text: chatMessage,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setChatMessage('');
    }
  };

  const handleNegotiate = () => {
    if (offerPrice) {
      setMessages([...messages, {
        sender: 'buyer',
        text: `I'd like to offer ₹${parseInt(offerPrice).toLocaleString('en-IN')} for this car.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setOfferPrice('');
    }
  };

  const imageUrl = carImages[car.id] || "https://images.unsplash.com/photo-1753803932015-b8f45c1a6043?w=1080";

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-gray-600">
          <Link to="/dashboard" className="hover:text-orange-600">Home</Link>
          {' '}/{' '}
          <Link to={car.isNew ? "/new-cars" : "/used-cars"} className="hover:text-orange-600">
            {car.isNew ? 'New Cars' : 'Used Cars'}
          </Link>
          {' '}/{' '}
          <span className="text-gray-900 font-semibold">{car.name}</span>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column - Image & Details */}
          <div className="md:col-span-2 space-y-6">
            {/* Car Image */}
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="relative h-96">
                <ImageWithFallback
                  src={imageUrl}
                  alt={car.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  {car.isNew && <Badge className="bg-green-500">NEW</Badge>}
                  {car.isTrending && <Badge className="bg-orange-500">TRENDING</Badge>}
                </div>
              </div>
            </div>

            {/* Car Info */}
            <Card className="p-6">
              <h1 className="text-4xl font-bold text-gray-900 mb-2">{car.name}</h1>
              <p className="text-xl text-gray-600 mb-4">{car.brand} · {car.model}</p>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
                  ₹{(car.price / 100000).toFixed(2)} Lakh
                </div>
                {!car.isNew && (
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    <TrendingDown className="w-4 h-4 mr-1" />
                    Negotiable
                  </Badge>
                )}
              </div>

              {/* Quick Specs */}
              <div className="grid grid-cols-4 gap-4 py-6 border-y">
                <div className="text-center">
                  <Calendar className="w-6 h-6 text-orange-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Year</p>
                  <p className="font-bold">{car.year}</p>
                </div>
                <div className="text-center">
                  <Fuel className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Fuel</p>
                  <p className="font-bold">{car.fuelType}</p>
                </div>
                <div className="text-center">
                  <Settings className="w-6 h-6 text-violet-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Transmission</p>
                  <p className="font-bold">{car.transmission}</p>
                </div>
                <div className="text-center">
                  <MapPin className="w-6 h-6 text-red-500 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Location</p>
                  <p className="font-bold">{car.location}</p>
                </div>
              </div>
            </Card>

            {/* Detailed Specifications */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">Specifications</h2>
              <Tabs defaultValue="engine">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="engine">Engine</TabsTrigger>
                  <TabsTrigger value="features">Features</TabsTrigger>
                  <TabsTrigger value="dimensions">Dimensions</TabsTrigger>
                </TabsList>
                
                <TabsContent value="engine" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Gauge className="w-5 h-5 text-orange-500" />
                      <div>
                        <p className="text-sm text-gray-600">Engine</p>
                        <p className="font-semibold">{car.specifications.engine}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Gauge className="w-5 h-5 text-red-500" />
                      <div>
                        <p className="text-sm text-gray-600">Power</p>
                        <p className="font-semibold">{car.specifications.power}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Gauge className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-gray-600">Torque</p>
                        <p className="font-semibold">{car.specifications.torque}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Droplet className="w-5 h-5 text-green-500" />
                      <div>
                        <p className="text-sm text-gray-600">Mileage</p>
                        <p className="font-semibold">{car.mileage}</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="features" className="mt-4">
                  <div className="grid grid-cols-2 gap-3">
                    {car.specifications.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="dimensions" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-orange-500" />
                      <div>
                        <p className="text-sm text-gray-600">Seating Capacity</p>
                        <p className="font-semibold">{car.specifications.seatingCapacity} People</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Package className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-gray-600">Boot Space</p>
                        <p className="font-semibold">{car.specifications.bootSpace}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Droplet className="w-5 h-5 text-violet-500" />
                      <div>
                        <p className="text-sm text-gray-600">Fuel Tank</p>
                        <p className="font-semibold">{car.specifications.fuelTankCapacity}</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>

          {/* Right Column - Actions */}
          <div className="space-y-6">
            {/* Seller Info (for used cars) */}
            {!car.isNew && car.seller && (
              <Card className="p-6">
                <h3 className="text-lg font-bold mb-4">Seller Information</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-100 p-2 rounded-lg">
                      <Phone className="w-5 h-5 text-orange-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-semibold">{car.seller.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <Mail className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold text-xs">{car.seller.email}</p>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Negotiation Panel */}
            {!car.isNew && (
              <Card className="p-6 bg-gradient-to-br from-orange-50 to-red-50">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <IndianRupee className="w-5 h-5 text-orange-600" />
                  Make an Offer
                </h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Your Offer Price</p>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-gray-500">₹</span>
                      <Input
                        type="number"
                        placeholder="Enter your offer"
                        value={offerPrice}
                        onChange={(e) => setOfferPrice(e.target.value)}
                        className="pl-8"
                      />
                    </div>
                  </div>
                  <Button
                    onClick={handleNegotiate}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500"
                    disabled={!offerPrice}
                  >
                    Submit Offer
                  </Button>
                  <p className="text-xs text-gray-600 text-center">
                    Current price: ₹{car.price.toLocaleString('en-IN')}
                  </p>
                </div>
              </Card>
            )}

            {/* Inspection */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Vehicle Inspection</h3>
              {inspectionRequested ? (
                <div className="text-center py-4">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <p className="text-green-600 font-semibold">Inspection Requested!</p>
                  <p className="text-sm text-gray-600 mt-2">We'll contact you shortly</p>
                </div>
              ) : (
                <>
                  <p className="text-sm text-gray-600 mb-4">
                    Get a professional inspection before buying
                  </p>
                  <Button
                    onClick={() => setInspectionRequested(true)}
                    variant="outline"
                    className="w-full border-2 border-blue-500 text-blue-600 hover:bg-blue-50"
                  >
                    Request Inspection
                  </Button>
                </>
              )}
            </Card>

            {/* Chat with Seller */}
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-blue-600" />
                Chat with {car.isNew ? 'Dealer' : 'Seller'}
              </h3>
              
              {/* Messages */}
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.sender === 'buyer' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        msg.sender === 'buyer'
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      <p className="text-sm">{msg.text}</p>
                      <p className="text-xs opacity-70 mt-1">{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input */}
              <div className="flex gap-2">
                <Input
                  placeholder="Type a message..."
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                />
                <Button onClick={handleSendMessage} size="icon" className="bg-blue-500">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-6 text-lg">
                Proceed to Payment
              </Button>
              <Link to="/compare">
                <Button variant="outline" className="w-full">
                  Compare with Similar Cars
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
