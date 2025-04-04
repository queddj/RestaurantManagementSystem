package com.oaxaca.services;

import com.oaxaca.models.OrderItem;
import com.oaxaca.repositories.OrderItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.List;
import java.util.Optional;

/**
 * Service class that handles business logic related to order items.
 * Provides methods to save, retrieve, check existence, and delete order items.
 */
@Service
public class OrderItemService {

    private static final Logger logger = LoggerFactory.getLogger(OrderItemService.class);

    @Autowired
    private OrderItemRepository orderItemRepository;

    /**
     * Saves a single order item to the database.
     * Logs the order item details and its ID after successful saving.
     *
     * @param orderItem the order item to be saved
     * @return the saved order item
     */
    public OrderItem saveOrderItem(OrderItem orderItem) {
        logger.info("Saving OrderItem: {}", orderItem);
        OrderItem savedItem = orderItemRepository.save(orderItem);
        logger.info("Saved OrderItem ID: {}", savedItem.getId());
        return savedItem;
    }

    /**
     * Saves a list of order items (typically when creating an order).
     * Logs the number of items being saved.
     *
     * @param orderItems the list of order items to be saved
     * @return the list of saved order items
     */
    public List<OrderItem> saveAllOrderItems(List<OrderItem> orderItems) {
        logger.info("Saving {} order items...", orderItems.size());
        List<OrderItem> savedItems = orderItemRepository.saveAll(orderItems);
        logger.info("Successfully saved all order items.");
        return savedItems;
    }

    /**
     * Retrieves all order items from the database.
     *
     * @return a list of all order items
     */
    public List<OrderItem> getAllOrderItems() {
        return orderItemRepository.findAll();
    }

    /**
     * Checks if an order item with a specific ID exists.
     *
     * @param id the ID of the order item to check
     * @return an Optional containing the order item if it exists, otherwise empty
     */
    public Optional<OrderItem> isOrderItemAvailable(Long id) {
        return orderItemRepository.findById(id);
    }

    /**
     * Deletes an order item with the specified ID from the database.
     *
     * @param id the ID of the order item to delete
     */
    public void deleteOrderItem(Long id) {
        orderItemRepository.deleteById(id);
    }
}