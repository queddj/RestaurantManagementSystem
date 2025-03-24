package com.oaxaca.repositories;

import com.oaxaca.models.BasketItem;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface BasketItemRepository extends JpaRepository<BasketItem, Integer> {

  // Query to fetch basket items for a given order using the new orderId field
  @Query("SELECT bi FROM BasketItem bi JOIN FETCH bi.menuItem WHERE bi.orderId = :orderId")
  List<BasketItem> findByOrderId(@Param("orderId") Long orderId);

  // Query to fetch a specific basket item for an order and a given menu item id
  @Query("SELECT bi FROM BasketItem bi WHERE bi.orderId = :orderId AND bi.menuItem.menuID = :menuItemId")
  BasketItem findByOrderIdAndMenuItemId(@Param("orderId") Long orderId, @Param("menuItemId") int menuItemId);
}
