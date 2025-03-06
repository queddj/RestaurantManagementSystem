package com.oaxaca.services;

import com.oaxaca.repositories.OrderTimeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;

@Service
public class OrderTimeService {

    @Autowired
    public OrderTimeRepository orderTimeRepository;

    private static final long maxOrderTime = 30; //placeholder time for order (may vary per item)

    public boolean isMaxOrderTimeExceeded(LocalDateTime orderPlacedTime) {
        LocalDateTime currentTime = LocalDateTime.now();
        long elapsedTime = ChronoUnit.SECONDS.between(orderPlacedTime, currentTime);
        return elapsedTime > maxOrderTime;
    }

    //Used for waiters to check status of order times
    public String getOrderStatusMessage(LocalDateTime orderPlacedTime) {
        if (isMaxOrderTimeExceeded(orderPlacedTime)) {
            long elapsedMinutes = ChronoUnit.MINUTES.between(orderPlacedTime, LocalDateTime.now());
            return "Order is over the allowed time limit. Elapsed time: " + elapsedMinutes + " minutes.";
        } else {
            long remainingMinutes = maxOrderTime - ChronoUnit.MINUTES.between(orderPlacedTime, LocalDateTime.now());
            return "Order is within time limit. Time remaining: " + remainingMinutes + " minutes.";
        }
    }

}
