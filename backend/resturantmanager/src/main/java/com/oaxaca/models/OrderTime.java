package com.oaxaca.models;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "order_times")
public class OrderTime {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // One-to-one relationship with Order; each order has exactly one OrderTime record.
    @OneToOne
    @JoinColumn(name = "order_id", referencedColumnName = "orderid", nullable = false)
    private Order order;

    // Timestamp when the order was placed
    @Column(name = "order_placed_time", nullable = false, columnDefinition = "DATETIME")
    private LocalDateTime orderPlacedTime;

    // Timestamp when the order was first confirmed (by either waiter or kitchen staff)
    @Column(name = "order_confirmed_time", columnDefinition = "DATETIME")
    private LocalDateTime orderConfirmedTime;

    // Timestamp when both parties have confirmed, and the order is in progress
    @Column(name = "order_in_progress_time", columnDefinition = "DATETIME")
    private LocalDateTime orderInProgressTime;

    // Timestamp when the order was marked as delivered / complete by the waiter
    @Column(name = "order_delivered_time", columnDefinition = "DATETIME")
    private LocalDateTime orderDeliveredTime;

    // Default constructor
    public OrderTime() {}

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public Order getOrder() {
        return order;
    }

    public void setOrder(Order order) {
        this.order = order;
    }

    public LocalDateTime getOrderPlacedTime() {
        return orderPlacedTime;
    }

    public void setOrderPlacedTime(LocalDateTime orderPlacedTime) {
        this.orderPlacedTime = orderPlacedTime;
    }

    public LocalDateTime getOrderConfirmedTime() {
        return orderConfirmedTime;
    }

    public void setOrderConfirmedTime(LocalDateTime orderConfirmedTime) {
        this.orderConfirmedTime = orderConfirmedTime;
    }

    public LocalDateTime getOrderInProgressTime() {
        return orderInProgressTime;
    }

    public void setOrderInProgressTime(LocalDateTime orderInProgressTime) {
        this.orderInProgressTime = orderInProgressTime;
    }

    public LocalDateTime getOrderDeliveredTime() {
        return orderDeliveredTime;
    }

    public void setOrderDeliveredTime(LocalDateTime orderDeliveredTime) {
        this.orderDeliveredTime = orderDeliveredTime;
    }
}
