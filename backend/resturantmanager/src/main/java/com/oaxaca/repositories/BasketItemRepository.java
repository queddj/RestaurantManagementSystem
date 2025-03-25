package com.oaxaca.repositories;

import com.oaxaca.models.BasketItem;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface BasketItemRepository extends JpaRepository<BasketItem, Integer> {

	// Query to fetch basket items for a given order
	@Query("SELECT bi FROM BasketItem bi JOIN FETCH bi.menuItem WHERE bi.order.orderId = :orderId")
	List<BasketItem> findByOrderId(@Param("orderId") Long orderId);

	// Query to fetch a specific basket item for an order and menu item
	@Query("SELECT bi FROM BasketItem bi WHERE bi.order.orderId = :orderId AND bi.menuItem.menuID = :menuItemId")
	BasketItem findByOrderIdAndMenuItemId(@Param("orderId") Long orderId, @Param("menuItemId") int menuItemId);
}
