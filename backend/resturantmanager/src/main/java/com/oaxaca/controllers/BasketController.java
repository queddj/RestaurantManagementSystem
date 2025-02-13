package com.oaxaca.controllers;

import com.oaxaca.models.Basket;
import com.oaxaca.services.BasketService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/basket")
@CrossOrigin(origins = "http://localhost:3000")
public class BasketController {

  @Autowired
  private BasketService basketService;

  @GetMapping("/{userId}")
  public Basket getUserBasket(@PathVariable int userId) {
    return basketService.getBasketByUserId(userId);
  }

  @PostMapping("/add")
  public Basket addItemToBasket(@RequestParam int userId, @RequestParam int menuItemId,
      @RequestParam int quantity) {
    return basketService.addItemToBasket(userId, menuItemId, quantity);
  }

  @DeleteMapping("/remove/{basketItemId}")
  public void removeItem(@PathVariable int basketItemId) {
    basketService.removeItemFromBasket(basketItemId);
  }

  @DeleteMapping("/clear/{userId}")
  public void clearBasket(@PathVariable int userId) {
    basketService.clearBasket(userId);
  }
}
