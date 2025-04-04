package com.oaxaca.models;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

/**
 * Represents an item in a customer's order basket.
 * Each order item contains information about the quantity and the associated menu item.
 */
@Entity
@Table(name = "basket_items")
public class OrderItem {

    /**
     * Unique identifier for the order item.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * The quantity of the menu item in this order item.
     */
    @Column(name = "quantity", nullable = false)
    private int quantity;

    /**
     * The order that this item belongs to.
     * This relationship is ignored by JSON serialization.
     */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "basket_id", referencedColumnName = "orderid", nullable = false)
    @JsonIgnore
    private Order order;  // The associated order for this basket item

    /**
     * The menu item associated with this order item.
     * This relationship is serialized with specific properties being ignored to avoid issues with lazy loading.
     */
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "menu_item_id", referencedColumnName = "menuID", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private MenuItem menuItem;  // The menu item associated with this order item

    /**
     * Gets the unique identifier of the order item.
     *
     * @return the order item ID.
     */
    public Long getId() { 
        return id; 
    }

    /**
     * Gets the quantity of the menu item in the order item.
     *
     * @return the quantity of the menu item.
     */
    public int getQuantity() { 
        return quantity; 
    }

    /**
     * Sets the quantity of the menu item in the order item.
     *
     * @param quantity the new quantity of the menu item.
     */
    public void setQuantity(int quantity) { 
        this.quantity = quantity; 
    }

    /**
     * Gets the order associated with this order item.
     *
     * @return the associated order.
     */
    public Order getOrder() { 
        return order; 
    }

    /**
     * Sets the order associated with this order item.
     *
     * @param order the new associated order.
     */
    public void setOrder(Order order) { 
        this.order = order; 
    }

    /**
     * Gets the menu item associated with this order item.
     *
     * @return the associated menu item.
     */
    public MenuItem getMenuItem() { 
        return menuItem; 
    }

    /**
     * Sets the menu item associated with this order item.
     *
     * @param menuItem the new associated menu item.
     */
    public void setMenuItem(MenuItem menuItem) { 
        this.menuItem = menuItem; 
    }
}
