package com.oaxaca.services;

import com.oaxaca.models.Order;
import com.oaxaca.models.OrderStatus;
import com.oaxaca.repositories.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    // Create a new order (no user/kitchen staff required currently)
    public Order createNewOrder() {
        try {
            Order order = new Order();
            order.setStatus(OrderStatus.PENDING);
            order.setCreatedAt(LocalDateTime.now());
            
            // Debug: Print order details before saving
            System.out.println("Creating order: " + order);
            
            Order savedOrder = orderRepository.save(order);
            
            // Debug: Confirm save succeeded
            System.out.println("Saved order ID: " + savedOrder.getOrderId());
            return savedOrder;
        } catch (Exception e) {
            // Log the exact error
            e.printStackTrace();
            throw new RuntimeException("Failed to create order: " + e.getMessage());
        }
    }

    // Confirm order (update status)
    public void confirmOrder(Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(OrderStatus.CONFIRMED);
        orderRepository.save(order);
    }
}