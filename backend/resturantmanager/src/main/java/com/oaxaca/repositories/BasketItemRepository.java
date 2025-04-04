package com.oaxaca.repositories;

import com.oaxaca.models.BasketItem;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

/**
 * Repository interface for performing CRUD operations on BasketItem entities.
 * This interface extends JpaRepository, which provides standard JPA operations.
 */
@Repository
public interface BasketItemRepository extends JpaRepository<BasketItem, Integer> {

    /**
     * Fetches a list of basket items associated with a specific order.
     * This method uses a custom JPQL query to join the BasketItem with MenuItem and fetch all items for a given order.
     *
     * @param orderId the ID of the order for which to fetch basket items.
     * @return a list of BasketItem objects associated with the provided order ID.
     */
    @Query("SELECT bi FROM BasketItem bi JOIN FETCH bi.menuItem WHERE bi.order.orderId = :orderId")
    List<BasketItem> findByOrderId(@Param("orderId") Long orderId);

    /**
     * Fetches a specific basket item based on order ID and menu item ID.
     * This method uses a custom JPQL query to retrieve a single BasketItem for a given order and menu item.
     *
     * @param orderId the ID of the order.
     * @param menuItemId the ID of the menu item.
     * @return a BasketItem object that matches the provided order and menu item IDs.
     */
    @Query("SELECT bi FROM BasketItem bi WHERE bi.order.orderId = :orderId AND bi.menuItem.menuID = :menuItemId")
    BasketItem findByOrderIdAndMenuItemId(@Param("orderId") Long orderId, @Param("menuItemId") int menuItemId);
}