package com.oaxaca.controllers;

import com.oaxaca.models.*;
import com.oaxaca.repositories.OrderRepository;
import com.oaxaca.repositories.OrderItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    // Create empty order
    @PostMapping
    public ResponseEntity<Long> createOrder() {
        Order order = new Order();
        order.setStatus(OrderStatus.PENDING);
        order.setCreatedAt(LocalDateTime.now());
        
        // Hardcoding a default user with ID 1 for testing
        User defaultUser = new User(1, "Test User");
        order.setUser(defaultUser);

        Order savedOrder = orderRepository.save(order);
        return ResponseEntity.ok(savedOrder.getOrderId());
    }


    // Add items to order
    @PostMapping("/{orderId}/items")
    public ResponseEntity<String> addItemsToOrder(
        @PathVariable Long orderId,
        @RequestBody List<OrderItemRequest> items
    ) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));

        for (OrderItemRequest request : items) {
            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setMenuId(request.getMenuId());
            item.setQuantity(request.getQuantity());
            orderItemRepository.save(item);
        }

        return ResponseEntity.ok("Items added to order");
    }

    // Confirm order
    @PutMapping("/confirm/{orderId}")
    public ResponseEntity<String> confirmOrder(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        
        order.setStatus(OrderStatus.CONFIRMED);
        orderRepository.save(order);
        return ResponseEntity.ok("Order confirmed");
    }

    // Request DTO for order items
    public static class OrderItemRequest {
        private int menuId;
        private int quantity;
        // Getters and setters
        public int getMenuId() { return menuId; }
        public void setMenuId(int menuId) { this.menuId = menuId; }
        public int getQuantity() { return quantity; }
        public void setQuantity(int quantity) { this.quantity = quantity; }
    }
}