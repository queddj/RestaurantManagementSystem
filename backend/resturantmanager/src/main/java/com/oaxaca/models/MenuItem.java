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

  public MenuCategory getCategory() {
    return category;
  }

  public void setCategory(MenuCategory category) {
    this.category = category;
  }

  public MenuSubCategory getSubcategory() {
    return subcategory;
  }

  public int getMenuID() {
    return menuID;
  }

  public void setMenuID(int menuID) {
    this.menuID = menuID;
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public Float getPrice() {
    return price;
  }

  public void setPrice(Float price) {
    this.price = price;
  }

  public int getCalories() {
    return calories;
  }

  public void setCalories(int calories) {
    this.calories = calories;
  }

  public int getStock() {
    return stock;
  }

  public void setStock(int stock) {
    this.stock = stock;
  }

  public String getAllergens(){
    return allergens;
  }

  public void setAllergens(String allergens) {
    this.allergens = allergens;
  }

  public boolean isVegan() {
    return vegan;
  }

  public void setVegan(boolean vegan) {
    this.vegan = vegan;
  }

  public boolean isVegetarian() {
    return vegetarian;
  }

  public void setVegetarian(boolean vegetarian) {
    this.vegetarian = vegetarian;
  }
  
  public boolean isGlutenFree() {
    return gluten;
  }

  public void setGlutenFree(boolean gluten) {
    this.gluten = gluten;
  }

  public String getDescription() {
    return description;
  }

  public void setDescription(String description) {
    this.description = description;
  }

  public void setSubcategory(MenuSubCategory subcategory) {
    this.subcategory = subcategory;
  }
}

