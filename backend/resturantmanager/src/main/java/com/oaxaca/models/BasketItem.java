package com.oaxaca.models;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "basket_items")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"}) // Prevents serialization issues
public class BasketItem {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private int id;

  @ManyToOne(fetch = FetchType.EAGER) // 🔥 Ensure MenuItem is always fully fetched
  @JoinColumn(name = "menu_item_id", nullable = false)
  private MenuItem menuItem;

  @ManyToOne
  @JoinColumn(name = "basket_id", nullable = false)
  private Basket basket;

  private int quantity;

  public int getId() {
    return id;
  }

  public void setId(int id) {
    this.id = id;
  }

  public void setBasket(Basket basket) {
    this.basket = basket;
  }


  public MenuItem getMenuItem() {
    return menuItem;
  }

  public void setMenuItem(MenuItem menuItem) {
    this.menuItem = menuItem;
  }

  public int getQuantity() {
    return quantity;
  }

  public void setQuantity(int quantity) {
    this.quantity = quantity;
  }

  // ✅ Explicitly return the correct menuItem name
  public String getName() {
    return menuItem != null ? menuItem.getName() : "Unknown Item";
  }

  public double getPrice() {
    return menuItem != null ? menuItem.getPrice() : 0.0;
  }
}
