package com.oaxaca.services;

import com.oaxaca.models.Order;
import com.oaxaca.models.OrderStatus;
import com.oaxaca.models.OrderTime;
import com.oaxaca.repositories.OrderRepository;
import com.oaxaca.repositories.RegisteredUserRepository;
import com.oaxaca.repositories.UserRepository;
import com.oaxaca.models.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Service class that handles business logic related to orders.
 * Provides methods for creating, updating, retrieving, and managing orders and their statuses.
 */
@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;
    
    @Autowired
    private OrderTimeService orderTimeService;

    @Autowired
    private RegisteredUserRepository registeredUserRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * Creates a new order for a specific user and waiter.
     * The order is initially set to "PENDING" status.
     * An associated OrderTime is also created for the order.
     *
     * @param userId the ID of the user placing the order
     * @param waiterId the ID of the waiter handling the order
     * @return the created and saved Order object
     * @throws RuntimeException if the user or waiter is not found
     */
    @Transactional
    public Order createNewOrder(Long userId, Long waiterId) {
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found!"));

        RegisteredUser waiter = registeredUserRepository.findById(waiterId)
            .orElseThrow(() -> new RuntimeException("Waiter not found!"));

        Order order = new Order();
        order.setUser(user);
        order.setWaiter(waiter);
        order.setStatus(OrderStatus.PENDING);

        // Save the order and create an associated OrderTime record
        Order savedOrder = orderRepository.save(order);
        OrderTime orderTime = orderTimeService.createOrderTime(savedOrder);
        savedOrder.setOrderTime(orderTime);
        
        return orderRepository.save(savedOrder);
    }

    /**
     * Confirms an order by updating its status to "CONFIRMED".
     *
     * @param orderId the ID of the order to confirm
     * @throws RuntimeException if the order is not found
     */
    public void confirmOrder(Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        order.setStatus(OrderStatus.CONFIRMED);
        orderRepository.save(order);
    }

    /**
     * Retrieves all orders that have the specified status.
     *
     * @param status the status of the orders to retrieve
     * @return a list of orders that match the given status
     */
    public List<Order> getOrdersByStatus(OrderStatus status) {
        return orderRepository.findByStatus(status);
    }

    /**
     * Retrieves all orders associated with a specific user ID.
     *
     * @param userId the ID of the user whose orders are to be retrieved
     * @return a list of orders for the specified user
     */
    public List<Order> getOrdersByUserId(Long userId) {
        return orderRepository.findByUser_Id(userId);
    }

    /**
     * Retrieves the current status of a specific order.
     *
     * @param orderId the ID of the order whose status is to be retrieved
     * @return the status of the specified order
     * @throws RuntimeException if the order is not found
     */
    public OrderStatus getOrderStatus(Long orderId) {
        return orderRepository.findById(orderId)
            .map(Order::getStatus)
            .orElseThrow(() -> new RuntimeException("Order not found"));
    }
    
    /**
     * Retrieves all orders assigned to a specific waiter
     * 
     * @param waiterId The ID of the waiter from the frontend session
     * @return List of orders being handled by this waiter
     */
    public List<Order> getOrdersByWaiterId(Long waiterId) {
        return orderRepository.findByWaiter_Id(waiterId);
    }
}