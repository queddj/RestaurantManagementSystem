package com.oaxaca.repositories;

import com.oaxaca.models.WaiterRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repository interface for performing CRUD operations on WaiterRequest entities.
 * This interface extends JpaRepository, which provides standard JPA operations for the WaiterRequest entity.
 * Additionally, it includes custom query methods for finding active waiter requests, 
 * finding active waiter requests by order ID, and deleting requests by order ID.
 */
@Repository
public interface WaiterRequestRepository extends JpaRepository<WaiterRequest, Long> {

    /**
     * Finds all active WaiterRequest entities.
     * 
     * @return a list of active WaiterRequest entities
     */
    List<WaiterRequest> findByActiveTrue();

    /**
     * Finds active WaiterRequest entities by their order ID.
     * 
     * @param orderId the order ID to filter the waiter requests
     * @return a list of active WaiterRequest entities associated with the given order ID
     */
    List<WaiterRequest> findByOrderIdAndActiveTrue(Long orderId);

    /**
     * Deletes all WaiterRequest entities associated with a given order ID.
     * 
     * @param orderId the order ID whose associated WaiterRequest entities are to be deleted
     */
    void deleteByOrderId(Long orderId);
}