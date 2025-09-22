export const mockCars = [
  {
    id: 1,
    brand: 'BMW',
    model: 'X5',
    year: 2023,
    type: 'SUV',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    pricePerDay: 120,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop',
    features: ['GPS Navigation', 'Bluetooth', 'Backup Camera', 'Leather Seats', 'Sunroof'],
    available: true,
    rating: 4.8,
    reviews: 124
  },
  {
    id: 2,
    brand: 'Mercedes-Benz',
    model: 'C-Class',
    year: 2023,
    type: 'Sedan',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    pricePerDay: 95,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop',
    features: ['Premium Sound', 'Heated Seats', 'LED Headlights', 'Keyless Entry'],
    available: true,
    rating: 4.7,
    reviews: 98
  },
  {
    id: 3,
    brand: 'Audi',
    model: 'A4',
    year: 2023,
    type: 'Sedan',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    pricePerDay: 85,
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=600&fit=crop',
    features: ['Virtual Cockpit', 'Quattro AWD', 'Premium Interior', 'Driver Assistance'],
    available: true,
    rating: 4.6,
    reviews: 87
  },
  {
    id: 4,
    brand: 'Tesla',
    model: 'Model 3',
    year: 2023,
    type: 'Sedan',
    transmission: 'Automatic',
    fuelType: 'Electric',
    seats: 5,
    pricePerDay: 110,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop',
    features: ['Autopilot', 'Supercharging', 'Minimalist Interior', 'Over-the-Air Updates'],
    available: true,
    rating: 4.9,
    reviews: 156
  },
  {
    id: 5,
    brand: 'Porsche',
    model: '911',
    year: 2023,
    type: 'Sports Car',
    transmission: 'Manual',
    fuelType: 'Petrol',
    seats: 2,
    pricePerDay: 250,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop',
    features: ['Sport Chrono', 'PASM Suspension', 'Ceramic Brakes', 'Sport Exhaust'],
    available: true,
    rating: 4.9,
    reviews: 89
  },
  {
    id: 6,
    brand: 'Range Rover',
    model: 'Evoque',
    year: 2023,
    type: 'SUV',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    seats: 5,
    pricePerDay: 140,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&h=600&fit=crop',
    features: ['Terrain Response', 'Meridian Sound', 'Panoramic Roof', 'All-Wheel Drive'],
    available: true,
    rating: 4.5,
    reviews: 76
  },
  {
    id: 7,
    brand: 'Toyota',
    model: 'Camry',
    year: 2023,
    type: 'Sedan',
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    seats: 5,
    pricePerDay: 65,
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&h=600&fit=crop',
    features: ['Hybrid Engine', 'Safety Sense', 'Apple CarPlay', 'Lane Departure Alert'],
    available: true,
    rating: 4.4,
    reviews: 203
  },
  {
    id: 8,
    brand: 'Honda',
    model: 'Civic',
    year: 2023,
    type: 'Sedan',
    transmission: 'Manual',
    fuelType: 'Petrol',
    seats: 5,
    pricePerDay: 55,
    image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&h=600&fit=crop',
    features: ['Honda Sensing', 'LaneWatch', 'Eco Assist', 'Multi-Angle Camera'],
    available: true,
    rating: 4.3,
    reviews: 167
  }
]

export const carTypes = [
  'All',
  'Sedan',
  'SUV',
  'Sports Car',
  'Hatchback',
  'Convertible',
  'Coupe'
]

export const fuelTypes = [
  'All',
  'Petrol',
  'Diesel',
  'Electric',
  'Hybrid'
]

export const transmissionTypes = [
  'All',
  'Automatic',
  'Manual'
]

export const mockUser = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  phone: '+1 234 567 8900',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  isAdmin: false
}

export const mockAdmin = {
  id: 2,
  name: 'Admin User',
  email: 'admin@example.com',
  phone: '+1 234 567 8901',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  isAdmin: true
}
