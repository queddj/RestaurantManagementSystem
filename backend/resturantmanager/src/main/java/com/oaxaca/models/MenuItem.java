package com.oaxaca.models;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

/**
 * Represents a menu item in the restaurant.
 * Each menu item has properties such as name, price, description, and various attributes related to its dietary restrictions.
 */
@Entity
@Table(name = "menu_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MenuItem {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private int menuID;

  private String name;
  private Float price;
  private boolean vegan;
  private boolean vegetarian;
  private boolean gluten;
  private String description;
  private int calories;
  private int stock;
  private String allergens;

  @ManyToOne
  @JoinColumn(name = "categoryID", nullable = false)
  private MenuCategory category;

  @ManyToOne
  @JoinColumn(name = "subcategoryID")
  private MenuSubCategory subcategory;

  /**
   * Gets the category of the menu item.
   * 
   * @return the category of the menu item
   */
  public MenuCategory getCategory() {
    return category;
  }

  /**
   * Sets the category of the menu item.
   * 
   * @param category the category to set for the menu item
   */
  public void setCategory(MenuCategory category) {
    this.category = category;
  }

  /**
   * Gets the subcategory of the menu item.
   * 
   * @return the subcategory of the menu item
   */
  public MenuSubCategory getSubcategory() {
    return subcategory;
  }

  /**
   * Gets the unique identifier (ID) of the menu item.
   * 
   * @return the ID of the menu item
   */
  public int getMenuID() {
    return menuID;
  }

  /**
   * Sets the unique identifier (ID) of the menu item.
   * 
   * @param menuID the ID to set for the menu item
   */
  public void setMenuID(int menuID) {
    this.menuID = menuID;
  }

  /**
   * Gets the name of the menu item.
   * 
   * @return the name of the menu item
   */
  public String getName() {
    return name;
  }

  /**
   * Sets the name of the menu item.
   * 
   * @param name the name to set for the menu item
   */
  public void setName(String name) {
    this.name = name;
  }

  /**
   * Gets the price of the menu item.
   * 
   * @return the price of the menu item
   */
  public Float getPrice() {
    return price;
  }

  /**
   * Sets the price of the menu item.
   * 
   * @param price the price to set for the menu item
   */
  public void setPrice(Float price) {
    this.price = price;
  }

  /**
   * Gets the calories of the menu item.
   * 
   * @return the calories of the menu item
   */
  public int getCalories() {
    return calories;
  }

  /**
   * Sets the calories of the menu item.
   * 
   * @param calories the calories to set for the menu item
   */
  public void setCalories(int calories) {
    this.calories = calories;
  }

  /**
   * Gets the stock quantity of the menu item.
   * 
   * @return the stock quantity of the menu item
   */
  public int getStock() {
    return stock;
  }

  /**
   * Sets the stock quantity of the menu item.
   * 
   * @param stock the stock quantity to set for the menu item
   */
  public void setStock(int stock) {
    this.stock = stock;
  }

  /**
   * Gets the allergens associated with the menu item.
   * 
   * @return a string representing allergens in the menu item
   */
  public String getAllergens() {
    return allergens;
  }

  /**
   * Sets the allergens associated with the menu item.
   * 
   * @param allergens the allergens to set for the menu item
   */
  public void setAllergens(String allergens) {
    this.allergens = allergens;
  }

  /**
   * Checks if the menu item is vegan.
   * 
   * @return true if the menu item is vegan, false otherwise
   */
  public boolean isVegan() {
    return vegan;
  }

  /**
   * Sets whether the menu item is vegan.
   * 
   * @param vegan true if the menu item is vegan, false otherwise
   */
  public void setVegan(boolean vegan) {
    this.vegan = vegan;
  }

  /**
   * Checks if the menu item is vegetarian.
   * 
   * @return true if the menu item is vegetarian, false otherwise
   */
  public boolean isVegetarian() {
    return vegetarian;
  }

  /**
   * Sets whether the menu item is vegetarian.
   * 
   * @param vegetarian true if the menu item is vegetarian, false otherwise
   */
  public void setVegetarian(boolean vegetarian) {
    this.vegetarian = vegetarian;
  }

  /**
   * Checks if the menu item is gluten-free.
   * 
   * @return true if the menu item is gluten-free, false otherwise
   */
  public boolean isGlutenFree() {
    return gluten;
  }

  /**
   * Sets whether the menu item is gluten-free.
   * 
   * @param gluten true if the menu item is gluten-free, false otherwise
   */
  public void setGlutenFree(boolean gluten) {
    this.gluten = gluten;
  }

  /**
   * Gets the description of the menu item.
   * 
   * @return the description of the menu item
   */
  public String getDescription() {
    return description;
  }

  /**
   * Sets the description of the menu item.
   * 
   * @param description the description to set for the menu item
   */
  public void setDescription(String description) {
    this.description = description;
  }

  /**
   * Sets the subcategory of the menu item.
   * 
   * @param subcategory the subcategory to set for the menu item
   */
  public void setSubcategory(MenuSubCategory subcategory) {
    this.subcategory = subcategory;
  }
}
