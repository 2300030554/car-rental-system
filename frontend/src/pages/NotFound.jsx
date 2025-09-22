import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, ArrowLeft, Car } from 'lucide-react'

const NotFound = () => {
  return (
    <div className="min-h-screen pt-16 flex items-center justify-center bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      <div className="max-w-md w-full mx-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* 404 Animation */}
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mb-8"
          >
            <div className="text-8xl md:text-9xl font-bold text-primary-400/20 mb-4">
              404
            </div>
            <motion.div
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
            >
              <Car className="h-16 w-16 text-primary-500" />
            </motion.div>
          </motion.div>

          {/* Error Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Oops! Page Not Found
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              The page you're looking for seems to have taken a wrong turn. 
              Don't worry, even the best drivers sometimes take a detour!
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link
                to="/"
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <Home className="h-5 w-5" />
                <span>Go Home</span>
              </Link>
              <button
                onClick={() => window.history.back()}
                className="btn-outline flex items-center justify-center space-x-2"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Go Back</span>
              </button>
            </div>

            {/* Helpful Links */}
            <div className="mt-12 pt-8 border-t border-dark-700">
              <h3 className="text-lg font-semibold text-white mb-4">
                Maybe you were looking for:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  to="/cars"
                  className="flex items-center space-x-3 p-3 bg-dark-800 hover:bg-dark-700 rounded-lg transition-colors group"
                >
                  <Car className="h-5 w-5 text-primary-400 group-hover:text-primary-300" />
                  <span className="text-gray-300 group-hover:text-white">Browse Cars</span>
                </Link>
                <Link
                  to="/profile"
                  className="flex items-center space-x-3 p-3 bg-dark-800 hover:bg-dark-700 rounded-lg transition-colors group"
                >
                  <Home className="h-5 w-5 text-primary-400 group-hover:text-primary-300" />
                  <span className="text-gray-300 group-hover:text-white">My Profile</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default NotFound
