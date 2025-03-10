package com.oaxaca.controllers;

import com.oaxaca.models.Order;
import com.oaxaca.models.OrderTime;
import com.oaxaca.repositories.OrderRepository;
import com.oaxaca.services.OrderTimeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/order-times")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderTimeController {

    @Autowired
    private OrderTimeService orderTimeService;

    @Autowired
    private OrderRepository orderRepository;

    // Get OrderTime for a given order ID
    @GetMapping("/{orderId}")
    public ResponseEntity<OrderTime> getOrderTime(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId).orElse(null);
        if(order == null){
            return ResponseEntity.notFound().build();
        }
        OrderTime orderTime = orderTimeService.findByOrder(order);
        if(orderTime == null){
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(orderTime);
    }

    // Endpoint to update the confirmed time (first confirmation by either party)
    @PutMapping("/confirmed/{orderId}")
    public ResponseEntity<OrderTime> updateOrderConfirmedTime(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId).orElse(null);
        if(order == null){
            return ResponseEntity.notFound().build();
        }
        OrderTime updated = orderTimeService.updateOrderConfirmedTime(order);
        return ResponseEntity.ok(updated);
    }

    // Endpoint to update the in-progress time (both parties confirmed)
    @PutMapping("/in-progress/{orderId}")
    public ResponseEntity<OrderTime> updateOrderInProgressTime(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId).orElse(null);
        if(order == null){
            return ResponseEntity.notFound().build();
        }
        OrderTime updated = orderTimeService.updateOrderInProgressTime(order);
        return ResponseEntity.ok(updated);
    }

    // Endpoint to update the delivered time (order delivered by waiter)
    @PutMapping("/delivered/{orderId}")
    public ResponseEntity<OrderTime> updateOrderDeliveredTime(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId).orElse(null);
        if(order == null){
            return ResponseEntity.notFound().build();
        }
        OrderTime updated = orderTimeService.updateOrderDeliveredTime(order);
        return ResponseEntity.ok(updated);
    }
}
