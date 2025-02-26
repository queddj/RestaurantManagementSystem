package com.oaxaca.services;

import com.oaxaca.models.Basket;
import com.oaxaca.models.BasketItem;
import com.oaxaca.models.MenuItem;
import com.oaxaca.repositories.BasketItemRepository;
import com.oaxaca.repositories.BasketRepository;
import com.oaxaca.repositories.MenuItemRepository;
import java.util.List;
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

      for (BasketItem item : basketItems) {
        System.out.println("BasketItem ID: " + item.getId() + " - MenuItem ID: "
            + item.getMenuItem().getMenuID() + " - Name: " + item.getMenuItem().getName());
      }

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

    BasketItem existingItem = basketItemRepository.findByBasketIdAndMenuItemId(basket.getId(), menuItemId);

    if (existingItem != null) {
      existingItem.setQuantity(existingItem.getQuantity() + quantity);
      basketItemRepository.save(existingItem);
      System.out.println("Updated quantity for: " + menuItem.getName() + " | New Quantity: " + existingItem.getQuantity());
    } else {
      BasketItem newItem = new BasketItem();
      newItem.setBasket(basket);
      newItem.setMenuItem(menuItem);
      newItem.setQuantity(quantity);
      basketItemRepository.save(newItem);
      System.out.println("Added new item to basket: " + menuItem.getName());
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
