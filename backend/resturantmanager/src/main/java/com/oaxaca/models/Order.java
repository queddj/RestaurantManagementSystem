package com.oaxaca.models;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import com.fasterxml.jackson.annotation.JsonIgnore;

import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "orderid")
    private Long orderId;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private OrderStatus status;

    @Column(name = "created_at", nullable = false, updatable = false)
    @CreationTimestamp
    private LocalDateTime createdAt;

    @ManyToOne
    @JoinColumn(name = "kitchen_staff_id")
    @JsonIgnore
    private KitchenStaff kitchenStaff;

    @ManyToOne
    @JoinColumn(name = "user_id")
    @JsonIgnore
    private User user;
    
    @OneToOne(mappedBy = "order", cascade = CascadeType.ALL)
    @JsonIgnore
    private OrderTime orderTime;

    @Column(name = "waiter_confirmed", nullable = false)
    private boolean waiterConfirmed = false;

    @Column(name = "kitchen_confirmed", nullable = false)
    private boolean kitchenConfirmed = false;
    
    @Column(name = "order_ready", nullable = false)
    private boolean orderReady = false;

    // Getters and Setters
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

    public void setCreatedAt(LocalDateTime createdAt){
        this.createdAt = createdAt;
    }

    public KitchenStaff getKitchenStaff() {
        return kitchenStaff;
    }

    public void setKitchenStaff(KitchenStaff kitchenStaff) {
        this.kitchenStaff = kitchenStaff;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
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
    
    public OrderTime getOrderTime() { 
    	return orderTime; 
    }
    
    public void setOrderTime(OrderTime orderTime) { 
    	this.orderTime = orderTime; 
    }
    
    public boolean isOrderReady() {
        return orderReady;
    }

    public void setOrderReady(boolean orderReady) {
        this.orderReady = orderReady;
    }
}