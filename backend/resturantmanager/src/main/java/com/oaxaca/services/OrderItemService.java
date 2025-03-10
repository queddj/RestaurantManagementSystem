package com.oaxaca.services;

import com.oaxaca.models.OrderItem;
import com.oaxaca.repositories.OrderItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.List;
import java.util.Optional;

@Service
public class OrderItemService {

    private static final Logger logger = LoggerFactory.getLogger(OrderItemService.class);

    @Autowired
    private OrderItemRepository orderItemRepository;

    // Save a single OrderItem
    public OrderItem saveOrderItem(OrderItem orderItem) {
        logger.info("Saving OrderItem: {}", orderItem);
        OrderItem savedItem = orderItemRepository.save(orderItem);
        logger.info("Saved OrderItem ID: {}", savedItem.getId());
        return savedItem;
    }

    // Save a list of OrderItems (when creating an order)
    public List<OrderItem> saveAllOrderItems(List<OrderItem> orderItems) {
        logger.info("Saving {} order items...", orderItems.size());
        List<OrderItem> savedItems = orderItemRepository.saveAll(orderItems);
        logger.info("Successfully saved all order items.");
        return savedItems;
    }

    // Fetch all order items
    public List<OrderItem> getAllOrderItems() {
        return orderItemRepository.findAll();
    }

    // Check if an order item exists
    public Optional<OrderItem> isOrderItemAvailable(Long id) {
        return orderItemRepository.findById(id);
    }

    // Delete an order item
    public void deleteOrderItem(Long id) {
        orderItemRepository.deleteById(id);
    }
}
