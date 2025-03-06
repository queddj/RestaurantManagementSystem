package com.oaxaca.controllers;

import com.oaxaca.models.OrderTime;
import com.oaxaca.services.OrderTimeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/order-ready")
@CrossOrigin(origins = "http://localhost:3000")

public class OrderTimeController {

    @Autowired
    private OrderTimeService orderTimeService;

    @GetMapping("/check/{orderId}")
    public ResponseEntity<String> checkOrderStatus(@PathVariable Long orderId) {
        LocalDateTime orderPlacedTime = null;
                boolean isOverTime = orderTimeService.isMaxOrderTimeExceeded(orderPlacedTime);
        if (isOverTime) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Order " + orderId + " has exceeded the allowed time limit.");
        } else {
            return ResponseEntity.ok("Order " + orderId + " is within the allowed time limit.");
        }
    }
    
    @GetMapping("/status/{orderId}")
    public ResponseEntity<String> getOrderStatusMessage(@PathVariable Long orderId) {
        LocalDateTime orderPlacedTime = null;
        String statusMessage = orderTimeService.getOrderStatusMessage(orderPlacedTime);
        return ResponseEntity.ok(statusMessage);
    }

}