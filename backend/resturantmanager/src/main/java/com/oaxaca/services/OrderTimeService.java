package com.oaxaca.services;

import com.oaxaca.models.OrderTime;
import com.oaxaca.models.Order;
import com.oaxaca.repositories.OrderTimeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderTimeService {

    @Autowired
    private OrderTimeRepository orderTimeRepository;

    // Create an OrderTime record when an order is placed
    public OrderTime createOrderTime(Order order) {
        OrderTime orderTime = new OrderTime();
        orderTime.setOrder(order);
        orderTime.setOrderPlacedTime(LocalDateTime.now());
        return orderTimeRepository.save(orderTime);
    }

    // Update the timestamp for first confirmation
    public OrderTime updateOrderConfirmedTime(Order order) {
        OrderTime orderTime = orderTimeRepository.findByOrder(order)
            .orElseThrow(() -> new RuntimeException("OrderTime not found for order ID: " + order.getOrderId()));
        
        // Only set if not already set (first confirmation)
        if(orderTime.getOrderConfirmedTime() == null) {
            orderTime.setOrderConfirmedTime(LocalDateTime.now());
        }
        return orderTimeRepository.save(orderTime);
    }

    // Update the in-progress timestamp
    public OrderTime updateOrderInProgressTime(Order order) {
        OrderTime orderTime = orderTimeRepository.findByOrder(order)
            .orElseThrow(() -> new RuntimeException("OrderTime not found for order ID: " + order.getOrderId()));
        
        orderTime.setOrderInProgressTime(LocalDateTime.now());
        return orderTimeRepository.save(orderTime);
    }

    // Update the delivered timestamp
    public OrderTime updateOrderDeliveredTime(Order order) {
        OrderTime orderTime = orderTimeRepository.findByOrder(order)
            .orElseThrow(() -> new RuntimeException("OrderTime not found for order ID: " + order.getOrderId()));
        
        orderTime.setOrderDeliveredTime(LocalDateTime.now());
        return orderTimeRepository.save(orderTime);
    }

    // Retrieve OrderTime record
    public OrderTime findByOrder(Order order) {
        return orderTimeRepository.findByOrder(order)
            .orElseThrow(() -> new RuntimeException("OrderTime not found for order ID: " + order.getOrderId()));
    }
    
 // Fetch all OrderTime records from the database
    public List<OrderTime> getAllOrderTimes() {
        return orderTimeRepository.findAll();
    }
    
}