package com.oaxaca.models;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "basket_items")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class BasketItem {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private int id;

  @ManyToOne(fetch = FetchType.EAGER) // Ensure MenuItem is fully fetched
  @JoinColumn(name = "menu_item_id", nullable = false)
  private MenuItem menuItem;

  // Replace the Basket reference with a simple orderId field.
  @Column(name = "basket_id", nullable = false)
  private Long orderId;

  private int quantity;

  // Getters and Setters
  public int getId() {
    return id;
  }

  public void setId(int id) {
    this.id = id;
  }

  public MenuItem getMenuItem() {
    return menuItem;
  }

  public void setMenuItem(MenuItem menuItem) {
    this.menuItem = menuItem;
  }

  public Long getOrderId() {
    return orderId;
  }

  public void setOrderId(Long orderId) {
    this.orderId = orderId;
  }

  public int getQuantity() {
    return quantity;
  }

  public void setQuantity(int quantity) {
    this.quantity = quantity;
  }

  // Explicitly return the menu item name
  public String getName() {
    return menuItem != null ? menuItem.getName() : "Unknown Item";
  }

  public double getPrice() {
    return menuItem != null ? menuItem.getPrice() : 0.0;
  }
}
