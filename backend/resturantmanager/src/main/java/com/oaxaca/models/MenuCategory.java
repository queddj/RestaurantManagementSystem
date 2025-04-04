package com.oaxaca.models;

import jakarta.persistence.*;
import lombok.*;

/**
 * Represents a category of menu items in the restaurant.
 * Each menu category is associated with a list of items that fall under that category.
 */
@Entity
@Table(name = "menu_categories")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MenuCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int categoryID;

    @Column(name = "category_name")
    private String categoryName;

    private String description;

    /**
     * Gets the ID of the category.
     * 
     * @return the category's ID
     */
    public int getCategoryID() {
        return categoryID;
    }

    /**
     * Sets the ID of the category.
     * 
     * @param categoryID the ID to set for the category
     */
    public void setCategoryID(int categoryID) {
        this.categoryID = categoryID;
    }

    /**
     * Gets the name of the category.
     * 
     * @return the name of the category
     */
    public String getCategoryName() {
        return categoryName;
    }

    /**
     * Sets the name of the category.
     * 
     * @param categoryName the name to set for the category
     */
    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    /**
     * Gets the description of the category.
     * 
     * @return the description of the category
     */
    public String getDescription() {
        return description;
    }

    /**
     * Sets the description of the category.
     * 
     * @param description the description to set for the category
     */
    public void setDescription(String description) {
        this.description = description;
    }
}