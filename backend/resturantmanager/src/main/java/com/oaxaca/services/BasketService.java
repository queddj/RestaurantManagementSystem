package com.oaxaca.services;

import com.oaxaca.models.MenuItem;
import com.oaxaca.models.Order;
import com.oaxaca.models.OrderItem;
import com.oaxaca.models.OrderStatus;
import com.oaxaca.models.User;
import com.oaxaca.repositories.MenuItemRepository;
import com.oaxaca.repositories.OrderItemRepository;
import com.oaxaca.repositories.OrderRepository;
import com.oaxaca.repositories.UserRepository;
import java.util.List;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class BasketService {

  @Autowired
  private OrderRepository orderRepository;

  @Autowired
  private OrderItemRepository orderItemRepository;

  @Autowired
  private MenuItemRepository menuItemRepository;

  @Autowired
  private UserRepository userRepository;

  /**
   * When an order is confirmed, this method creates a new Order and persists each basket item
   * (sent from the frontend) as an OrderItem associated with that Order.
   * The unconfirmed basket is stored locally on the client and is not saved in the backend.
   *
   * @param userId the ID of the user confirming the order
   * @param basketItemsData a list of maps where each map contains keys "id" (menuItem ID) and "quantity"
   * @return the saved Order containing the persisted order items
   */
  @Transactional
  public Order confirmOrder(int userId, List<Map<String, Object>> basketItemsData) {
    // Look up the user who is confirming the order.
    User user = userRepository.findById((long) userId)
        .orElseThrow(() -> new RuntimeException("User not found: " + userId));
    
    // Create a new order for the user.
    Order order = new Order();
    order.setUser(user);
    order.setStatus(OrderStatus.PENDING);  // or your initial status for a new order
    Order savedOrder = orderRepository.save(order);

    // For each basket item (sent from the frontend), create and persist an OrderItem.
    for (Map<String, Object> itemData : basketItemsData) {
      int menuItemId = (int) itemData.get("id");
      int quantity = (int) itemData.get("quantity");

      MenuItem menuItem = menuItemRepository.findById(menuItemId)
          .orElseThrow(() -> new RuntimeException("Menu item not found: " + menuItemId));

      OrderItem orderItem = new OrderItem();
      orderItem.setOrder(savedOrder);
      orderItem.setMenuItem(menuItem);
      orderItem.setQuantity(quantity);
      orderItemRepository.save(orderItem);
    }

    return savedOrder;
  }

  /**
   * Removes a specific order item from the database.
   */
  public void removeItemFromBasket(Long orderItemId) {
	  orderItemRepository.deleteById(orderItemId);
	}
  
  /**
   * Clears the confirmed order for a user.
   */
  @Transactional
  public void clearOrder(int userId) {
  }
}
