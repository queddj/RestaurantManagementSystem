package com.oaxaca.models;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

/**
 * Represents an item in the customer's basket.
 * This entity is associated with both a menu item and an order, 
 * indicating which menu item is in the basket and how many of it have been added.
 */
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

  /**
   * Gets the unique identifier for the basket item.
   * 
   * @return the id of the basket item
   */
  public int getId() {
    return id;
  }

  /**
   * Sets the unique identifier for the basket item.
   * 
   * @param id the id of the basket item
   */
  public void setId(int id) {
    this.id = id;
  }

  /**
   * Gets the associated menu item for the basket item.
   * 
   * @return the menu item associated with the basket item
   */
  public MenuItem getMenuItem() {
    return menuItem;
  }

  /**
   * Sets the associated menu item for the basket item.
   * 
   * @param menuItem the menu item to associate with the basket item
   */
  public void setMenuItem(MenuItem menuItem) {
    this.menuItem = menuItem;
  }

  /**
   * Gets the order that this basket item belongs to.
   * 
   * @return the order that the basket item is part of
   */
  public Order getOrder() {
    return order;
  }

  /**
   * Sets the order that this basket item belongs to.
   * 
   * @param order the order to associate with the basket item
   */
  public void setOrder(Order order) {
    this.order = order;
  }

  /**
   * Gets the quantity of the menu item in the basket.
   * 
   * @return the quantity of the menu item
   */
  public int getQuantity() {
    return quantity;
  }

  /**
   * Sets the quantity of the menu item in the basket.
   * 
   * @param quantity the quantity of the menu item to set
   */
  public void setQuantity(int quantity) {
    this.quantity = quantity;
  }

  /**
   * Retrieves the name of the associated menu item.
   * 
   * @return the name of the menu item, or "Unknown Item" if not set
   */
  public String getName() {
    return menuItem != null ? menuItem.getName() : "Unknown Item";
  }

  /**
   * Retrieves the price of the associated menu item.
   * 
   * @return the price of the menu item, or 0.0 if not set
   */
  public double getPrice() {
    return menuItem != null ? menuItem.getPrice() : 0.0;
  }
}