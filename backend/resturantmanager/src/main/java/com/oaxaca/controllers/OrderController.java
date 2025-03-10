package com.oaxaca.controllers;

import com.oaxaca.models.*;
import com.oaxaca.repositories.OrderRepository;
import com.oaxaca.repositories.OrderItemRepository;
import com.oaxaca.repositories.UserRepository;
import com.oaxaca.services.OrderService;
import com.oaxaca.services.OrderTimeService;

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

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private OrderService orderService;
    
    @Autowired
    private OrderTimeService orderTimeService;

    // Create empty order
    @PostMapping
    public ResponseEntity<Long> createOrder() {
        // Create order via service layer (handles OrderTime creation)
        Order order = orderService.createNewOrder();

        User defaultUser = userRepository.findById((long) 1)
            .orElseThrow(() -> new RuntimeException("Default user with ID 1 not found"));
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

    // GET endpoint to fetch pending orders
    @GetMapping("/pending")
    public ResponseEntity<List<Order>> getPendingOrders() {
        List<Order> pendingOrders = orderRepository.findByStatus(OrderStatus.PENDING);
        return ResponseEntity.ok(pendingOrders);
    }

    // Endpoint for waiter confirmation
    @PutMapping("/confirm/waiter/{orderId}")
    public ResponseEntity<String> confirmOrderByWaiter(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setWaiterConfirmed(true);
        // If kitchen has confirmed, update status to IN_PROGRESS, otherwise CONFIRMED
        if (order.isKitchenConfirmed()) {
            order.setStatus(OrderStatus.IN_PROGRESS);
            orderTimeService.updateOrderInProgressTime(order); // Update in-progress time
        } else {
            order.setStatus(OrderStatus.CONFIRMED);
            orderTimeService.updateOrderConfirmedTime(order); // Update confirmed time
        }
        orderRepository.save(order);
        return ResponseEntity.ok("Order confirmed by waiter");
    }

    // Endpoint for kitchen confirmation
    @PutMapping("/confirm/kitchen/{orderId}")
    public ResponseEntity<String> confirmOrderByKitchen(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setKitchenConfirmed(true);
        // If waiter has confirmed, update status to IN_PROGRESS, otherwise CONFIRMED
        if (order.isWaiterConfirmed()) {
            order.setStatus(OrderStatus.IN_PROGRESS);
            orderTimeService.updateOrderInProgressTime(order);
        } else {
            order.setStatus(OrderStatus.CONFIRMED);
            orderTimeService.updateOrderConfirmedTime(order);
        }
        orderRepository.save(order);
        return ResponseEntity.ok("Order confirmed by kitchen staff");
    }

    // Endpoint for waiter to mark an IN_PROGRESS order as COMPLETE
    @PutMapping("/complete/{orderId}")
    public ResponseEntity<String> completeOrder(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));

        if (order.getStatus() == OrderStatus.IN_PROGRESS) {
            order.setStatus(OrderStatus.COMPLETED);
            orderTimeService.updateOrderDeliveredTime(order);
            orderRepository.save(order);
            return ResponseEntity.ok("Order marked as complete");
        } else {
            return ResponseEntity.badRequest().body("Order cannot be completed at this stage");
        }
    }
    
    // Endpoint to fetch all orders
    @GetMapping
    public ResponseEntity<List<Order>> getAllOrders() {
        List<Order> orders = orderRepository.findAll();
        return ResponseEntity.ok(orders);
    }

    // DTO for order items
    public static class OrderItemRequest {
        private int menuId;
        private int quantity;

        public int getMenuId() { return menuId; }
        public void setMenuId(int menuId) { this.menuId = menuId; }
        public int getQuantity() { return quantity; }
        public void setQuantity(int quantity) { this.quantity = quantity; }
    }
}
