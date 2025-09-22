package com.carrental.service;

import com.carrental.dto.CarDTO;
import com.carrental.entity.Car;
import com.carrental.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class CarService {
    
    @Autowired
    private CarRepository carRepository;
    
    public List<CarDTO> getAllCars() {
        return carRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<CarDTO> getAvailableCars() {
        return carRepository.findByAvailableTrue().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public Optional<CarDTO> getCarById(Long id) {
        return carRepository.findById(id)
                .map(this::convertToDTO);
    }
    
    public List<CarDTO> getCarsByType(String type) {
        return carRepository.findByType(type).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<CarDTO> getCarsByFuelType(String fuelType) {
        return carRepository.findByFuelType(fuelType).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<CarDTO> getCarsByTransmission(String transmission) {
        return carRepository.findByTransmission(transmission).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<CarDTO> getCarsByBrand(String brand) {
        return carRepository.findByBrand(brand).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<CarDTO> getCarsByPriceRange(BigDecimal minPrice, BigDecimal maxPrice) {
        return carRepository.findByPricePerDayBetween(minPrice, maxPrice).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<CarDTO> getCarsBySeats(Integer seats) {
        return carRepository.findBySeats(seats).stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<CarDTO> getCarsWithFilters(String type, String fuelType, String transmission,
                                           BigDecimal minPrice, BigDecimal maxPrice, Integer seats) {
        return carRepository.findCarsWithFilters(type, fuelType, transmission, minPrice, maxPrice, seats)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public List<String> getCarTypes() {
        return carRepository.findDistinctTypes();
    }
    
    public List<String> getFuelTypes() {
        return carRepository.findDistinctFuelTypes();
    }
    
    public List<String> getTransmissions() {
        return carRepository.findDistinctTransmissions();
    }
    
    public List<String> getBrands() {
        return carRepository.findDistinctBrands();
    }
    
    public CarDTO createCar(CarDTO carDTO) {
        Car car = convertToEntity(carDTO);
        Car savedCar = carRepository.save(car);
        return convertToDTO(savedCar);
    }
    
    public Optional<CarDTO> updateCar(Long id, CarDTO carDTO) {
        return carRepository.findById(id)
                .map(existingCar -> {
                    updateCarFromDTO(existingCar, carDTO);
                    Car updatedCar = carRepository.save(existingCar);
                    return convertToDTO(updatedCar);
                });
    }
    
    public boolean deleteCar(Long id) {
        if (carRepository.existsById(id)) {
            carRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    private CarDTO convertToDTO(Car car) {
        return new CarDTO(
                car.getId(),
                car.getBrand(),
                car.getModel(),
                car.getYear(),
                car.getType(),
                car.getTransmission(),
                car.getFuelType(),
                car.getSeats(),
                car.getPricePerDay(),
                car.getImage(),
                car.getFeatures(),
                car.getAvailable(),
                car.getRating(),
                car.getReviews()
        );
    }
    
    private Car convertToEntity(CarDTO carDTO) {
        Car car = new Car();
        car.setBrand(carDTO.getBrand());
        car.setModel(carDTO.getModel());
        car.setYear(carDTO.getYear());
        car.setType(carDTO.getType());
        car.setTransmission(carDTO.getTransmission());
        car.setFuelType(carDTO.getFuelType());
        car.setSeats(carDTO.getSeats());
        car.setPricePerDay(carDTO.getPricePerDay());
        car.setImage(carDTO.getImage());
        car.setFeatures(carDTO.getFeatures());
        car.setAvailable(carDTO.getAvailable());
        car.setRating(carDTO.getRating());
        car.setReviews(carDTO.getReviews());
        return car;
    }
    
    private void updateCarFromDTO(Car car, CarDTO carDTO) {
        if (carDTO.getBrand() != null) car.setBrand(carDTO.getBrand());
        if (carDTO.getModel() != null) car.setModel(carDTO.getModel());
        if (carDTO.getYear() != null) car.setYear(carDTO.getYear());
        if (carDTO.getType() != null) car.setType(carDTO.getType());
        if (carDTO.getTransmission() != null) car.setTransmission(carDTO.getTransmission());
        if (carDTO.getFuelType() != null) car.setFuelType(carDTO.getFuelType());
        if (carDTO.getSeats() != null) car.setSeats(carDTO.getSeats());
        if (carDTO.getPricePerDay() != null) car.setPricePerDay(carDTO.getPricePerDay());
        if (carDTO.getImage() != null) car.setImage(carDTO.getImage());
        if (carDTO.getFeatures() != null) car.setFeatures(carDTO.getFeatures());
        if (carDTO.getAvailable() != null) car.setAvailable(carDTO.getAvailable());
        if (carDTO.getRating() != null) car.setRating(carDTO.getRating());
        if (carDTO.getReviews() != null) car.setReviews(carDTO.getReviews());
    }
}
