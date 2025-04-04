package com.oaxaca.models;

import jakarta.persistence.*;
import lombok.*;

/**
 * Represents a subcategory of a menu category in the restaurant's menu.
 * A subcategory is associated with a specific menu category and holds a name.
 */
@Entity
@Table(name = "menu_sub_categories")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MenuSubCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int subcategoryID;

    @Column(name = "subcategory_name")
    private String subcategoryName;

    @ManyToOne
    @JoinColumn(name = "categoryID")
    private MenuCategory category;

    /**
     * Sets the unique identifier for the subcategory.
     * 
     * @param subcategoryID the unique subcategory ID
     */
    public void setSubcategoryID(int subcategoryID) {
        this.subcategoryID = subcategoryID;
    }

    /**
     * Gets the unique identifier for the subcategory.
     * 
     * @return the unique subcategory ID
     */
    public int getSubcategoryID() {
        return subcategoryID;
    }

    /**
     * Sets the name of the subcategory.
     * 
     * @param subcategoryName the name of the subcategory
     */
    public void setSubcategoryName(String subcategoryName) {
        this.subcategoryName = subcategoryName;
    }

    /**
     * Gets the name of the subcategory.
     * 
     * @return the name of the subcategory
     */
    public String getSubcategoryName() {
        return subcategoryName;
    }

    /**
     * Sets the category associated with this subcategory.
     * 
     * @param category the menu category this subcategory belongs to
     */
    public void setCategory(MenuCategory category) {
        this.category = category;
    }

    /**
     * Gets the category associated with this subcategory.
     * 
     * @return the menu category this subcategory belongs to
     */
    public MenuCategory getCategory() {
        return category;
    }
}
