package com.carrental.repository;

import com.carrental.entity.Booking;
import com.carrental.entity.User;
import com.carrental.entity.Car;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    
    List<Booking> findByUser(User user);
    
    List<Booking> findByCar(Car car);
    
    @Query("SELECT b FROM Booking b WHERE b.car = :car AND " +
           "((b.startDate <= :endDate AND b.endDate >= :startDate) OR " +
           "(b.startDate <= :startDate AND b.endDate >= :startDate) OR " +
           "(b.startDate <= :endDate AND b.endDate >= :endDate)) AND " +
           "b.status IN ('CONFIRMED', 'PENDING')")
    List<Booking> findConflictingBookings(@Param("car") Car car,
                                          @Param("startDate") LocalDate startDate,
                                          @Param("endDate") LocalDate endDate);
    
    @Query("SELECT b FROM Booking b WHERE b.user = :user ORDER BY b.createdAt DESC")
    List<Booking> findByUserOrderByCreatedAtDesc(@Param("user") User user);
    
    @Query("SELECT b FROM Booking b WHERE b.status = :status")
    List<Booking> findByStatus(@Param("status") Booking.BookingStatus status);
}
