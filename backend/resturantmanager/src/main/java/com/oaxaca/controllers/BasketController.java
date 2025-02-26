package com.oaxaca.controllers;

import com.oaxaca.models.Basket;
import com.oaxaca.repositories.BasketItemRepository;
import com.oaxaca.services.BasketService;

import java.util.List;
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
import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/basket")
@CrossOrigin(origins = "http://localhost:3000")
public class BasketController {

  @Autowired
  private BasketService basketService;

  @Autowired
  private BasketItemRepository basketItemRepository;

  @GetMapping("/{userId}")
  public ResponseEntity<?> getUserBasket(@PathVariable int userId) {
    Basket basket = basketService.getBasketByUserId(userId);

    if (basket == null) {
      return ResponseEntity.ok(new Basket()); // ✅ Return an empty JSON object
    }

    basket.setBasketItems(basketItemRepository.findByBasketId(basket.getId()));


    return ResponseEntity.ok(basket);
  }

  @PostMapping("/add")
  public ResponseEntity<?> addItemToBasket(@RequestBody Map<String, Object> request) {
    if (request == null || request.isEmpty()) {
      return ResponseEntity.badRequest().body("{\"error\": \"Request body is empty\"}");
    }

    if (!request.containsKey("userId") || !request.containsKey("menuItemId")
        || !request.containsKey("quantity")) {
      return ResponseEntity.badRequest().body("{\"error\": \"Missing required fields\"}");
    }

    try {
      int userId = (int) request.get("userId");
      int menuItemId = (int) request.get("menuItemId");
      int quantity = (int) request.get("quantity");

      // logger.info("Parsed values - userId: " + userId + ", menuItemId: " + menuItemId + ",
      // quantity: " + quantity);

      Basket basket = basketService.addItemToBasket(userId, menuItemId, quantity);
      return ResponseEntity.ok(basket);
    } catch (Exception e) {
      return ResponseEntity.badRequest()
          .body("{\"error\": \"Invalid request: " + e.getMessage() + "\"}"); // ✅ Return valid JSON
    }
  }

  @PostMapping("/confirm")
  public ResponseEntity<?> confirmOrder(@RequestBody Map<String, Object> request) {
	System.out.println("Received confirm order request: " + request);
    if (!request.containsKey("userId") || !request.containsKey("basketItems")) {
      return ResponseEntity.badRequest().body("{\"error\": \"Missing required fields\"}");
    }

    int userId = (int) request.get("userId");
    List<Map<String, Object>> basketItemsData = (List<Map<String, Object>>) request.get("basketItems");

    Basket basket = basketService.confirmOrder(userId, basketItemsData);
    return ResponseEntity.ok(basket);
  }

  @DeleteMapping("/remove/{basketItemId}")
  public ResponseEntity<?> removeItem(@PathVariable int basketItemId) {
    basketService.removeItemFromBasket(basketItemId);
    return ResponseEntity.ok().body("{\"message\": \"Item removed successfully\"}");
  }


  @DeleteMapping("/clear/{userId}")
  public void clearBasket(@PathVariable int userId, HttpSession session) {
    basketService.clearBasket(userId);
    session.removeAttribute("basket"); // Optionally clear session attribute
  }

}
