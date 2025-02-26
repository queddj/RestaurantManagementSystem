package com.oaxaca.repositories;

import com.oaxaca.models.BasketItem;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface BasketItemRepository extends JpaRepository<BasketItem, Integer> {

  @Query("SELECT bi FROM BasketItem bi JOIN FETCH bi.menuItem WHERE bi.basket.id = :basketId")
  List<BasketItem> findByBasketId(@Param("basketId") int basketId);

  @Query("SELECT bi FROM BasketItem bi WHERE bi.basket.id = :basketId AND bi.menuItem.id = :menuItemId")
  BasketItem findByBasketIdAndMenuItemId(@Param("basketId") int basketId, @Param("menuItemId") int menuItemId);
}
