package com.oaxaca.controllers;

import com.oaxaca.models.OrderItem;
import com.oaxaca.repositories.OrderItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST controller that handles requests related to order items.
 * Provides endpoints for retrieving order items associated with a specific order.
 */
@RestController
@RequestMapping("/api/order-items")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderItemController {

    @Autowired
    private OrderItemRepository orderItemRepository;

    /**
     * Retrieves all order items associated with a given order ID.
     * 
     * @param orderId id of the order whose items are to be retrieved
     * @return a ResponseEntity containing a list of OrderItem objects associated with the specified order ID
     */
    @GetMapping("/{orderId}")
    public ResponseEntity<List<OrderItem>> getOrderItemsByOrderId(@PathVariable Long orderId) {
        List<OrderItem> items = orderItemRepository.findByOrderOrderId(orderId);
        return ResponseEntity.ok(items);
    }
}