import { useState, useMemo } from 'react';
import { Search, MapPin, Filter, X, TrendingUp, Sparkles, Calendar } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CarCard from '../components/CarCard';
import { cars, brands, cities, upcomingCars } from '../data/carsData';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

const carImages = [
  "https://images.unsplash.com/photo-1753803932015-b8f45c1a6043?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBoYXRjaGJhY2slMjBjYXIlMjBjaXR5fGVufDF8fHx8MTc3MjYzMjAwNnww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1758411898312-8592bb81e30d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHN1diUyMGNhciUyMG1vZGVybnxlbnwxfHx8fDE3NzI2MzIwMDd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1609661753389-7ce5596ca82f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwZWxlY3RyaWMlMjBzdXYlMjBmdXR1cmlzdGljfGVufDF8fHx8MTc3MjYzMjAwN3ww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1550684851-d6b87c1cfdba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMGxhcmdlJTIwc3V2JTIwcnVnZ2VkfGVufDF8fHx8MTc3MjYzMjAwOHww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1738239417356-87d887900c20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBjb21wYWN0JTIwc3V2JTIwc2xlZWt8ZW58MXx8fHwxNzcyNjMyMDA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1761139844529-4cc441e01457?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzZWRhbiUyMGNpdHklMjBzdHJlZXR8ZW58MXx8fHwxNzcyNjMyMDIyfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1768965468641-39e87aa78a9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVtaXVtJTIwc3V2JTIwZGVhbGVyc2hpcHxlbnwxfHx8fDE3NzI2MzIwMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1762788145256-1ce24a2684d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBzdXYlMjBtb2Rlcm4lMjB0ZWNofGVufDF8fHx8MTc3MjYzMjAxMHww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1718777654504-f06ae1230dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGV1cm9wZWFuJTIwc3V2JTIwc3BvcnR5fGVufDF8fHx8MTc3MjYzMjAxMHww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1758793247787-ea01d636512c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBzZWRhbiUyMHByZW1pdW0lMjBldXJvcGVhbnxlbnwxfHx8fDE3NzI2MzIwMTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1653192648990-ce9ef545c722?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBjb21wYWN0JTIwc3V2JTIwbW9kZXJufGVufDF8fHx8MTc3MjYzMjAxMXww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1770936044591-979681c051cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwY29tcGFjdCUyMHN1diUyMHVyYmFufGVufDF8fHx8MTc3MjYzMjAxMXww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1697716400964-049b878e64d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwZ3JleSUyMHByZW1pdW0lMjBzdXYlMjBib2xkfGVufDF8fHx8MTc3MjYzMjAxMnww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1612705166546-641e59cef326?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMHByZW1pdW0lMjBzdXYlMjB0ZWNoJTIwbG9hZGVkfGVufDF8fHx8MTc3MjYzMjAxMnww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1771248647341-9d8f567b051d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBtaW5pdmFuJTIwbW9kZXJufGVufDF8fHx8MTc3MjYzMjAyM3ww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1705443990676-c94a1005898c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBob25kYSUyMHN1diUyMG1vZGVybiUyMGR5bmFtaWN8ZW58MXx8fHwxNzcyNjMyMDEzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1771248647341-9d8f567b051d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBtaW5pdmFuJTIwbW9kZXJufGVufDF8fHx8MTc3MjYzMjAyM3ww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1745589673715-5672a9ac9d70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXJndW5keSUyMHN1diUyMGFpJTIwdGVjaHxlbnwxfHx8fDE3NzI2MzIwMTR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1758793249179-3927e3f18d84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHNlZGFuJTIwcHJlbWl1bSUyMGV1cm9wZWFuJTIwc3R5bGV8ZW58MXx8fHwxNzcyNjMyMDE0fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1767808505040-8f74deaf290b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGNvbXBhY3QlMjBzdXYlMjBnZXJtYW4lMjBlbmdpbmVlcmluZ3xlbnwxfHx8fDE3NzI2MzIwMTV8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1716066242980-c864821b1b67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibHVlJTIwbHV4dXJ5JTIwc2VkYW4lMjBwcmVtaXVtJTIwYm13fGVufDF8fHx8MTc3MjYzMjAxNXww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1687652076338-9d9021c2e9e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBtZXJjZWRlcyUyMGx1eHVyeSUyMHNlZGFuJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzI2MzIwMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1769641156712-7a8044d19c3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmV5JTIwYXVkaSUyMGx1eHVyeSUyMHN1diUyMHByZW1pdW18ZW58MXx8fHwxNzcyNjMyMDE2fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1623683608218-6b97227eb5cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaWx2ZXIlMjBtcHYlMjBmYW1pbHklMjBjYXIlMjBidWRnZXR8ZW58MXx8fHwxNzcyNjMyMDE3fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1678079824721-ff86eeac5065?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjBwcmVtaXVtJTIwaGF0Y2hiYWNrJTIwc3BvcnR5fGVufDF8fHx8MTc3MjYzMjAxN3ww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1764045803672-16d17837834b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5ZWxsb3clMjBtaWNybyUyMHN1diUyMGNvbXBhY3QlMjBjaXR5fGVufDF8fHx8MTc3MjYzMjAxOHww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1760688192126-ceda9e1dd0c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMG9mZiUyMHJvYWQlMjBzdXYlMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzcyNjMyMDE4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1762087577636-9d3fb0ab50d2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmFuZ2UlMjBjb21wYWN0JTIwc3V2JTIwc3R5bGlzaCUyMHVyYmFufGVufDF8fHx8MTc3MjYzMjAxOHww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1594200879785-b6ee4fc48712?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGl0ZSUyMGJ1ZGdldCUyMHNlZGFuJTIwY29tcGFjdCUyMHJlbGlhYmxlfGVufDF8fHx8MTc3MjYzMjAxOXww&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1652904863459-54e8b5a65b25?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoeWJyaWQlMjBlbGVjdHJpYyUyMHZlaGljbGV8ZW58MXx8fHwxNzcyNjMyMDIzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  "https://images.unsplash.com/photo-1746393464202-01817b319126?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwZWxlY3RyaWMlMjBjb25jZXB0JTIwY2FyfGVufDF8fHx8MTc3MjYzMjAyM3ww&ixlib=rb-4.1.0&q=80&w=1080"
];

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedBrand, setSelectedBrand] = useState('All Brands');
  const [selectedFuelType, setSelectedFuelType] = useState('All');
  const [selectedTransmission, setSelectedTransmission] = useState('All');
  const [selectedBodyType, setSelectedBodyType] = useState('All');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000000]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredCars = useMemo(() => {
    return cars.filter(car => {
      const matchesSearch = car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          car.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCity = selectedCity === 'All Cities' || car.location === selectedCity;
      const matchesBrand = selectedBrand === 'All Brands' || car.brand === selectedBrand;
      const matchesFuel = selectedFuelType === 'All' || car.fuelType === selectedFuelType;
      const matchesTransmission = selectedTransmission === 'All' || car.transmission === selectedTransmission;
      const matchesBody = selectedBodyType === 'All' || car.bodyType === selectedBodyType;
      const matchesPrice = car.price >= priceRange[0] && car.price <= priceRange[1];

      return matchesSearch && matchesCity && matchesBrand && matchesFuel && 
             matchesTransmission && matchesBody && matchesPrice;
    });
  }, [searchQuery, selectedCity, selectedBrand, selectedFuelType, selectedTransmission, selectedBodyType, priceRange]);

  const budgetCategories = [
    { label: 'Under 10L', max: 1000000, color: 'from-green-400 to-emerald-500' },
    { label: '10L - 20L', min: 1000000, max: 2000000, color: 'from-blue-400 to-cyan-500' },
    { label: '20L - 30L', min: 2000000, max: 3000000, color: 'from-orange-400 to-yellow-500' },
    { label: 'Luxury (30L+)', min: 3000000, color: 'from-violet-400 to-purple-500' },
  ];

  const trendingCars = cars.filter(car => car.isTrending).slice(0, 6);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Search Section */}
      <div className="bg-gradient-to-r from-orange-500 via-red-500 to-violet-600 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-white text-center mb-3">
            Find Your Right Car
          </h1>
          <p className="text-white/90 text-center mb-8">
            Explore 30+ models from 13 top brands across India
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div className="md:col-span-2 relative">
                <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search by brand, model, or type..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 text-lg"
                />
              </div>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5 z-10 pointer-events-none" />
                <Select value={selectedCity} onValueChange={setSelectedCity}>
                  <SelectTrigger className="h-12 pl-10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Cities">All Cities</SelectItem>
                    {cities.map(city => (
                      <SelectItem key={city} value={city}>{city}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                {showFilters ? 'Hide' : 'Show'} Filters
              </Button>
              <Link to="/compare">
                <Button variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50">
                  Compare Cars
                </Button>
              </Link>
            </div>

            {/* Filters Panel */}
            {showFilters && (
              <div className="grid md:grid-cols-4 gap-4 mt-6 pt-6 border-t">
                <Select value={selectedBrand} onValueChange={setSelectedBrand}>
                  <SelectTrigger>
                    <SelectValue placeholder="Brand" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All Brands">All Brands</SelectItem>
                    {brands.map(brand => (
                      <SelectItem key={brand.id} value={brand.name}>{brand.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedFuelType} onValueChange={setSelectedFuelType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Fuel Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Fuel Types</SelectItem>
                    <SelectItem value="Petrol">Petrol</SelectItem>
                    <SelectItem value="Diesel">Diesel</SelectItem>
                    <SelectItem value="Electric">Electric</SelectItem>
                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                    <SelectItem value="CNG">CNG</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedTransmission} onValueChange={setSelectedTransmission}>
                  <SelectTrigger>
                    <SelectValue placeholder="Transmission" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Transmission</SelectItem>
                    <SelectItem value="Manual">Manual</SelectItem>
                    <SelectItem value="Automatic">Automatic</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={selectedBodyType} onValueChange={setSelectedBodyType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Body Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Body Types</SelectItem>
                    <SelectItem value="Sedan">Sedan</SelectItem>
                    <SelectItem value="SUV">SUV</SelectItem>
                    <SelectItem value="Hatchback">Hatchback</SelectItem>
                    <SelectItem value="MPV">MPV</SelectItem>
                    <SelectItem value="Coupe">Coupe</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Budget Categories */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-violet-600">
            Shop by Budget
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {budgetCategories.map((category, index) => (
              <div
                key={index}
                className="group cursor-pointer"
                onClick={() => setPriceRange([category.min || 0, category.max || 10000000])}
              >
                <div className={`bg-gradient-to-r ${category.color} rounded-xl p-6 text-white shadow-lg hover:shadow-2xl transition-all transform hover:scale-105`}>
                  <h3 className="text-2xl font-bold mb-2">{category.label}</h3>
                  <p className="text-sm opacity-90">
                    {cars.filter(c => {
                      const min = category.min || 0;
                      const max = category.max || Infinity;
                      return c.price >= min && c.price <= max;
                    }).length} Cars Available
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Brands Showcase */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-violet-600">
            Popular Brands
          </h2>
          <div className="grid grid-cols-4 md:grid-cols-7 gap-4">
            {brands.map(brand => (
              <div
                key={brand.id}
                className="bg-white rounded-xl p-4 shadow-md hover:shadow-xl transition-all cursor-pointer text-center group hover:bg-gradient-to-r hover:from-orange-50 hover:to-red-50"
                onClick={() => setSelectedBrand(brand.name)}
              >
                <div className="text-4xl mb-2 group-hover:scale-125 transition-transform">{brand.logo}</div>
                <p className="text-xs font-semibold text-gray-700 group-hover:text-orange-600">{brand.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Trending Cars */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-violet-600 flex items-center gap-2">
              <TrendingUp className="w-8 h-8 text-orange-600" />
              Trending Cars
            </h2>
            <Link to="/new-cars">
              <Button variant="outline" className="border-orange-500 text-orange-600">View All</Button>
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {trendingCars.map((car, index) => (
              <CarCard key={car.id} car={car} imageUrl={carImages[index]} />
            ))}
          </div>
        </section>

        {/* Upcoming Launches */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-violet-600 flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-violet-600" />
              Upcoming Launches
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {upcomingCars.map((car) => (
              <div key={car.id} className="bg-gradient-to-br from-violet-500 to-purple-600 rounded-xl p-6 text-white shadow-xl hover:shadow-2xl transition-all">
                <Badge className="bg-white text-violet-600 mb-4 flex items-center gap-1 w-fit">
                  <Calendar className="w-3 h-3" />
                  Coming {car.expectedLaunch}
                </Badge>
                <h3 className="text-2xl font-bold mb-2">{car.name}</h3>
                <p className="text-white/80 mb-4">{car.brand}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm opacity-80">Expected Price</p>
                    <p className="text-xl font-bold">₹{(car.expectedPrice / 100000).toFixed(2)}L</p>
                  </div>
                  <Badge className="bg-white/20 text-white">{car.fuelType}</Badge>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* All Cars */}
        <section>
          <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-violet-600">
            All Cars ({filteredCars.length})
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {filteredCars.map((car, index) => (
              <CarCard key={car.id} car={car} imageUrl={carImages[index % carImages.length]} />
            ))}
          </div>
          {filteredCars.length === 0 && (
            <div className="text-center py-12">
              <X className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-xl text-gray-500">No cars found matching your criteria</p>
              <Button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCity('All Cities');
                  setSelectedBrand('All Brands');
                  setSelectedFuelType('All');
                  setSelectedTransmission('All');
                  setSelectedBodyType('All');
                  setPriceRange([0, 10000000]);
                }}
                className="mt-4"
              >
                Reset Filters
              </Button>
            </div>
          )}
        </section>
      </div>

      <Footer />
    </div>
  );
}
