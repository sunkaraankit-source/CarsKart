import { Link } from 'react-router';
import { Car } from '../data/carsData';
import { Fuel, Settings, MapPin, TrendingUp, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface CarCardProps {
  car: Car;
  imageUrl?: string;
}

export default function CarCard({ car, imageUrl }: CarCardProps) {
  return (
    <div className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
      {/* Image */}
      <div className="relative overflow-hidden h-48">
        <ImageWithFallback
          src={imageUrl || `https://via.placeholder.com/400x300?text=${car.name}`}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {car.isNew && (
            <Badge className="bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow-lg">
              NEW
            </Badge>
          )}
          {car.isTrending && (
            <Badge className="bg-gradient-to-r from-orange-400 to-red-500 text-white shadow-lg flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              TRENDING
            </Badge>
          )}
          {car.isUpcoming && (
            <Badge className="bg-gradient-to-r from-blue-400 to-violet-500 text-white shadow-lg flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              UPCOMING
            </Badge>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="mb-3">
          <h3 className="text-xl font-bold text-gray-800 group-hover:text-orange-600 transition-colors">
            {car.name}
          </h3>
          <p className="text-sm text-gray-500">{car.brand}</p>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-500">
              ₹{(car.price / 100000).toFixed(2)}L
            </p>
            <p className="text-xs text-gray-500">{car.year}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-semibold text-green-600">{car.mileage}</p>
            <p className="text-xs text-gray-500">Mileage</p>
          </div>
        </div>

        {/* Specifications */}
        <div className="grid grid-cols-3 gap-2 mb-4 text-xs">
          <div className="flex items-center gap-1 text-gray-600">
            <Fuel className="w-4 h-4 text-orange-500" />
            <span>{car.fuelType}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <Settings className="w-4 h-4 text-blue-500" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <MapPin className="w-4 h-4 text-red-500" />
            <span>{car.location}</span>
          </div>
        </div>

        {/* Action Button */}
        <Link to={`/car/${car.id}`}>
          <Button className="w-full bg-gradient-to-r from-orange-500 via-red-500 to-violet-500 hover:from-orange-600 hover:via-red-600 hover:to-violet-600 text-white">
            View Details
          </Button>
        </Link>
      </div>
    </div>
  );
}
