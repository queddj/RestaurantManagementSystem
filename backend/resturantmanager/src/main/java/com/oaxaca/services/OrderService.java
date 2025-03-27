package com.oaxaca.services;

import com.oaxaca.models.Order;
import com.oaxaca.models.OrderStatus;
import com.oaxaca.models.OrderTime;
import com.oaxaca.repositories.OrderRepository;
import com.oaxaca.repositories.OrderTimeRepository;
import com.oaxaca.repositories.RegisteredUserRepository;
import com.oaxaca.models.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private OrderTimeService orderTimeService;

    @Autowired
    private RegisteredUserRepository registeredUserRepository;

    // Create a new order (no user/kitchen staff required currently)
    @Transactional
    public Order createNewOrder(Long waiterId) {
        RegisteredUser waiter = registeredUserRepository.findById(waiterId)
        .orElseThrow(() -> new RuntimeException("Waiter not found!"));

        Order order = new Order();
        order.setStatus(OrderStatus.PENDING);
        order.setWaiter(waiter);
        
        Order savedOrder = orderRepository.save(order);
        
        // Create and link OrderTime (critical for order_times table)
        OrderTime orderTime = orderTimeService.createOrderTime(savedOrder);
        savedOrder.setOrderTime(orderTime);
        return orderRepository.save(savedOrder);
    }

    // Confirm order (update status)
    public void confirmOrder(Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(OrderStatus.CONFIRMED);
        orderRepository.save(order);
    }
    
    // Gets the order by status
    public List<Order> getOrdersByStatus(OrderStatus status){
    	return orderRepository.findByStatus(status);
    }

    // Gets the order for a specific user
    public List<Order> getOrdersByUserId(Long userId) {
    	return orderRepository.findByUser_Id(userId);
    }
    
    // Gets the status of a specific order
    public OrderStatus getOrderStatus(Long orderId) {
        return orderRepository.findById(orderId)
            .map(Order::getStatus)
            .orElseThrow(() -> new RuntimeException("Order not found"));
    }
}
