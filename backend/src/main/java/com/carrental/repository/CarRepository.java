package com.carrental.repository;

import com.carrental.entity.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;

@Repository
public interface CarRepository extends JpaRepository<Car, Long> {
    
    List<Car> findByAvailableTrue();
    
    List<Car> findByType(String type);
    
    List<Car> findByFuelType(String fuelType);
    
    List<Car> findByTransmission(String transmission);
    
    List<Car> findByBrand(String brand);
    
    List<Car> findByPricePerDayBetween(BigDecimal minPrice, BigDecimal maxPrice);
    
    List<Car> findBySeats(Integer seats);
    
    @Query("SELECT c FROM Car c WHERE c.available = true AND " +
           "(:type IS NULL OR c.type = :type) AND " +
           "(:fuelType IS NULL OR c.fuelType = :fuelType) AND " +
           "(:transmission IS NULL OR c.transmission = :transmission) AND " +
           "(:minPrice IS NULL OR c.pricePerDay >= :minPrice) AND " +
           "(:maxPrice IS NULL OR c.pricePerDay <= :maxPrice) AND " +
           "(:seats IS NULL OR c.seats = :seats)")
    List<Car> findCarsWithFilters(@Param("type") String type,
                                  @Param("fuelType") String fuelType,
                                  @Param("transmission") String transmission,
                                  @Param("minPrice") BigDecimal minPrice,
                                  @Param("maxPrice") BigDecimal maxPrice,
                                  @Param("seats") Integer seats);
    
    @Query("SELECT DISTINCT c.type FROM Car c WHERE c.available = true")
    List<String> findDistinctTypes();
    
    @Query("SELECT DISTINCT c.fuelType FROM Car c WHERE c.available = true")
    List<String> findDistinctFuelTypes();
    
    @Query("SELECT DISTINCT c.transmission FROM Car c WHERE c.available = true")
    List<String> findDistinctTransmissions();
    
    @Query("SELECT DISTINCT c.brand FROM Car c WHERE c.available = true")
    List<String> findDistinctBrands();
}
