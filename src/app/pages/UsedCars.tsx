import Header from '../components/Header';
import Footer from '../components/Footer';
import CarCard from '../components/CarCard';
import { cars } from '../data/carsData';

const carImages = [
  "https://images.unsplash.com/photo-1653192648990-ce9ef545c722?w=1080",
  "https://images.unsplash.com/photo-1770936044591-979681c051cf?w=1080",
  "https://images.unsplash.com/photo-1623683608218-6b97227eb5cf?w=1080",
  "https://images.unsplash.com/photo-1678079824721-ff86eeac5065?w=1080",
  "https://images.unsplash.com/photo-1594200879785-b6ee4fc48712?w=1080",
];

export default function UsedCars() {
  const usedCars = cars.filter(car => !car.isNew);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Used Cars</h1>
          <p className="text-xl text-white/90">
            Certified pre-owned vehicles at great prices - {usedCars.length} cars available
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          {usedCars.map((car, index) => (
            <CarCard key={car.id} car={car} imageUrl={carImages[index % carImages.length]} />
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
