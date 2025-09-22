import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowLeft,
  Star,
  Users,
  Fuel,
  Settings,
  Calendar,
  MapPin,
  Shield,
  CheckCircle,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'
import useStore from '../store/useStore'
import { mockCars } from '../utils/mockData'

const CarDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { setSelectedCar, addBooking } = useStore()
  const [car, setCar] = useState(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [bookingData, setBookingData] = useState({
    pickupDate: '',
    returnDate: '',
    pickupLocation: '',
    totalDays: 0,
    totalPrice: 0
  })

  useEffect(() => {
    const foundCar = mockCars.find(c => c.id === parseInt(id))
    if (foundCar) {
      setCar(foundCar)
      setSelectedCar(foundCar)
    } else {
      navigate('/cars')
    }
  }, [id, navigate, setSelectedCar])

  const handleBookingChange = (field, value) => {
    const newData = { ...bookingData, [field]: value }
    
    if (field === 'pickupDate' || field === 'returnDate') {
      if (newData.pickupDate && newData.returnDate) {
        const pickup = new Date(newData.pickupDate)
        const returnDate = new Date(newData.returnDate)
        const days = Math.ceil((returnDate - pickup) / (1000 * 60 * 60 * 24))
        newData.totalDays = days > 0 ? days : 0
        newData.totalPrice = newData.totalDays * car.pricePerDay
      }
    }
    
    setBookingData(newData)
  }

  const handleBooking = () => {
    if (bookingData.pickupDate && bookingData.returnDate && bookingData.pickupLocation) {
      addBooking({
        carId: car.id,
        car: car,
        ...bookingData,
        status: 'confirmed',
        bookingDate: new Date().toISOString()
      })
      setShowBookingModal(false)
      navigate('/profile')
    }
  }

  const images = car ? [
    car.image,
    car.image, // In a real app, you'd have multiple images
    car.image,
    car.image
  ] : []

  if (!car) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading car details...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => navigate('/cars')}
          className="flex items-center space-x-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Cars</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Car Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-xl">
              <img
                src={images[currentImageIndex]}
                alt={`${car.brand} ${car.model}`}
                className="w-full h-96 object-cover"
              />
              <div className="absolute top-4 right-4 bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                ${car.pricePerDay}/day
              </div>
            </div>

            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative overflow-hidden rounded-lg ${
                    currentImageIndex === index ? 'ring-2 ring-primary-500' : ''
                  }`}
                >
                  <img
                    src={image}
                    alt={`${car.brand} ${car.model} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Car Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Header */}
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                {car.brand} {car.model}
              </h1>
              <div className="flex items-center space-x-4 text-gray-400">
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 text-yellow-400 fill-current" />
                  <span className="font-medium">{car.rating}</span>
                  <span>({car.reviews} reviews)</span>
                </div>
                <span>•</span>
                <span>{car.year}</span>
              </div>
            </div>

            {/* Price */}
            <div className="bg-dark-800 rounded-xl p-6 border border-dark-700">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold text-primary-400">
                    ${car.pricePerDay}
                    <span className="text-lg font-normal text-gray-400">/day</span>
                  </div>
                  <p className="text-gray-400">Base price per day</p>
                </div>
                <button
                  onClick={() => setShowBookingModal(true)}
                  className="btn-primary"
                >
                  Book Now
                </button>
              </div>
            </div>

            {/* Specifications */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-white">Specifications</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-dark-800 rounded-lg">
                  <Users className="h-6 w-6 text-primary-400" />
                  <div>
                    <div className="text-sm text-gray-400">Seats</div>
                    <div className="font-semibold text-white">{car.seats}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 bg-dark-800 rounded-lg">
                  <Settings className="h-6 w-6 text-primary-400" />
                  <div>
                    <div className="text-sm text-gray-400">Transmission</div>
                    <div className="font-semibold text-white">{car.transmission}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 bg-dark-800 rounded-lg">
                  <Fuel className="h-6 w-6 text-primary-400" />
                  <div>
                    <div className="text-sm text-gray-400">Fuel Type</div>
                    <div className="font-semibold text-white">{car.fuelType}</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-4 bg-dark-800 rounded-lg">
                  <Shield className="h-6 w-6 text-primary-400" />
                  <div>
                    <div className="text-sm text-gray-400">Type</div>
                    <div className="font-semibold text-white">{car.type}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white">Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {car.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-400 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-dark-800 rounded-2xl p-8 w-full max-w-md border border-dark-700"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">Book This Car</h3>
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Pickup Location
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Enter pickup location"
                      value={bookingData.pickupLocation}
                      onChange={(e) => handleBookingChange('pickupLocation', e.target.value)}
                      className="input-field pl-10"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Pickup Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="date"
                        value={bookingData.pickupDate}
                        onChange={(e) => handleBookingChange('pickupDate', e.target.value)}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Return Date
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="date"
                        value={bookingData.returnDate}
                        onChange={(e) => handleBookingChange('returnDate', e.target.value)}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                </div>

                {bookingData.totalDays > 0 && (
                  <div className="bg-dark-700 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-gray-300">Total Days:</span>
                      <span className="text-white font-semibold">{bookingData.totalDays}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-300">Total Price:</span>
                      <span className="text-primary-400 font-bold text-xl">
                        ${bookingData.totalPrice}
                      </span>
                    </div>
                  </div>
                )}

                <button
                  onClick={handleBooking}
                  disabled={!bookingData.pickupDate || !bookingData.returnDate || !bookingData.pickupLocation}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Confirm Booking
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default CarDetails
