package com.oaxaca.services;

import com.oaxaca.models.Basket;
import com.oaxaca.models.BasketItem;
import com.oaxaca.models.MenuItem;
import com.oaxaca.repositories.BasketItemRepository;
import com.oaxaca.repositories.BasketRepository;
import com.oaxaca.repositories.MenuItemRepository;
import java.util.List;
import java.util.Map;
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
    Basket basket = basketRepository.findByUserId(userId);
    if (basket != null) {
      List<BasketItem> basketItems = basketItemRepository.findByBasketId(basket.getId());
      basket.setBasketItems(basketItems);
    }
    return basket;
  }

  public Basket addItemToBasket(int userId, int menuItemId, int quantity) {
    System.out.println("Received request: userId=" + userId + ", menuItemId=" + menuItemId + ", quantity=" + quantity);

    Basket basket = basketRepository.findByUserId(userId);
    if (basket == null) {
      basket = new Basket();
      basket.setUserId(userId);
      basket = basketRepository.save(basket);
    }

    MenuItem menuItem = menuItemRepository.findById(menuItemId)
        .orElseThrow(() -> new RuntimeException("Menu item not found: " + menuItemId));

    System.out.println("Fetched MenuItem: ID=" + menuItem.getMenuID() + ", Name=" + menuItem.getName());

    // Here we assume that each call to addItemToBasket now only updates local state
    // and does not immediately update the DB. (The original add logic is not used on confirm)

    // For immediate addition, you would update DB here.
    // But for deferred update, we skip DB update and let confirmOrder handle it.

    return basket;
  }

  // New method to confirm order and add basket items to the database
  public Basket confirmOrder(int userId, List<Map<String, Object>> basketItemsData) {
    Basket basket = basketRepository.findByUserId(userId);
    if (basket == null) {
      basket = new Basket();
      basket.setUserId(userId);
      basket = basketRepository.save(basket);
    }

    for (Map<String, Object> itemData : basketItemsData) {
      // Assuming the itemData contains keys "id" and "quantity"
      int menuItemId = (int) itemData.get("id");
      int quantity = (int) itemData.get("quantity");

      MenuItem menuItem = menuItemRepository.findById(menuItemId)
          .orElseThrow(() -> new RuntimeException("Menu item not found: " + menuItemId));

      // Check if the basket already contains this item
      BasketItem existingItem = basketItemRepository.findByBasketIdAndMenuItemId(basket.getId(), menuItemId);

      if (existingItem != null) {
        existingItem.setQuantity(existingItem.getQuantity() + quantity);
        basketItemRepository.save(existingItem);
      } else {
        BasketItem newItem = new BasketItem();
        newItem.setBasket(basket);
        newItem.setMenuItem(menuItem);
        newItem.setQuantity(quantity);
        basketItemRepository.save(newItem);
      }
    }

    basket.setBasketItems(basketItemRepository.findByBasketId(basket.getId()));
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
