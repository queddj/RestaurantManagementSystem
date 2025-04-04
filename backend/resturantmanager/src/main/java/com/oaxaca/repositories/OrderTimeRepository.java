package com.oaxaca.repositories;

import com.oaxaca.models.OrderTime;
import com.oaxaca.models.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

/**
 * Repository interface for performing CRUD operations on OrderTime entities.
 * This interface extends JpaRepository, which provides standard JPA operations for the OrderTime entity.
 * Additionally, it includes a custom query method for finding an OrderTime by the associated Order.
 */
@Repository
public interface OrderTimeRepository extends JpaRepository<OrderTime, Long> {

    /**
     * Finds the OrderTime entity associated with a specific Order.
     * 
     * @param order the order whose associated OrderTime is to be found
     * @return an Optional containing the OrderTime entity, if present
     */
    Optional<OrderTime> findByOrder(Order order);
}