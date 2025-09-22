import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import apiService from '../services/api'

const useStore = create(
  persist(
    (set, get) => ({
      // User state
      user: null,
      isAuthenticated: false,
      
      // Cars state
      cars: [],
      filteredCars: [],
      selectedCar: null,
      
      // Booking state
      bookings: [],
      currentBooking: null,
      
      // UI state
      loading: false,
      error: null,
      
      // Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => {
        localStorage.removeItem('authToken');
        set({ user: null, isAuthenticated: false });
      },
      
      // Car actions
      loadCars: async () => {
        set({ loading: true, error: null });
        try {
          const cars = await apiService.getAvailableCars();
          set({ cars, filteredCars: cars, loading: false });
        } catch (error) {
          set({ error: error.message, loading: false });
        }
      },
      
      loadCarById: async (id) => {
        set({ loading: true, error: null });
        try {
          const car = await apiService.getCarById(id);
          set({ selectedCar: car, loading: false });
          return car;
        } catch (error) {
          set({ error: error.message, loading: false });
          throw error;
        }
      },
      
      setCars: (cars) => set({ cars, filteredCars: cars }),
      setFilteredCars: (filteredCars) => set({ filteredCars }),
      setSelectedCar: (car) => set({ selectedCar: car }),
      
      // Auth actions
      login: async (credentials) => {
        set({ loading: true, error: null });
        try {
          const response = await apiService.login(credentials);
          localStorage.setItem('authToken', response.token);
          set({ user: response.user, isAuthenticated: true, loading: false });
          return response;
        } catch (error) {
          set({ error: error.message, loading: false });
          throw error;
        }
      },
      
      register: async (userData) => {
        set({ loading: true, error: null });
        try {
          const response = await apiService.register(userData);
          localStorage.setItem('authToken', response.token);
          set({ user: response.user, isAuthenticated: true, loading: false });
          return response;
        } catch (error) {
          set({ error: error.message, loading: false });
          throw error;
        }
      },
      
      loadProfile: async () => {
        set({ loading: true, error: null });
        try {
          const user = await apiService.getProfile();
          set({ user, isAuthenticated: true, loading: false });
          return user;
        } catch (error) {
          set({ error: error.message, loading: false });
          throw error;
        }
      },
      
      // Booking actions
      loadBookings: async () => {
        set({ loading: true, error: null });
        try {
          const bookings = await apiService.getBookings();
          set({ bookings, loading: false });
        } catch (error) {
          set({ error: error.message, loading: false });
        }
      },
      
      createBooking: async (bookingData) => {
        set({ loading: true, error: null });
        try {
          const booking = await apiService.createBooking(bookingData);
          set((state) => ({
            bookings: [...state.bookings, booking],
            loading: false
          }));
          return booking;
        } catch (error) {
          set({ error: error.message, loading: false });
          throw error;
        }
      },
      
      addBooking: (booking) => set((state) => ({
        bookings: [...state.bookings, { ...booking, id: Date.now() }]
      })),
      
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      
      // Filter cars
      filterCars: (filters) => {
        const { cars } = get()
        let filtered = [...cars]
        
        if (filters.brand) {
          filtered = filtered.filter(car => 
            car.brand.toLowerCase().includes(filters.brand.toLowerCase())
          )
        }
        
        if (filters.type) {
          filtered = filtered.filter(car => car.type === filters.type)
        }
        
        if (filters.priceRange) {
          const [min, max] = filters.priceRange
          filtered = filtered.filter(car => 
            car.pricePerDay >= min && car.pricePerDay <= max
          )
        }
        
        if (filters.transmission) {
          filtered = filtered.filter(car => car.transmission === filters.transmission)
        }
        
        if (filters.fuelType) {
          filtered = filtered.filter(car => car.fuelType === filters.fuelType)
        }
        
        set({ filteredCars: filtered })
      },
      
      // Search cars
      searchCars: (query) => {
        const { cars } = get()
        if (!query.trim()) {
          set({ filteredCars: cars })
          return
        }
        
        const filtered = cars.filter(car =>
          car.brand.toLowerCase().includes(query.toLowerCase()) ||
          car.model.toLowerCase().includes(query.toLowerCase()) ||
          car.type.toLowerCase().includes(query.toLowerCase())
        )
        
        set({ filteredCars: filtered })
      }
    }),
    {
      name: 'car-rental-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        bookings: state.bookings
      })
    }
  )
)

export default useStore
