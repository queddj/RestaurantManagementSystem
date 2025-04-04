package com.oaxaca.models;

import jakarta.persistence.*;

/**
 * Represents an item that is currently unavailable in the menu.
 * This entity stores information about a menu item that cannot be ordered.
 */
@Entity
@Table(name = "unavailable_items")
public class UnavailableItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "menuID", nullable = false)
    private MenuItem menuItem;

    /**
     * Default constructor.
     */
    public UnavailableItem() {}

    /**
     * Constructs a new UnavailableItem with the specified menu item.
     *
     * @param menuItem the menu item that is unavailable.
     */
    public UnavailableItem(MenuItem menuItem) {
        this.menuItem = menuItem;
    }

    /**
     * Gets the unique identifier of the unavailable item.
     *
     * @return the ID of the unavailable item.
     */
    public Long getId() {
        return id;
    }

    /**
     * Sets the unique identifier of the unavailable item.
     *
     * @param id the new ID for the unavailable item.
     */
    public void setId(Long id) {
        this.id = id;
    }

    /**
     * Gets the menu item associated with this unavailable item.
     *
     * @return the associated menu item.
     */
    public MenuItem getMenuItem() {
        return menuItem;
    }

    /**
     * Sets the menu item for this unavailable item.
     *
     * @param menuItem the menu item to set as unavailable.
     */
    public void setMenuItem(MenuItem menuItem) {
        this.menuItem = menuItem;
    }
}
