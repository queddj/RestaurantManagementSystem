package com.oaxaca.controllers;

import com.oaxaca.models.Order;
import com.oaxaca.models.OrderTime;
import com.oaxaca.repositories.OrderRepository;
import com.oaxaca.services.OrderTimeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST controller for handling requests related to order times.
 * Provides endpoints to retrieve and update the various stages of an order's time tracking.
 */
@RestController
@RequestMapping("/api/order-times")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderTimeController {

    @Autowired
    private OrderTimeService orderTimeService;

    @Autowired
    private OrderRepository orderRepository;

    /**
     * Retrieves the OrderTime for a given order ID.
     *
     * @param orderId id of the order for which the OrderTime is to be retrieved
     * @return a ResponseEntity containing the OrderTime object associated with the specified order ID
     *         or a 404 Not Found if the order or its associated OrderTime is not found
     */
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

    /**
     * Updates the confirmed time for a given order.
     * This is the first confirmation time by either the waiter or kitchen staff.
     *
     * @param orderId id of the order whose confirmed time is to be updated
     * @return a ResponseEntity containing the updated OrderTime object
     *         or a 404 Not Found if the order is not found
     */
    @PutMapping("/confirmed/{orderId}")
    public ResponseEntity<OrderTime> updateOrderConfirmedTime(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId).orElse(null);
        if(order == null){
            return ResponseEntity.notFound().build();
        }
        OrderTime updated = orderTimeService.updateOrderConfirmedTime(order);
        return ResponseEntity.ok(updated);
    }

    /**
     * Updates the in-progress time for a given order.
     * This is the time when both the waiter and kitchen staff have confirmed the order.
     *
     * @param orderId id of the order whose in-progress time is to be updated
     * @return a ResponseEntity containing the updated OrderTime object
     *         or a 404 Not Found if the order is not found
     */
    @PutMapping("/in-progress/{orderId}")
    public ResponseEntity<OrderTime> updateOrderInProgressTime(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId).orElse(null);
        if(order == null){
            return ResponseEntity.notFound().build();
        }
        OrderTime updated = orderTimeService.updateOrderInProgressTime(order);
        return ResponseEntity.ok(updated);
    }

    /**
     * Updates the delivered time for a given order.
     * This is the time when the order has been delivered by the waiter.
     *
     * @param orderId id of the order whose delivered time is to be updated
     * @return a ResponseEntity containing the updated OrderTime object
     *         or a 404 Not Found if the order is not found
     */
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