package com.oaxaca.controllers;

import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpSession;

/**
 * REST controller for managing baskets.
 */
@RestController
@RequestMapping("/api/basket")
@CrossOrigin(origins = "http://localhost:3000")
public class BasketController {

  /**
   * Since unconfirmed basket data is maintained on the client, 
   * this endpoint simply returns an empty JSON object.
   */
  @GetMapping("/{userId}")
  public ResponseEntity<?> getUserBasket(@PathVariable int userId) {
    // Return an empty object or a default DTO since basket items are stored locally.
    return ResponseEntity.ok(new Object());
  }

  /**
   * This endpoint is for adding an item to the basket.
   */
  @PostMapping("/add")
  public ResponseEntity<?> addItemToBasket(@RequestBody Map<String, Object> request) {
    // Validate that the required fields exist.
    if (request == null || request.isEmpty() ||
        !request.containsKey("userId") || !request.containsKey("menuItemId") ||
        !request.containsKey("quantity")) {
      return ResponseEntity.badRequest().body("{\"error\": \"Missing required fields\"}");
    }

    return ResponseEntity.ok("{\"message\": \"Item added to local basket\"}");
  }

  /**
   * Confirm order endpoint.
   */
  @PostMapping("/confirm")
  public ResponseEntity<?> confirmOrder(@RequestBody Map<String, Object> request) {
    // For example, you could simply return a success message
    // or delegate to the OrderController (if desired).
    return ResponseEntity.ok("{\"message\": \"Order confirmed. Please check your dashboard for order details.\"}");
  }

  /**
   * Remove a specific basket item.
   */
  @DeleteMapping("/remove/{basketItemId}")
  public ResponseEntity<?> removeItem(@PathVariable int basketItemId) {
    return ResponseEntity.ok("{\"message\": \"Item removed from local basket\"}");
  }

  /**
   * Clear basket.
   */
  @DeleteMapping("/clear/{userId}")
  public ResponseEntity<?> clearBasket(@PathVariable int userId, HttpSession session) {
    session.removeAttribute("basket"); // If you store it in session, clear it.
    return ResponseEntity.ok("{\"message\": \"Basket cleared\"}");
  }
}
