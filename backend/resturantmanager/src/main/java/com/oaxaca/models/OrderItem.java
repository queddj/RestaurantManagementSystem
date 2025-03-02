package com.oaxaca.models;

import jakarta.persistence.*;

@Entity
@Table(name = "basket_items")
public class OrderItem {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "menu_item_id", nullable = false)
    private int menuId;
    
    @Column(name = "quantity", nullable = false)
    private int quantity;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "basket_id", referencedColumnName = "orderid", nullable = false)
    private Order order;

    // Getters and Setters
    public Long getId() { 
        return id; 
    }
    
    public int getMenuId() { 
        return menuId; 
    }
    
    public void setMenuId(int menuId) { 
        this.menuId = menuId; 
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
}
