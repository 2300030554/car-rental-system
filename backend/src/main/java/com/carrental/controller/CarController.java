package com.carrental.controller;

import com.carrental.dto.CarDTO;
import com.carrental.service.CarService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/cars")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173"})
public class CarController {
    
    @Autowired
    private CarService carService;
    
    @GetMapping
    public ResponseEntity<List<CarDTO>> getAllCars() {
        List<CarDTO> cars = carService.getAllCars();
        return ResponseEntity.ok(cars);
    }
    
    @GetMapping("/available")
    public ResponseEntity<List<CarDTO>> getAvailableCars() {
        List<CarDTO> cars = carService.getAvailableCars();
        return ResponseEntity.ok(cars);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<CarDTO> getCarById(@PathVariable Long id) {
        Optional<CarDTO> car = carService.getCarById(id);
        return car.map(ResponseEntity::ok)
                  .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/type/{type}")
    public ResponseEntity<List<CarDTO>> getCarsByType(@PathVariable String type) {
        List<CarDTO> cars = carService.getCarsByType(type);
        return ResponseEntity.ok(cars);
    }
    
    @GetMapping("/fuel/{fuelType}")
    public ResponseEntity<List<CarDTO>> getCarsByFuelType(@PathVariable String fuelType) {
        List<CarDTO> cars = carService.getCarsByFuelType(fuelType);
        return ResponseEntity.ok(cars);
    }
    
    @GetMapping("/transmission/{transmission}")
    public ResponseEntity<List<CarDTO>> getCarsByTransmission(@PathVariable String transmission) {
        List<CarDTO> cars = carService.getCarsByTransmission(transmission);
        return ResponseEntity.ok(cars);
    }
    
    @GetMapping("/brand/{brand}")
    public ResponseEntity<List<CarDTO>> getCarsByBrand(@PathVariable String brand) {
        List<CarDTO> cars = carService.getCarsByBrand(brand);
        return ResponseEntity.ok(cars);
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<CarDTO>> searchCars(
            @RequestParam(required = false) String type,
            @RequestParam(required = false) String fuelType,
            @RequestParam(required = false) String transmission,
            @RequestParam(required = false) BigDecimal minPrice,
            @RequestParam(required = false) BigDecimal maxPrice,
            @RequestParam(required = false) Integer seats) {
        
        List<CarDTO> cars = carService.getCarsWithFilters(type, fuelType, transmission, minPrice, maxPrice, seats);
        return ResponseEntity.ok(cars);
    }
    
    @GetMapping("/filters/types")
    public ResponseEntity<List<String>> getCarTypes() {
        List<String> types = carService.getCarTypes();
        return ResponseEntity.ok(types);
    }
    
    @GetMapping("/filters/fuel-types")
    public ResponseEntity<List<String>> getFuelTypes() {
        List<String> fuelTypes = carService.getFuelTypes();
        return ResponseEntity.ok(fuelTypes);
    }
    
    @GetMapping("/filters/transmissions")
    public ResponseEntity<List<String>> getTransmissions() {
        List<String> transmissions = carService.getTransmissions();
        return ResponseEntity.ok(transmissions);
    }
    
    @GetMapping("/filters/brands")
    public ResponseEntity<List<String>> getBrands() {
        List<String> brands = carService.getBrands();
        return ResponseEntity.ok(brands);
    }
    
    @PostMapping
    public ResponseEntity<CarDTO> createCar(@Valid @RequestBody CarDTO carDTO) {
        CarDTO createdCar = carService.createCar(carDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdCar);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<CarDTO> updateCar(@PathVariable Long id, @Valid @RequestBody CarDTO carDTO) {
        Optional<CarDTO> updatedCar = carService.updateCar(id, carDTO);
        return updatedCar.map(ResponseEntity::ok)
                         .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCar(@PathVariable Long id) {
        boolean deleted = carService.deleteCar(id);
        return deleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }
}
