package com.oaxaca.services;

import com.oaxaca.models.OrderTime;
import com.oaxaca.models.Order;
import com.oaxaca.repositories.OrderTimeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

/**
 * Service class that handles business logic related to order times.
 * Provides methods for creating and updating OrderTime records, as well as retrieving OrderTime information.
 */
@Service
public class OrderTimeService {

    @Autowired
    private OrderTimeRepository orderTimeRepository;

    /**
     * Creates an OrderTime record when an order is placed.
     * The record stores the time when the order is placed.
     *
     * @param order the Order object associated with the OrderTime
     * @return the created and saved OrderTime object
     */
    public OrderTime createOrderTime(Order order) {
        OrderTime orderTime = new OrderTime();
        orderTime.setOrder(order);
        orderTime.setOrderPlacedTime(LocalDateTime.now());
        return orderTimeRepository.save(orderTime);
    }

    /**
     * Updates the timestamp for the first confirmation of an order.
     * This method sets the time when the order was confirmed if it has not been set already.
     *
     * @param order the Order object for which the confirmation time will be updated
     * @return the updated OrderTime object
     * @throws RuntimeException if the OrderTime record is not found for the specified order
     */
    public OrderTime updateOrderConfirmedTime(Order order) {
        OrderTime orderTime = orderTimeRepository.findByOrder(order)
            .orElseThrow(() -> new RuntimeException("OrderTime not found for order ID: " + order.getOrderId()));
        
        // Only set if not already set (first confirmation)
        if(orderTime.getOrderConfirmedTime() == null) {
            orderTime.setOrderConfirmedTime(LocalDateTime.now());
        }
        return orderTimeRepository.save(orderTime);
    }

    /**
     * Updates the timestamp when an order is marked as in-progress.
     * This method records the time when the order starts being processed.
     *
     * @param order the Order object for which the in-progress time will be updated
     * @return the updated OrderTime object
     * @throws RuntimeException if the OrderTime record is not found for the specified order
     */
    public OrderTime updateOrderInProgressTime(Order order) {
        OrderTime orderTime = orderTimeRepository.findByOrder(order)
            .orElseThrow(() -> new RuntimeException("OrderTime not found for order ID: " + order.getOrderId()));
        
        orderTime.setOrderInProgressTime(LocalDateTime.now());
        return orderTimeRepository.save(orderTime);
    }

    /**
     * Updates the timestamp when an order is delivered.
     * This method records the time when the order is successfully delivered.
     *
     * @param order the Order object for which the delivered time will be updated
     * @return the updated OrderTime object
     * @throws RuntimeException if the OrderTime record is not found for the specified order
     */
    public OrderTime updateOrderDeliveredTime(Order order) {
        OrderTime orderTime = orderTimeRepository.findByOrder(order)
            .orElseThrow(() -> new RuntimeException("OrderTime not found for order ID: " + order.getOrderId()));
        
        orderTime.setOrderDeliveredTime(LocalDateTime.now());
        return orderTimeRepository.save(orderTime);
    }

    /**
     * Retrieves the OrderTime record for a specific order.
     *
     * @param order the Order object for which the OrderTime record is to be retrieved
     * @return the OrderTime record associated with the specified order
     * @throws RuntimeException if the OrderTime record is not found for the specified order
     */
    public OrderTime findByOrder(Order order) {
        return orderTimeRepository.findByOrder(order)
            .orElseThrow(() -> new RuntimeException("OrderTime not found for order ID: " + order.getOrderId()));
    }

    /**
     * Fetches all OrderTime records from the database.
     *
     * @return a list of all OrderTime records
     */
    public List<OrderTime> getAllOrderTimes() {
        return orderTimeRepository.findAll();
    }
}