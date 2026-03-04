import Header from '../components/Header';
import Footer from '../components/Footer';
import CarCard from '../components/CarCard';
import { cars } from '../data/carsData';

const carImages = [
  "https://images.unsplash.com/photo-1753803932015-b8f45c1a6043?w=1080",
  "https://images.unsplash.com/photo-1758411898312-8592bb81e30d?w=1080",
  "https://images.unsplash.com/photo-1609661753389-7ce5596ca82f?w=1080",
  "https://images.unsplash.com/photo-1550684851-d6b87c1cfdba?w=1080",
  "https://images.unsplash.com/photo-1738239417356-87d887900c20?w=1080",
  "https://images.unsplash.com/photo-1761139844529-4cc441e01457?w=1080",
  "https://images.unsplash.com/photo-1768965468641-39e87aa78a9d?w=1080",
  "https://images.unsplash.com/photo-1762788145256-1ce24a2684d2?w=1080",
  "https://images.unsplash.com/photo-1718777654504-f06ae1230dc2?w=1080",
  "https://images.unsplash.com/photo-1758793247787-ea01d636512c?w=1080",
];

export default function NewCars() {
  const newCars = cars.filter(car => car.isNew);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">New Cars</h1>
          <p className="text-xl text-white/90">
            Discover the latest models from top brands - {newCars.length} cars available
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          {newCars.map((car, index) => (
            <CarCard key={car.id} car={car} imageUrl={carImages[index % carImages.length]} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
