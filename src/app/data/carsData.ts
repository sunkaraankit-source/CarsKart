export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  price: number;
  year: number;
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid' | 'CNG';
  transmission: 'Manual' | 'Automatic';
  bodyType: 'Sedan' | 'SUV' | 'Hatchback' | 'MPV' | 'Coupe' | 'Convertible';
  location: string;
  mileage: string;
  image: string;
  isNew: boolean;
  isTrending?: boolean;
  isUpcoming?: boolean;
  specifications: {
    engine: string;
    power: string;
    torque: string;
    seatingCapacity: number;
    bootSpace: string;
    fuelTankCapacity: string;
    features: string[];
  };
  seller?: {
    name: string;
    phone: string;
    email: string;
  };
}

export const brands = [
  { id: '1', name: 'Maruti Suzuki', logo: '🚗' },
  { id: '2', name: 'Hyundai', logo: '🚙' },
  { id: '3', name: 'Tata', logo: '🚐' },
  { id: '4', name: 'Mahindra', logo: '🚚' },
  { id: '5', name: 'Kia', logo: '🚕' },
  { id: '6', name: 'Honda', logo: '🏎️' },
  { id: '7', name: 'Toyota', logo: '🚘' },
  { id: '8', name: 'MG', logo: '🚖' },
  { id: '9', name: 'Skoda', logo: '🚍' },
  { id: '10', name: 'Volkswagen', logo: '🚌' },
  { id: '11', name: 'BMW', logo: '🏁' },
  { id: '12', name: 'Mercedes-Benz', logo: '⭐' },
  { id: '13', name: 'Audi', logo: '💎' },
];

export const cities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai', 
  'Kolkata', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Chandigarh', 'Kochi', 'Indore', 'Nagpur', 'Surat'
];

export const cars: Car[] = [
  {
    id: '1',
    name: 'Maruti Suzuki Swift',
    brand: 'Maruti Suzuki',
    model: 'Swift',
    price: 599000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Manual',
    bodyType: 'Hatchback',
    location: 'Mumbai',
    mileage: '23.2 km/l',
    image: 'red hatchback car city',
    isNew: true,
    isTrending: true,
    specifications: {
      engine: '1197 cc',
      power: '89.7 bhp @ 6000 rpm',
      torque: '113 Nm @ 4400 rpm',
      seatingCapacity: 5,
      bootSpace: '268 L',
      fuelTankCapacity: '37 L',
      features: ['ABS', 'Airbags', 'Power Steering', 'AC', 'Bluetooth']
    }
  },
  {
    id: '2',
    name: 'Hyundai Creta',
    brand: 'Hyundai',
    model: 'Creta',
    price: 1099000,
    year: 2024,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Delhi',
    mileage: '21.4 km/l',
    image: 'white suv car modern',
    isNew: true,
    isTrending: true,
    specifications: {
      engine: '1493 cc',
      power: '113.4 bhp @ 4000 rpm',
      torque: '250 Nm @ 1500-2750 rpm',
      seatingCapacity: 5,
      bootSpace: '433 L',
      fuelTankCapacity: '50 L',
      features: ['Sunroof', 'Cruise Control', 'Touchscreen', 'Rear Camera', 'Ventilated Seats']
    }
  },
  {
    id: '3',
    name: 'Tata Nexon EV',
    brand: 'Tata',
    model: 'Nexon EV',
    price: 1499000,
    year: 2024,
    fuelType: 'Electric',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Bangalore',
    mileage: '312 km range',
    image: 'blue electric suv futuristic',
    isNew: true,
    isTrending: true,
    isUpcoming: false,
    specifications: {
      engine: 'Electric Motor',
      power: '143 bhp',
      torque: '250 Nm',
      seatingCapacity: 5,
      bootSpace: '350 L',
      fuelTankCapacity: '30.2 kWh Battery',
      features: ['Fast Charging', 'Connected Car Tech', 'Digital Cluster', 'ADAS', 'Sunroof']
    }
  },
  {
    id: '4',
    name: 'Mahindra Scorpio-N',
    brand: 'Mahindra',
    model: 'Scorpio-N',
    price: 1299000,
    year: 2024,
    fuelType: 'Diesel',
    transmission: 'Manual',
    bodyType: 'SUV',
    location: 'Pune',
    mileage: '15.2 km/l',
    image: 'black large suv rugged',
    isNew: true,
    specifications: {
      engine: '2184 cc',
      power: '172 bhp @ 3750 rpm',
      torque: '400 Nm @ 1750-2800 rpm',
      seatingCapacity: 7,
      bootSpace: '203 L',
      fuelTankCapacity: '57 L',
      features: ['4WD', 'Hill Descent', 'Terrain Modes', 'Sunroof', '6 Airbags']
    }
  },
  {
    id: '5',
    name: 'Kia Seltos',
    brand: 'Kia',
    model: 'Seltos',
    price: 1099000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Hyderabad',
    mileage: '16.8 km/l',
    image: 'silver compact suv sleek',
    isNew: true,
    isTrending: true,
    specifications: {
      engine: '1497 cc',
      power: '138.7 bhp @ 6000 rpm',
      torque: '242 Nm @ 1500-3200 rpm',
      seatingCapacity: 5,
      bootSpace: '433 L',
      fuelTankCapacity: '50 L',
      features: ['Wireless Charger', 'Air Purifier', 'Sound Mood Lighting', 'Bose Audio', 'ADAS']
    }
  },
  {
    id: '6',
    name: 'Honda City',
    brand: 'Honda',
    model: 'City',
    price: 1199000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    location: 'Chennai',
    mileage: '18.4 km/l',
    image: 'white sedan elegant city',
    isNew: true,
    specifications: {
      engine: '1498 cc',
      power: '119.35 bhp @ 6600 rpm',
      torque: '145 Nm @ 4300 rpm',
      seatingCapacity: 5,
      bootSpace: '506 L',
      fuelTankCapacity: '40 L',
      features: ['Lane Watch', 'Alexa Connectivity', 'Paddle Shifters', 'Auto Climate', 'Sunroof']
    }
  },
  {
    id: '7',
    name: 'Toyota Fortuner',
    brand: 'Toyota',
    model: 'Fortuner',
    price: 3299000,
    year: 2024,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Mumbai',
    mileage: '14.3 km/l',
    image: 'grey large premium suv',
    isNew: true,
    specifications: {
      engine: '2755 cc',
      power: '201.5 bhp @ 3000-3400 rpm',
      torque: '500 Nm @ 1600-2800 rpm',
      seatingCapacity: 7,
      bootSpace: '296 L',
      fuelTankCapacity: '80 L',
      features: ['4x4', 'Diff Lock', 'Premium Audio', 'Powered Tailgate', 'Ventilated Seats']
    }
  },
  {
    id: '8',
    name: 'MG Hector',
    brand: 'MG',
    model: 'Hector',
    price: 1399000,
    year: 2024,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Delhi',
    mileage: '15.8 km/l',
    image: 'red suv modern tech',
    isNew: true,
    specifications: {
      engine: '1451 cc + Electric Motor',
      power: '141 bhp',
      torque: '253 Nm',
      seatingCapacity: 5,
      bootSpace: '587 L',
      fuelTankCapacity: '60 L',
      features: ['Panoramic Sunroof', 'AI Assistant', 'Premium Audio', 'Connected Tech', 'ADAS']
    }
  },
  {
    id: '9',
    name: 'Skoda Kushaq',
    brand: 'Skoda',
    model: 'Kushaq',
    price: 1089000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Manual',
    bodyType: 'SUV',
    location: 'Bangalore',
    mileage: '18.1 km/l',
    image: 'white european suv sporty',
    isNew: true,
    specifications: {
      engine: '999 cc',
      power: '114.4 bhp @ 5000-5500 rpm',
      torque: '178 Nm @ 1750-4000 rpm',
      seatingCapacity: 5,
      bootSpace: '385 L',
      fuelTankCapacity: '50 L',
      features: ['Wireless Android Auto', 'Cruise Control', 'Ambient Lighting', 'Auto AC', 'Traction Control']
    }
  },
  {
    id: '10',
    name: 'Volkswagen Virtus',
    brand: 'Volkswagen',
    model: 'Virtus',
    price: 1145000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    location: 'Pune',
    mileage: '19.4 km/l',
    image: 'silver sedan premium european',
    isNew: true,
    specifications: {
      engine: '999 cc',
      power: '114.3 bhp @ 5000-5500 rpm',
      torque: '178 Nm @ 1750-4000 rpm',
      seatingCapacity: 5,
      bootSpace: '521 L',
      fuelTankCapacity: '45 L',
      features: ['Digital Cockpit', 'Wireless Connectivity', 'Paddle Shifters', 'Ventilated Seats', 'Sunroof']
    }
  },
  {
    id: '11',
    name: 'Maruti Suzuki Brezza',
    brand: 'Maruti Suzuki',
    model: 'Brezza',
    price: 799000,
    year: 2023,
    fuelType: 'CNG',
    transmission: 'Manual',
    bodyType: 'SUV',
    location: 'Ahmedabad',
    mileage: '25.5 km/kg',
    image: 'orange compact suv modern',
    isNew: false,
    isTrending: true,
    specifications: {
      engine: '1462 cc',
      power: '87.8 bhp @ 6000 rpm',
      torque: '113 Nm @ 4400 rpm',
      seatingCapacity: 5,
      bootSpace: '328 L',
      fuelTankCapacity: '48 L',
      features: ['CNG Compatible', 'Touchscreen', 'Reverse Camera', 'ABS', 'Airbags']
    },
    seller: {
      name: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      email: 'rajesh.k@email.com'
    }
  },
  {
    id: '12',
    name: 'Hyundai Venue',
    brand: 'Hyundai',
    model: 'Venue',
    price: 699000,
    year: 2023,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Kolkata',
    mileage: '17.5 km/l',
    image: 'blue compact suv urban',
    isNew: false,
    specifications: {
      engine: '998 cc',
      power: '118 bhp @ 6000 rpm',
      torque: '172 Nm @ 1500-4000 rpm',
      seatingCapacity: 5,
      bootSpace: '350 L',
      fuelTankCapacity: '45 L',
      features: ['BlueLink', 'Sunroof', 'Digital Cluster', 'Wireless Charger', 'Air Purifier']
    },
    seller: {
      name: 'Priya Sharma',
      phone: '+91 98123 45678',
      email: 'priya.s@email.com'
    }
  },
  {
    id: '13',
    name: 'Tata Harrier',
    brand: 'Tata',
    model: 'Harrier',
    price: 1499000,
    year: 2024,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Jaipur',
    mileage: '16.8 km/l',
    image: 'dark grey premium suv bold',
    isNew: true,
    isTrending: true,
    specifications: {
      engine: '1956 cc',
      power: '168.8 bhp @ 3750 rpm',
      torque: '350 Nm @ 1750-2500 rpm',
      seatingCapacity: 5,
      bootSpace: '425 L',
      fuelTankCapacity: '50 L',
      features: ['ADAS', 'Panoramic Sunroof', 'JBL Audio', 'Connected Car', 'Ventilated Seats']
    }
  },
  {
    id: '14',
    name: 'Mahindra XUV700',
    brand: 'Mahindra',
    model: 'XUV700',
    price: 1349000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Indore',
    mileage: '13.1 km/l',
    image: 'white premium suv tech loaded',
    isNew: true,
    isTrending: true,
    specifications: {
      engine: '1997 cc',
      power: '197.13 bhp @ 5000 rpm',
      torque: '380 Nm @ 1750-4000 rpm',
      seatingCapacity: 7,
      bootSpace: '235 L',
      fuelTankCapacity: '60 L',
      features: ['Level 2 ADAS', 'Sony 3D Audio', 'Dual Screen', 'Sky Roof', 'AdrenoX Connect']
    }
  },
  {
    id: '15',
    name: 'Kia Carens',
    brand: 'Kia',
    model: 'Carens',
    price: 999000,
    year: 2024,
    fuelType: 'Diesel',
    transmission: 'Manual',
    bodyType: 'MPV',
    location: 'Lucknow',
    mileage: '21.3 km/l',
    image: 'grey mpv family car spacious',
    isNew: true,
    specifications: {
      engine: '1493 cc',
      power: '113.4 bhp @ 4000 rpm',
      torque: '250 Nm @ 1500-2750 rpm',
      seatingCapacity: 7,
      bootSpace: '216 L',
      fuelTankCapacity: '45 L',
      features: ['3 Row Seating', 'Sunroof', 'Connected Car', 'Air Purifier', 'TPMS']
    }
  },
  {
    id: '16',
    name: 'Honda Elevate',
    brand: 'Honda',
    model: 'Elevate',
    price: 1199000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Chandigarh',
    mileage: '16.9 km/l',
    image: 'red honda suv modern dynamic',
    isNew: true,
    specifications: {
      engine: '1498 cc',
      power: '119.35 bhp @ 6600 rpm',
      torque: '145 Nm @ 4300 rpm',
      seatingCapacity: 5,
      bootSpace: '458 L',
      fuelTankCapacity: '40 L',
      features: ['Honda Sensing', 'Wireless Apple CarPlay', 'Sunroof', 'Cruise Control', 'Paddle Shifters']
    }
  },
  {
    id: '17',
    name: 'Toyota Innova Crysta',
    brand: 'Toyota',
    model: 'Innova Crysta',
    price: 1999000,
    year: 2024,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'MPV',
    location: 'Kochi',
    mileage: '15.6 km/l',
    image: 'white premium mpv luxury',
    isNew: true,
    specifications: {
      engine: '2393 cc',
      power: '148 bhp @ 3400 rpm',
      torque: '343 Nm @ 1400-2600 rpm',
      seatingCapacity: 7,
      bootSpace: '300 L',
      fuelTankCapacity: '65 L',
      features: ['Captain Seats', 'Premium Audio', 'Ambient Lighting', 'Auto Climate', 'Projector Headlamps']
    }
  },
  {
    id: '18',
    name: 'MG Astor',
    brand: 'MG',
    model: 'Astor',
    price: 1099000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Nagpur',
    mileage: '17.2 km/l',
    image: 'burgundy suv ai tech',
    isNew: true,
    specifications: {
      engine: '1451 cc',
      power: '138.7 bhp @ 5200 rpm',
      torque: '220 Nm @ 1500-3600 rpm',
      seatingCapacity: 5,
      bootSpace: '448 L',
      fuelTankCapacity: '45 L',
      features: ['AI Assistant', 'Autonomous Level 2', 'Panoramic Sunroof', 'Air Purifier', 'Digital Key']
    }
  },
  {
    id: '19',
    name: 'Skoda Slavia',
    brand: 'Skoda',
    model: 'Slavia',
    price: 1099000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    location: 'Surat',
    mileage: '19.2 km/l',
    image: 'black sedan premium european style',
    isNew: true,
    specifications: {
      engine: '999 cc',
      power: '114.4 bhp @ 5000-5500 rpm',
      torque: '178 Nm @ 1750-4000 rpm',
      seatingCapacity: 5,
      bootSpace: '521 L',
      fuelTankCapacity: '45 L',
      features: ['Virtual Cockpit', 'Wireless Connectivity', 'Ambient Lighting', 'Cruise Control', 'Auto AC']
    }
  },
  {
    id: '20',
    name: 'Volkswagen Taigun',
    brand: 'Volkswagen',
    model: 'Taigun',
    price: 1149000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Mumbai',
    mileage: '18.7 km/l',
    image: 'white compact suv german engineering',
    isNew: true,
    specifications: {
      engine: '999 cc',
      power: '114.3 bhp @ 5000-5500 rpm',
      torque: '178 Nm @ 1750-4000 rpm',
      seatingCapacity: 5,
      bootSpace: '385 L',
      fuelTankCapacity: '50 L',
      features: ['Digital Cockpit', 'Wireless Charger', 'Ventilated Seats', 'Sunroof', 'Paddle Shifters']
    }
  },
  {
    id: '21',
    name: 'BMW 3 Series',
    brand: 'BMW',
    model: '3 Series',
    price: 4990000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    location: 'Delhi',
    mileage: '14.8 km/l',
    image: 'blue luxury sedan premium bmw',
    isNew: true,
    specifications: {
      engine: '1998 cc',
      power: '255 bhp @ 5000-6500 rpm',
      torque: '400 Nm @ 1550-4400 rpm',
      seatingCapacity: 5,
      bootSpace: '480 L',
      fuelTankCapacity: '59 L',
      features: ['iDrive 8.5', 'Adaptive Suspension', 'Gesture Control', 'Harman Kardon', 'Driving Modes']
    }
  },
  {
    id: '22',
    name: 'Mercedes-Benz C-Class',
    brand: 'Mercedes-Benz',
    model: 'C-Class',
    price: 5590000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'Sedan',
    location: 'Bangalore',
    mileage: '13.9 km/l',
    image: 'silver mercedes luxury sedan elegant',
    isNew: true,
    specifications: {
      engine: '1496 cc',
      power: '201 bhp @ 5800-6100 rpm',
      torque: '300 Nm @ 3000-4000 rpm',
      seatingCapacity: 5,
      bootSpace: '455 L',
      fuelTankCapacity: '66 L',
      features: ['MBUX', 'Digital Display', 'Burmester Audio', 'Ambient Lighting', '64 Color Options']
    }
  },
  {
    id: '23',
    name: 'Audi Q5',
    brand: 'Audi',
    model: 'Q5',
    price: 6399000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Mumbai',
    mileage: '12.5 km/l',
    image: 'grey audi luxury suv premium',
    isNew: true,
    specifications: {
      engine: '1984 cc',
      power: '248 bhp @ 5000-6000 rpm',
      torque: '370 Nm @ 1600-4500 rpm',
      seatingCapacity: 5,
      bootSpace: '550 L',
      fuelTankCapacity: '70 L',
      features: ['Quattro AWD', 'Virtual Cockpit Plus', 'Bang & Olufsen', 'Adaptive Air Suspension', 'Matrix LED']
    }
  },
  {
    id: '24',
    name: 'Maruti Suzuki Ertiga',
    brand: 'Maruti Suzuki',
    model: 'Ertiga',
    price: 849000,
    year: 2023,
    fuelType: 'CNG',
    transmission: 'Manual',
    bodyType: 'MPV',
    location: 'Pune',
    mileage: '26.1 km/kg',
    image: 'silver mpv family car budget',
    isNew: false,
    specifications: {
      engine: '1462 cc',
      power: '88.5 bhp @ 6000 rpm',
      torque: '113 Nm @ 4400 rpm',
      seatingCapacity: 7,
      bootSpace: '209 L',
      fuelTankCapacity: '45 L',
      features: ['CNG Kit', '7 Seater', 'Touchscreen', 'Reverse Parking Sensors', 'ABS']
    },
    seller: {
      name: 'Amit Patel',
      phone: '+91 99887 76655',
      email: 'amit.p@email.com'
    }
  },
  {
    id: '25',
    name: 'Hyundai i20',
    brand: 'Hyundai',
    model: 'i20',
    price: 699000,
    year: 2023,
    fuelType: 'Petrol',
    transmission: 'Manual',
    bodyType: 'Hatchback',
    location: 'Chennai',
    mileage: '20.4 km/l',
    image: 'red premium hatchback sporty',
    isNew: false,
    isTrending: true,
    specifications: {
      engine: '1197 cc',
      power: '82.85 bhp @ 6000 rpm',
      torque: '113.8 Nm @ 4000 rpm',
      seatingCapacity: 5,
      bootSpace: '311 L',
      fuelTankCapacity: '37 L',
      features: ['BlueLink', 'Digital Cluster', 'Sunroof', 'Wireless Charger', 'Bose Audio']
    },
    seller: {
      name: 'Sneha Reddy',
      phone: '+91 96543 21098',
      email: 'sneha.r@email.com'
    }
  },
  {
    id: '26',
    name: 'Tata Punch',
    brand: 'Tata',
    model: 'Punch',
    price: 599000,
    year: 2024,
    fuelType: 'Petrol',
    transmission: 'Manual',
    bodyType: 'SUV',
    location: 'Hyderabad',
    mileage: '18.8 km/l',
    image: 'yellow micro suv compact city',
    isNew: true,
    isTrending: true,
    specifications: {
      engine: '1199 cc',
      power: '85.8 bhp @ 6000 rpm',
      torque: '113 Nm @ 3300 rpm',
      seatingCapacity: 5,
      bootSpace: '366 L',
      fuelTankCapacity: '37 L',
      features: ['5 Star Safety', 'Connected Car', 'Touchscreen', 'Reverse Camera', 'Hill Hold']
    }
  },
  {
    id: '27',
    name: 'Mahindra Thar',
    brand: 'Mahindra',
    model: 'Thar',
    price: 1049000,
    year: 2024,
    fuelType: 'Diesel',
    transmission: 'Manual',
    bodyType: 'SUV',
    location: 'Jaipur',
    mileage: '15.2 km/l',
    image: 'green off road suv adventure',
    isNew: true,
    isTrending: true,
    isUpcoming: false,
    specifications: {
      engine: '2184 cc',
      power: '130 bhp @ 3750 rpm',
      torque: '300 Nm @ 1600-2800 rpm',
      seatingCapacity: 4,
      bootSpace: '447 L',
      fuelTankCapacity: '57 L',
      features: ['4x4', 'Convertible Top', 'Hill Descent', 'Washable Interiors', 'Adventure Ready']
    }
  },
  {
    id: '28',
    name: 'Kia Sonet',
    brand: 'Kia',
    model: 'Sonet',
    price: 749000,
    year: 2024,
    fuelType: 'Diesel',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Kolkata',
    mileage: '24.1 km/l',
    image: 'orange compact suv stylish urban',
    isNew: true,
    specifications: {
      engine: '1493 cc',
      power: '113.4 bhp @ 4000 rpm',
      torque: '250 Nm @ 1500-2750 rpm',
      seatingCapacity: 5,
      bootSpace: '392 L',
      fuelTankCapacity: '45 L',
      features: ['Ventilated Seats', 'Air Purifier', 'Bose Audio', 'Connected Tech', 'Sunroof']
    }
  },
  {
    id: '29',
    name: 'Honda Amaze',
    brand: 'Honda',
    model: 'Amaze',
    price: 649000,
    year: 2023,
    fuelType: 'Petrol',
    transmission: 'Manual',
    bodyType: 'Sedan',
    location: 'Ahmedabad',
    mileage: '18.6 km/l',
    image: 'white budget sedan compact reliable',
    isNew: false,
    specifications: {
      engine: '1199 cc',
      power: '89.5 bhp @ 6000 rpm',
      torque: '110 Nm @ 4800 rpm',
      seatingCapacity: 5,
      bootSpace: '420 L',
      fuelTankCapacity: '35 L',
      features: ['CVT', 'Touchscreen', 'Rear AC Vents', 'ABS', 'Dual Airbags']
    },
    seller: {
      name: 'Vikram Singh',
      phone: '+91 98234 56789',
      email: 'vikram.s@email.com'
    }
  },
  {
    id: '30',
    name: 'Toyota Hyryder',
    brand: 'Toyota',
    model: 'Hyryder',
    price: 1099000,
    year: 2024,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    bodyType: 'SUV',
    location: 'Bangalore',
    mileage: '27.9 km/l',
    image: 'teal hybrid suv eco friendly',
    isNew: true,
    isTrending: true,
    isUpcoming: false,
    specifications: {
      engine: '1490 cc + Electric Motor',
      power: '114 bhp',
      torque: '141 Nm',
      seatingCapacity: 5,
      bootSpace: '373 L',
      fuelTankCapacity: '42 L',
      features: ['Strong Hybrid', 'AWD', 'Panoramic Sunroof', 'Connected Car', 'Ventilated Seats']
    }
  }
];

export const upcomingCars = [
  {
    id: 'u1',
    name: 'Maruti Suzuki eVX',
    brand: 'Maruti Suzuki',
    expectedPrice: 1200000,
    expectedLaunch: 'July 2026',
    fuelType: 'Electric',
    image: 'futuristic electric suv concept maruti',
  },
  {
    id: 'u2',
    name: 'Hyundai Ioniq 5',
    brand: 'Hyundai',
    expectedPrice: 4500000,
    expectedLaunch: 'May 2026',
    fuelType: 'Electric',
    image: 'modern electric crossover hyundai ioniq',
  },
  {
    id: 'u3',
    name: 'Tata Sierra EV',
    brand: 'Tata',
    expectedPrice: 2500000,
    expectedLaunch: 'August 2026',
    fuelType: 'Electric',
    image: 'electric suv tata sierra concept',
  },
];

export const recentLaunches = cars.filter(car => car.isNew && car.year === 2024).slice(0, 6);
