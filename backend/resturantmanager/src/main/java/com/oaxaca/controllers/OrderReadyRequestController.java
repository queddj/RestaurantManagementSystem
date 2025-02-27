package com.oaxaca.controllers;

import com.oaxaca.models.OrderReadyRequest;
import com.oaxaca.services.OrderReadyRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@RestController
@RequestMapping("/api/order-ready")
@CrossOrigin(origins = "http://localhost:3000") // Allow frontend access
public class OrderReadyRequestController {
    @Autowired
    private OrderReadyRequestService orderReadyRequestService;

    // Kitchen staff marks an order as ready
    @PostMapping("/mark")
    public OrderReadyRequest markOrderAsReady(@RequestBody OrderReadyRequest request) {
        return orderReadyRequestService.markOrderAsReady(request.getOrderId(), request.getUserId());
    }

    // Waiter fetches all active ready orders
    @GetMapping("/active")
    public List<OrderReadyRequest> getReadyOrders() {
        return orderReadyRequestService.getReadyOrders();
    }

    // Waiter clears the request after picking up the order
    @DeleteMapping("/clear/{id}")
    public void clearReadyOrder(@PathVariable Long id) {
        orderReadyRequestService.clearReadyOrder(id);
    }
}