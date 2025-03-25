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

  @ManyToOne(fetch = FetchType.EAGER)
  @JoinColumn(name = "menu_item_id", nullable = false)
  private MenuItem menuItem;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "basket_id", referencedColumnName = "orderid", nullable = false)
  private Order order;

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

  public Order getOrder() {
    return order;
  }

  public void setOrder(Order order) {
    this.order = order;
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
