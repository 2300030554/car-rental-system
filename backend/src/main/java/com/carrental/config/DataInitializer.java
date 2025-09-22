package com.carrental.config;

import com.carrental.entity.Car;
import com.carrental.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.Arrays;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private CarRepository carRepository;

    @Override
    public void run(String... args) throws Exception {
        // Only initialize data if no cars exist
        if (carRepository.count() == 0) {
            initializeCars();
        }
    }

    private void initializeCars() {
        Car car1 = new Car();
        car1.setBrand("BMW");
        car1.setModel("X5");
        car1.setYear(2023);
        car1.setType("SUV");
        car1.setTransmission("Automatic");
        car1.setFuelType("Petrol");
        car1.setSeats(5);
        car1.setPricePerDay(new BigDecimal("120.00"));
        car1.setImage("https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop");
        car1.setFeatures(Arrays.asList("GPS Navigation", "Bluetooth", "Backup Camera", "Leather Seats", "Sunroof"));
        car1.setAvailable(true);
        car1.setRating(new BigDecimal("4.8"));
        car1.setReviews(124);
        carRepository.save(car1);

        Car car2 = new Car();
        car2.setBrand("Mercedes-Benz");
        car2.setModel("C-Class");
        car2.setYear(2023);
        car2.setType("Sedan");
        car2.setTransmission("Automatic");
        car2.setFuelType("Petrol");
        car2.setSeats(5);
        car2.setPricePerDay(new BigDecimal("95.00"));
        car2.setImage("https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop");
        car2.setFeatures(Arrays.asList("Premium Sound", "Heated Seats", "LED Headlights", "Keyless Entry"));
        car2.setAvailable(true);
        car2.setRating(new BigDecimal("4.7"));
        car2.setReviews(98);
        carRepository.save(car2);

        Car car3 = new Car();
        car3.setBrand("Audi");
        car3.setModel("A4");
        car3.setYear(2023);
        car3.setType("Sedan");
        car3.setTransmission("Automatic");
        car3.setFuelType("Petrol");
        car3.setSeats(5);
        car3.setPricePerDay(new BigDecimal("85.00"));
        car3.setImage("https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&h=600&fit=crop");
        car3.setFeatures(Arrays.asList("Virtual Cockpit", "Quattro AWD", "Premium Interior", "Driver Assistance"));
        car3.setAvailable(true);
        car3.setRating(new BigDecimal("4.6"));
        car3.setReviews(87);
        carRepository.save(car3);

        Car car4 = new Car();
        car4.setBrand("Tesla");
        car4.setModel("Model 3");
        car4.setYear(2023);
        car4.setType("Sedan");
        car4.setTransmission("Automatic");
        car4.setFuelType("Electric");
        car4.setSeats(5);
        car4.setPricePerDay(new BigDecimal("110.00"));
        car4.setImage("https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&h=600&fit=crop");
        car4.setFeatures(Arrays.asList("Autopilot", "Supercharging", "Minimalist Interior", "Over-the-Air Updates"));
        car4.setAvailable(true);
        car4.setRating(new BigDecimal("4.9"));
        car4.setReviews(156);
        carRepository.save(car4);

        Car car5 = new Car();
        car5.setBrand("Porsche");
        car5.setModel("911");
        car5.setYear(2023);
        car5.setType("Sports Car");
        car5.setTransmission("Manual");
        car5.setFuelType("Petrol");
        car5.setSeats(2);
        car5.setPricePerDay(new BigDecimal("250.00"));
        car5.setImage("https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&h=600&fit=crop");
        car5.setFeatures(Arrays.asList("Sport Chrono", "PASM Suspension", "Ceramic Brakes", "Sport Exhaust"));
        car5.setAvailable(true);
        car5.setRating(new BigDecimal("4.9"));
        car5.setReviews(89);
        carRepository.save(car5);

        System.out.println("Initialized " + carRepository.count() + " cars in the database");
    }
}
