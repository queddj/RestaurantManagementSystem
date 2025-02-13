package com.oaxaca.controllers;

import com.oaxaca.models.Basket;
import com.oaxaca.services.BasketService;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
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
  public ResponseEntity<?> addItemToBasket(@RequestBody Map<String, Object> request) {
    try {
      int userId = (int) request.get("userId");
      int menuItemId = (int) request.get("menuItemId");
      int quantity = (int) request.get("quantity");

      Basket basket = basketService.addItemToBasket(userId, menuItemId, quantity);
      return ResponseEntity.ok(basket);
    } catch (Exception e) {
      return ResponseEntity.badRequest().body("Invalid request: " + e.getMessage());
    }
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
