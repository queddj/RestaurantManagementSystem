package com.oaxaca.repositories;

import com.oaxaca.models.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repository interface for performing CRUD operations on OrderItem entities.
 * This interface extends JpaRepository, providing standard JPA operations for the OrderItem entity.
 * Additionally, it includes custom query methods to retrieve and delete order items by order ID.
 */
@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    /**
     * Finds all OrderItem entities associated with a specific order ID.
     * 
     * @param orderId the ID of the order to find order items for
     * @return a list of OrderItem entities associated with the given order ID
     */
    List<OrderItem> findByOrderOrderId(Long orderId);

    /**
     * Deletes all OrderItem entities associated with a specific order ID.
     * 
     * @param orderId the ID of the order whose associated order items are to be deleted
     */
    void deleteByOrderOrderId(Long orderId);
}