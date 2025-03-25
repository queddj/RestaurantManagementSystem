package com.oaxaca.models;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "basket_items")
public class OrderItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "quantity", nullable = false)
    private int quantity;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "basket_id", referencedColumnName = "orderid", nullable = false)
    @JsonIgnore
    private Order order;  // The associated order for this basket item

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "menu_item_id", referencedColumnName = "menuID", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private MenuItem menuItem;  // The menu item associated with this order item

    // Getters and Setters
    public Long getId() { 
        return id; 
    }

    public int getQuantity() { 
        return quantity; 
    }

    public void setQuantity(int quantity) { 
        this.quantity = quantity; 
    }

    public Order getOrder() { 
        return order; 
    }

    public void setOrder(Order order) { 
        this.order = order; 
    }

    public MenuItem getMenuItem() { 
        return menuItem; 
    }

    public void setMenuItem(MenuItem menuItem) { 
        this.menuItem = menuItem; 
    }
}
