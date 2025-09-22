# Car Rental System

A full-stack car rental application built with React (frontend), Spring Boot (backend), and MySQL (database).

## Project Structure

```
car-rental-system/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── store/          # State management (Zustand)
│   │   └── utils/          # Utility functions and mock data
│   ├── package.json
│   └── vite.config.js
├── backend/                 # Spring Boot backend API
│   ├── src/main/java/com/carrental/
│   │   ├── entity/         # JPA entities
│   │   ├── repository/     # Data access layer
│   │   ├── service/        # Business logic layer
│   │   ├── controller/     # REST API controllers
│   │   └── dto/           # Data Transfer Objects
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
└── README.md
```

## Features

### Frontend (React)
- Modern, responsive UI with Tailwind CSS
- Dark theme with smooth animations
- Car browsing and filtering
- User authentication and registration
- Booking management
- Admin dashboard
- State management with Zustand

### Backend (Spring Boot)
- RESTful API endpoints
- JPA/Hibernate for database operations
- MySQL database integration
- JWT authentication
- Input validation
- CORS configuration

## Prerequisites

- Node.js (v16 or higher)
- Java 17 or higher
- Maven 3.6 or higher
- MySQL 8.0 or higher

## Getting Started

### 1. Database Setup

1. Install MySQL and create a database:
```sql
CREATE DATABASE car_rental_db;
```

2. Update database credentials in `backend/src/main/resources/application.properties`:
```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 2. Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies and run the application:
```bash
mvn clean install
mvn spring-boot:run
```

The backend API will be available at `http://localhost:8080/api`

### 3. Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## API Endpoints

### Cars
- `GET /api/cars` - Get all cars
- `GET /api/cars/available` - Get available cars
- `GET /api/cars/{id}` - Get car by ID
- `GET /api/cars/search` - Search cars with filters
- `POST /api/cars` - Create new car (Admin)
- `PUT /api/cars/{id}` - Update car (Admin)
- `DELETE /api/cars/{id}` - Delete car (Admin)

### Users
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile

### Bookings
- `GET /api/bookings` - Get user bookings
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/{id}` - Update booking
- `DELETE /api/bookings/{id}` - Cancel booking

## Technologies Used

### Frontend
- React 18
- Vite
- Tailwind CSS
- Framer Motion
- React Router DOM
- Zustand
- React Hook Form
- Lucide React

### Backend
- Spring Boot 3.2.0
- Spring Data JPA
- Spring Security
- MySQL Connector
- JWT
- Maven

## Development

### Running Tests
```bash
# Backend tests
cd backend
mvn test

# Frontend tests
cd frontend
npm test
```

### Building for Production
```bash
# Backend
cd backend
mvn clean package

# Frontend
cd frontend
npm run build
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
