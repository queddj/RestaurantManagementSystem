package com.oaxaca.models;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "orderid")
    private Long orderId;

    @Enumerated(EnumType.STRING)
    private OrderStatus status;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name = "user_id", referencedColumnName = "id", nullable = true)
    private User user;

    @ManyToOne
    @JoinColumn(name = "kitchen_staff_id", nullable = true)
    private KitchenStaff kitchenStaff;
    
    @Column(name = "waiter_confirmed", nullable = false)
    private boolean waiterConfirmed = false;
    
    @Column(name = "kitchen_confirmed", nullable = false)
    private boolean kitchenConfirmed = false;

    public Long getOrderId() {
        return orderId;
    }

    public OrderStatus getStatus() {
        return status;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public KitchenStaff getKitchenStaff() {
        return kitchenStaff;
    }
    
    public void setKitchenStaff(KitchenStaff kitchenStaff) {
        this.kitchenStaff = kitchenStaff;
    }
    
    public boolean isWaiterConfirmed() {
        return waiterConfirmed;
    }
    
    public void setWaiterConfirmed(boolean waiterConfirmed) {
        this.waiterConfirmed = waiterConfirmed;
    }
    
    public boolean isKitchenConfirmed() {
        return kitchenConfirmed;
    }
    
    public void setKitchenConfirmed(boolean kitchenConfirmed) {
        this.kitchenConfirmed = kitchenConfirmed;
    }
}
