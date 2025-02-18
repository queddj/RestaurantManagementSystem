package com.oaxaca.controllers;

import com.oaxaca.models.Basket;
import com.oaxaca.repositories.BasketItemRepository;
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
import jakarta.servlet.http.HttpSession;
import java.util.logging.Logger;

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

      //logger.info("Parsed values - userId: " + userId + ", menuItemId: " + menuItemId + ", quantity: " + quantity); 

      Basket basket = basketService.addItemToBasket(userId, menuItemId, quantity);
      return ResponseEntity.ok(basket);
    } catch (Exception e) {
      return ResponseEntity.badRequest()
          .body("{\"error\": \"Invalid request: " + e.getMessage() + "\"}"); // ✅ Return valid JSON
    }
  }



  @DeleteMapping("/remove/{basketItemId}")
  public ResponseEntity<?> removeItem(@PathVariable int basketItemId, HttpSession session) {
    basketService.removeItemFromBasket(basketItemId);
    
    int userId = session.getAttribute("userId") != null ? (int) session.getAttribute("userId") : -1;
    if (userId == -1) {
      return ResponseEntity.badRequest().body("{\"error\": \"User ID not found in session\"}");
    }

    Basket updatedBasket = basketService.getBasketByUserId(userId); // Update after removal
    session.setAttribute("basket", updatedBasket); // Update session

    return ResponseEntity.ok(updatedBasket);
  }

  @DeleteMapping("/clear/{userId}")
  public void clearBasket(@PathVariable int userId, HttpSession session) {
    basketService.clearBasket(userId);
    session.removeAttribute("basket"); // Optionally clear session attribute
  }

}
