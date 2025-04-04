package com.oaxaca.repositories;

import com.oaxaca.models.Order;
import com.oaxaca.models.OrderStatus;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for performing CRUD operations on Order entities.
 * This interface extends JpaRepository, which provides standard JPA operations for the Order entity.
 * Additionally, it includes custom query methods for fetching orders by their status and user ID.
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {

    /**
     * Finds all orders with a specific status.
     * 
     * @param status the status of the orders to find
     * @return a list of Order entities with the given status
     */
    List<Order> findByStatus(OrderStatus status);

    /**
     * Finds all orders placed by a specific user, identified by their user ID.
     * 
     * @param id the ID of the user whose orders are to be fetched
     * @return a list of Order entities placed by the user with the given ID
     */
    List<Order> findByUser_Id(Long id);
    
    /**
     * Finds all orders assigned to a specific waiter
     * 
     * @param waiterId The ID of the waiter serving the orders
     * @return List of orders associated with the waiter
     */
    List<Order> findByWaiter_Id(Long waiterId); // Already exists in your file
}