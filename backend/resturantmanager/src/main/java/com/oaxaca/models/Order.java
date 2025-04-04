package com.oaxaca.models;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import com.fasterxml.jackson.annotation.JsonIgnore;
import java.time.LocalDateTime;

/**
 * Represents an order in the system.
 * Each order has details such as its status, creation time, and associated user and staff members.
 */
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
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @OneToOne(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)  
    @JsonIgnore
    private OrderTime orderTime;

    @Column(name = "waiter_confirmed", nullable = false)
    private boolean waiterConfirmed = false;

    @Column(name = "kitchen_confirmed", nullable = false)
    private boolean kitchenConfirmed = false;

    @Column(name = "order_ready", nullable = false)
    private boolean orderReady = false;

    @ManyToOne
    @JoinColumn(name = "waiter_id", nullable = false)
    private RegisteredUser waiter;

    @Column(name = "totalPrice", nullable = false)
    private Double totalPrice = 0.0;

    /**
     * Gets the total price of the order.
     *
     * @return the total price of the order.
     */
    public Double getTotalPrice() {
        return totalPrice;
    }

    /**
     * Sets the total price of the order.
     *
     * @param totalPrice the new total price.
     */
    public void setTotalPrice(Double totalPrice) {
        this.totalPrice = totalPrice;
    }

    /**
     * Gets the unique identifier of the order.
     *
     * @return the order ID.
     */
    public Long getOrderId() {
        return orderId;
    }

    /**
     * Gets the status of the order.
     *
     * @return the order status.
     */
    public OrderStatus getStatus() {
        return status;
    }

    /**
     * Sets the status of the order.
     *
     * @param status the new order status.
     */
    public void setStatus(OrderStatus status) {
        this.status = status;
    }

    /**
     * Gets the creation timestamp of the order.
     *
     * @return the creation timestamp.
     */
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    /**
     * Gets the kitchen staff assigned to the order.
     *
     * @return the assigned kitchen staff.
     */
    public KitchenStaff getKitchenStaff() {
        return kitchenStaff;
    }

    /**
     * Sets the kitchen staff assigned to the order.
     *
     * @param kitchenStaff the new kitchen staff.
     */
    public void setKitchenStaff(KitchenStaff kitchenStaff) {
        this.kitchenStaff = kitchenStaff;
    }

    /**
     * Gets the user who placed the order.
     *
     * @return the user who placed the order.
     */
    public User getUser() {
        return user;
    }

    /**
     * Sets the user who placed the order.
     *
     * @param user the new user who placed the order.
     */
    public void setUser(User user) {
        this.user = user;
    }

    /**
     * Gets the confirmation status from the waiter.
     *
     * @return true if the waiter confirmed the order, false otherwise.
     */
    public boolean getWaiterConfirmed() {
        return waiterConfirmed;
    }

    /**
     * Sets the confirmation status from the waiter.
     *
     * @param waiterConfirmed true if the waiter has confirmed the order.
     */
    public void setWaiterConfirmed(boolean waiterConfirmed) {
        this.waiterConfirmed = waiterConfirmed;
    }

    /**
     * Gets the confirmation status from the kitchen.
     *
     * @return true if the kitchen has confirmed the order, false otherwise.
     */
    public boolean getKitchenConfirmed() {
        return kitchenConfirmed;
    }

    /**
     * Sets the confirmation status from the kitchen.
     *
     * @param kitchenConfirmed true if the kitchen has confirmed the order.
     */
    public void setKitchenConfirmed(boolean kitchenConfirmed) {
        this.kitchenConfirmed = kitchenConfirmed;
    }

    /**
     * Gets the time details of the order.
     *
     * @return the order time details.
     */
    public OrderTime getOrderTime() {
        return orderTime;
    }

    /**
     * Sets the time details of the order.
     *
     * @param orderTime the new order time details.
     */
    public void setOrderTime(OrderTime orderTime) {
        this.orderTime = orderTime;
    }

    /**
     * Gets the order readiness status.
     *
     * @return true if the order is ready, false otherwise.
     */
    public boolean getOrderReady() {
        return orderReady;
    }

    /**
     * Sets the order readiness status.
     *
     * @param orderReady true if the order is ready, false otherwise.
     */
    public void setOrderReady(boolean orderReady) {
        this.orderReady = orderReady;
    }

    /**
     * Gets the waiter serving the order.
     *
     * @return the assigned waiter.
     */
    public RegisteredUser getWaiter() {
        return waiter;
    }

    /**
     * Sets the waiter serving the order.
     *
     * @param waiter the new assigned waiter.
     */
    public void setWaiter(RegisteredUser waiter) {
        this.waiter = waiter;
    }
}