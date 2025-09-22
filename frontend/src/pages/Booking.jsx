import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  ArrowLeft,
  Car,
  Calendar,
  MapPin,
  CreditCard,
  CheckCircle,
  User,
  Mail,
  Phone
} from 'lucide-react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import useStore from '../store/useStore'
import { mockCars } from '../utils/mockData'

const Booking = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated, addBooking } = useStore()
  const [car, setCar] = useState(null)
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)

  const { register, handleSubmit, watch, formState: { errors } } = useForm()
  const watchedFields = watch()

  useEffect(() => {
    const foundCar = mockCars.find(c => c.id === parseInt(id))
    if (foundCar) {
      setCar(foundCar)
    } else {
      navigate('/cars')
    }
  }, [id, navigate])

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <div className="text-center">
          <User className="h-16 w-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-400 mb-2">Please log in</h3>
          <p className="text-gray-500 mb-6">You need to be logged in to make a booking</p>
          <button
            onClick={() => navigate('/login')}
            className="btn-primary"
          >
            Login
          </button>
        </div>
      </div>
    )
  }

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

  const calculateTotal = () => {
    if (watchedFields.pickupDate && watchedFields.returnDate) {
      const pickup = new Date(watchedFields.pickupDate)
      const returnDate = new Date(watchedFields.returnDate)
      const days = Math.ceil((returnDate - pickup) / (1000 * 60 * 60 * 24))
      return days > 0 ? days * car.pricePerDay : 0
    }
    return 0
  }

  const totalDays = watchedFields.pickupDate && watchedFields.returnDate 
    ? Math.ceil((new Date(watchedFields.returnDate) - new Date(watchedFields.pickupDate)) / (1000 * 60 * 60 * 24))
    : 0

  const onSubmit = async (data) => {
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      const booking = {
        carId: car.id,
        car: car,
        ...data,
        totalDays,
        totalPrice: calculateTotal(),
        status: 'confirmed',
        bookingDate: new Date().toISOString()
      }
      
      addBooking(booking)
      toast.success('Booking confirmed successfully!')
      setStep(3)
      setIsLoading(false)
    }, 2000)
  }

  const steps = [
    { number: 1, title: 'Booking Details', description: 'Select dates and location' },
    { number: 2, title: 'Payment', description: 'Enter payment information' },
    { number: 3, title: 'Confirmation', description: 'Review and confirm' }
  ]

  return (
    <div className="min-h-screen pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => navigate(`/cars/${id}`)}
          className="flex items-center space-x-2 text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Car Details</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2"
          >
            <div className="card">
              {/* Progress Steps */}
              <div className="mb-8">
                <div className="flex items-center justify-between">
                  {steps.map((stepItem, index) => (
                    <div key={stepItem.number} className="flex items-center">
                      <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                        step >= stepItem.number
                          ? 'bg-primary-600 border-primary-600 text-white'
                          : 'border-gray-600 text-gray-400'
                      }`}>
                        {step > stepItem.number ? (
                          <CheckCircle className="h-5 w-5" />
                        ) : (
                          <span className="text-sm font-medium">{stepItem.number}</span>
                        )}
                      </div>
                      <div className="ml-3 hidden sm:block">
                        <p className={`text-sm font-medium ${
                          step >= stepItem.number ? 'text-white' : 'text-gray-400'
                        }`}>
                          {stepItem.title}
                        </p>
                        <p className="text-xs text-gray-500">{stepItem.description}</p>
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`hidden sm:block w-16 h-0.5 mx-4 ${
                          step > stepItem.number ? 'bg-primary-600' : 'bg-gray-600'
                        }`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 1: Booking Details */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-2xl font-bold text-white mb-6">Booking Details</h2>
                  
                  <form onSubmit={() => setStep(2)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Pickup Location
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <input
                            type="text"
                            {...register('pickupLocation', { required: 'Pickup location is required' })}
                            className="input-field pl-10"
                            placeholder="Enter pickup location"
                          />
                        </div>
                        {errors.pickupLocation && (
                          <p className="mt-1 text-sm text-red-400">{errors.pickupLocation.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Return Location
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <input
                            type="text"
                            {...register('returnLocation', { required: 'Return location is required' })}
                            className="input-field pl-10"
                            placeholder="Enter return location"
                          />
                        </div>
                        {errors.returnLocation && (
                          <p className="mt-1 text-sm text-red-400">{errors.returnLocation.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Pickup Date
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <input
                            type="date"
                            {...register('pickupDate', { required: 'Pickup date is required' })}
                            className="input-field pl-10"
                          />
                        </div>
                        {errors.pickupDate && (
                          <p className="mt-1 text-sm text-red-400">{errors.pickupDate.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Return Date
                        </label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <input
                            type="date"
                            {...register('returnDate', { required: 'Return date is required' })}
                            className="input-field pl-10"
                          />
                        </div>
                        {errors.returnDate && (
                          <p className="mt-1 text-sm text-red-400">{errors.returnDate.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button type="submit" className="btn-primary">
                        Continue to Payment
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Step 2: Payment */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h2 className="text-2xl font-bold text-white mb-6">Payment Information</h2>
                  
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Card Number
                      </label>
                      <div className="relative">
                        <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          {...register('cardNumber', { 
                            required: 'Card number is required',
                            pattern: {
                              value: /^[0-9]{16}$/,
                              message: 'Card number must be 16 digits'
                            }
                          })}
                          className="input-field pl-10"
                          placeholder="1234 5678 9012 3456"
                          maxLength="16"
                        />
                      </div>
                      {errors.cardNumber && (
                        <p className="mt-1 text-sm text-red-400">{errors.cardNumber.message}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Expiry Month
                        </label>
                        <select
                          {...register('expiryMonth', { required: 'Expiry month is required' })}
                          className="input-field"
                        >
                          <option value="">Month</option>
                          {Array.from({ length: 12 }, (_, i) => (
                            <option key={i + 1} value={i + 1}>
                              {String(i + 1).padStart(2, '0')}
                            </option>
                          ))}
                        </select>
                        {errors.expiryMonth && (
                          <p className="mt-1 text-sm text-red-400">{errors.expiryMonth.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Expiry Year
                        </label>
                        <select
                          {...register('expiryYear', { required: 'Expiry year is required' })}
                          className="input-field"
                        >
                          <option value="">Year</option>
                          {Array.from({ length: 10 }, (_, i) => (
                            <option key={i} value={new Date().getFullYear() + i}>
                              {new Date().getFullYear() + i}
                            </option>
                          ))}
                        </select>
                        {errors.expiryYear && (
                          <p className="mt-1 text-sm text-red-400">{errors.expiryYear.message}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          {...register('cvv', { 
                            required: 'CVV is required',
                            pattern: {
                              value: /^[0-9]{3,4}$/,
                              message: 'CVV must be 3-4 digits'
                            }
                          })}
                          className="input-field"
                          placeholder="123"
                          maxLength="4"
                        />
                        {errors.cvv && (
                          <p className="mt-1 text-sm text-red-400">{errors.cvv.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-between">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="btn-secondary"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isLoading ? (
                          <div className="flex items-center space-x-2">
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                            <span>Processing...</span>
                          </div>
                        ) : (
                          'Confirm Booking'
                        )}
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Step 3: Confirmation */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-8 w-8 text-green-400" />
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-4">Booking Confirmed!</h2>
                  <p className="text-gray-400 mb-8">
                    Your booking has been successfully confirmed. You will receive a confirmation email shortly.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                      onClick={() => navigate('/profile')}
                      className="btn-primary"
                    >
                      View My Bookings
                    </button>
                    <button
                      onClick={() => navigate('/cars')}
                      className="btn-outline"
                    >
                      Browse More Cars
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Booking Summary */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="card sticky top-24">
              <h3 className="text-xl font-semibold text-white mb-6">Booking Summary</h3>
              
              <div className="space-y-6">
                {/* Car Details */}
                <div className="flex items-center space-x-4">
                  <img
                    src={car.image}
                    alt={`${car.brand} ${car.model}`}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-white">
                      {car.brand} {car.model}
                    </h4>
                    <p className="text-sm text-gray-400">{car.year} • {car.type}</p>
                  </div>
                </div>

                {/* Pricing */}
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Price per day</span>
                    <span className="text-white">${car.pricePerDay}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Duration</span>
                    <span className="text-white">
                      {totalDays > 0 ? `${totalDays} days` : 'Select dates'}
                    </span>
                  </div>
                  <div className="border-t border-dark-700 pt-3">
                    <div className="flex justify-between text-lg font-semibold">
                      <span className="text-white">Total</span>
                      <span className="text-primary-400">
                        ${calculateTotal()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h5 className="font-medium text-white mb-3">Included Features</h5>
                  <div className="space-y-2">
                    {car.features.slice(0, 4).map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-400" />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Booking
