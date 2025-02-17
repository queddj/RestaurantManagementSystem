package com.oaxaca.services;

import com.oaxaca.models.Basket;
import com.oaxaca.models.BasketItem;
import com.oaxaca.models.MenuItem;
import com.oaxaca.repositories.BasketItemRepository;
import com.oaxaca.repositories.BasketRepository;
import com.oaxaca.repositories.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class BasketService {

  @Autowired
  private BasketRepository basketRepository;

  @Autowired
  private BasketItemRepository basketItemRepository;

  @Autowired
  private MenuItemRepository menuItemRepository;

  public Basket getBasketByUserId(int userId) {
    return basketRepository.findByUserId(userId);
  }


  public Basket addItemToBasket(int userId, int menuItemId, int quantity) {
    System.out.println(
        "Received userId: " + userId + ", menuItemId: " + menuItemId + ", quantity: " + quantity);

    Basket basket = basketRepository.findByUserId(userId);

    if (basket == null) {
      basket = new Basket();
      basket.setUserId(userId);
      basket = basketRepository.save(basket);
      System.out.println("Created new basket for userId: " + userId);
    }

    MenuItem menuItem = menuItemRepository.findById(menuItemId)
        .orElseThrow(() -> new RuntimeException("Menu item not found"));

    BasketItem basketItem = new BasketItem();
    basketItem.setBasket(basket);
    basketItem.setMenuItem(menuItem);
    basketItem.setQuantity(quantity);

    basketItemRepository.save(basketItem); // ✅ Save the new item

    // 🔥 Force refresh the basket with updated items
    basket = basketRepository.findByUserId(userId);

    return basket;
  }



  public void removeItemFromBasket(int basketItemId) {
    basketItemRepository.deleteById(basketItemId);
  }

  public void clearBasket(int userId) {
    Basket basket = basketRepository.findByUserId(userId);
    if (basket != null) {
      basketItemRepository.deleteAll(basket.getBasketItems());
      basketRepository.delete(basket);
    }
  }

}
