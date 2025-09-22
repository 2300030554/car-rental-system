package com.carrental.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.util.List;

@Entity
@Table(name = "cars")
public class Car {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Brand is required")
    @Column(nullable = false)
    private String brand;
    
    @NotBlank(message = "Model is required")
    @Column(nullable = false)
    private String model;
    
    @NotNull(message = "Year is required")
    @Min(value = 1900, message = "Year must be after 1900")
    @Max(value = 2030, message = "Year must be before 2030")
    @Column(nullable = false)
    private Integer year;
    
    @NotBlank(message = "Type is required")
    @Column(nullable = false)
    private String type;
    
    @NotBlank(message = "Transmission is required")
    @Column(nullable = false)
    private String transmission;
    
    @NotBlank(message = "Fuel type is required")
    @Column(nullable = false)
    private String fuelType;
    
    @NotNull(message = "Number of seats is required")
    @Min(value = 1, message = "Seats must be at least 1")
    @Max(value = 10, message = "Seats cannot exceed 10")
    @Column(nullable = false)
    private Integer seats;
    
    @NotNull(message = "Price per day is required")
    @DecimalMin(value = "0.0", inclusive = false, message = "Price must be greater than 0")
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal pricePerDay;
    
    @Column(columnDefinition = "TEXT")
    private String image;
    
    @ElementCollection
    @CollectionTable(name = "car_features", joinColumns = @JoinColumn(name = "car_id"))
    @Column(name = "feature")
    private List<String> features;
    
    @Column(nullable = false)
    private Boolean available = true;
    
    @DecimalMin(value = "0.0", message = "Rating must be at least 0")
    @DecimalMax(value = "5.0", message = "Rating cannot exceed 5")
    @Column(precision = 3, scale = 2)
    private BigDecimal rating;
    
    @Min(value = 0, message = "Review count cannot be negative")
    private Integer reviews = 0;
    
    // Constructors
    public Car() {}
    
    public Car(String brand, String model, Integer year, String type, String transmission, 
               String fuelType, Integer seats, BigDecimal pricePerDay, String image, 
               List<String> features, Boolean available, BigDecimal rating, Integer reviews) {
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.type = type;
        this.transmission = transmission;
        this.fuelType = fuelType;
        this.seats = seats;
        this.pricePerDay = pricePerDay;
        this.image = image;
        this.features = features;
        this.available = available;
        this.rating = rating;
        this.reviews = reviews;
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getBrand() {
        return brand;
    }
    
    public void setBrand(String brand) {
        this.brand = brand;
    }
    
    public String getModel() {
        return model;
    }
    
    public void setModel(String model) {
        this.model = model;
    }
    
    public Integer getYear() {
        return year;
    }
    
    public void setYear(Integer year) {
        this.year = year;
    }
    
    public String getType() {
        return type;
    }
    
    public void setType(String type) {
        this.type = type;
    }
    
    public String getTransmission() {
        return transmission;
    }
    
    public void setTransmission(String transmission) {
        this.transmission = transmission;
    }
    
    public String getFuelType() {
        return fuelType;
    }
    
    public void setFuelType(String fuelType) {
        this.fuelType = fuelType;
    }
    
    public Integer getSeats() {
        return seats;
    }
    
    public void setSeats(Integer seats) {
        this.seats = seats;
    }
    
    public BigDecimal getPricePerDay() {
        return pricePerDay;
    }
    
    public void setPricePerDay(BigDecimal pricePerDay) {
        this.pricePerDay = pricePerDay;
    }
    
    public String getImage() {
        return image;
    }
    
    public void setImage(String image) {
        this.image = image;
    }
    
    public List<String> getFeatures() {
        return features;
    }
    
    public void setFeatures(List<String> features) {
        this.features = features;
    }
    
    public Boolean getAvailable() {
        return available;
    }
    
    public void setAvailable(Boolean available) {
        this.available = available;
    }
    
    public BigDecimal getRating() {
        return rating;
    }
    
    public void setRating(BigDecimal rating) {
        this.rating = rating;
    }
    
    public Integer getReviews() {
        return reviews;
    }
    
    public void setReviews(Integer reviews) {
        this.reviews = reviews;
    }
}
