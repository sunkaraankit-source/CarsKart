import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { cars } from '../data/carsData';
import { Card } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { CheckCircle, X } from 'lucide-react';

export default function CompareCars() {
  const [car1Id, setCar1Id] = useState('1');
  const [car2Id, setCar2Id] = useState('2');

  const car1 = cars.find(c => c.id === car1Id);
  const car2 = cars.find(c => c.id === car2Id);

  const compareField = (field1: any, field2: any, higherIsBetter = true) => {
    if (typeof field1 === 'number' && typeof field2 === 'number') {
      return higherIsBetter ? field1 > field2 : field1 < field2;
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">Compare Cars</h1>
          <p className="text-xl text-white/90">
            Compare specifications, features, and prices side by side
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Car Selectors */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-3">Select First Car</h3>
            <Select value={car1Id} onValueChange={setCar1Id}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {cars.map(car => (
                  <SelectItem key={car.id} value={car.id}>{car.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-bold mb-3">Select Second Car</h3>
            <Select value={car2Id} onValueChange={setCar2Id}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {cars.map(car => (
                  <SelectItem key={car.id} value={car.id}>{car.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Card>
        </div>

        {/* Comparison Table */}
        {car1 && car2 && (
          <div className="bg-white rounded-xl shadow-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
                  <th className="p-4 text-left">Specification</th>
                  <th className="p-4 text-center">{car1.name}</th>
                  <th className="p-4 text-center">{car2.name}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4 font-semibold bg-gray-50">Price</td>
                  <td className={`p-4 text-center ${compareField(car2.price, car1.price, false) ? 'bg-green-50 font-bold text-green-700' : ''}`}>
                    ₹{(car1.price / 100000).toFixed(2)}L
                  </td>
                  <td className={`p-4 text-center ${compareField(car1.price, car2.price, false) ? 'bg-green-50 font-bold text-green-700' : ''}`}>
                    ₹{(car2.price / 100000).toFixed(2)}L
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold bg-gray-50">Fuel Type</td>
                  <td className="p-4 text-center">{car1.fuelType}</td>
                  <td className="p-4 text-center">{car2.fuelType}</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold bg-gray-50">Transmission</td>
                  <td className="p-4 text-center">{car1.transmission}</td>
                  <td className="p-4 text-center">{car2.transmission}</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold bg-gray-50">Engine</td>
                  <td className="p-4 text-center">{car1.specifications.engine}</td>
                  <td className="p-4 text-center">{car2.specifications.engine}</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold bg-gray-50">Power</td>
                  <td className="p-4 text-center">{car1.specifications.power}</td>
                  <td className="p-4 text-center">{car2.specifications.power}</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold bg-gray-50">Seating</td>
                  <td className={`p-4 text-center ${compareField(car1.specifications.seatingCapacity, car2.specifications.seatingCapacity) ? 'bg-green-50 font-bold text-green-700' : ''}`}>
                    {car1.specifications.seatingCapacity} seats
                  </td>
                  <td className={`p-4 text-center ${compareField(car2.specifications.seatingCapacity, car1.specifications.seatingCapacity) ? 'bg-green-50 font-bold text-green-700' : ''}`}>
                    {car2.specifications.seatingCapacity} seats
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold bg-gray-50">Boot Space</td>
                  <td className="p-4 text-center">{car1.specifications.bootSpace}</td>
                  <td className="p-4 text-center">{car2.specifications.bootSpace}</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold bg-gray-50">Features</td>
                  <td className="p-4">
                    <ul className="text-sm space-y-1">
                      {car1.specifications.features.slice(0, 3).map((f, i) => (
                        <li key={i} className="flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td className="p-4">
                    <ul className="text-sm space-y-1">
                      {car2.specifications.features.slice(0, 3).map((f, i) => (
                        <li key={i} className="flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
