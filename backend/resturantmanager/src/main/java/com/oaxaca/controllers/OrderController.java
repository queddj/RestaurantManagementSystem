package com.oaxaca.controllers;
import java.time.format.DateTimeFormatter;


import com.oaxaca.models.Order;
import com.oaxaca.services.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @GetMapping
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    @GetMapping("/{id}")
    public Optional<Order> getOrderById(@PathVariable Long id) {
        return orderService.getOrderById(id);
    }

    @PostMapping
    public Order addOrder(@RequestBody Order order) {
        return orderService.addOrder(order);
    }

    @PutMapping("/{id}")
    public Order updateOrder(@PathVariable Long id, @RequestBody Order updatedOrder) {
        return orderService.updateOrder(id, updatedOrder);
    }

    @DeleteMapping("/{id}")
    public void deleteOrder(@PathVariable Long id) {
        orderService.deleteOrder(id);
    }

    @PostMapping("/confirm/{orderId}")
     public ResponseEntity<String> confirmOrder(@PathVariable Long orderId) {
        try {
            boolean confirmed = orderService.verifyAndConfirmOrder(orderId);
            Optional<Order> orderOpt = orderService.getOrderById(orderId);

            if (confirmed) {
              Order order = orderOpt.get();
              String formattedTimestamp = order.getCreatedAt().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss"));
               return ResponseEntity.ok("Order #" + orderId + " confirmed. Stock updated. Timestamp: " + formattedTimestamp);
            } else {
               return ResponseEntity.badRequest().body("Not enough stock for #" + orderId + ".");
            }
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PatchMapping("/{orderId}/cancel")
    public ResponseEntity<Order> cancelOrder(@PathVariable Long orderId) {
        try {
            Order cancelledOrder = orderService.cancelOrder(orderId);
            return ResponseEntity.ok("Order #" + orderId + " has been Status: " + cancelledOrder.getStatus()cancelled");
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
}
