package com.oaxaca.models;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Represents the timestamps associated with an order's lifecycle.
 * This entity records when specific events occur during the order's processing.
 */
@Entity
@Table(name = "order_times")
public class OrderTime {

    /**
     * Unique identifier for the order time record.
     */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * One-to-one relationship with the Order entity.
     * Each order has exactly one corresponding OrderTime record.
     */
    @OneToOne
    @JoinColumn(name = "order_id", referencedColumnName = "orderid", nullable = false)
    private Order order;

    /**
     * Timestamp when the order was placed.
     */
    @Column(name = "order_placed_time", nullable = false, columnDefinition = "DATETIME")
    private LocalDateTime orderPlacedTime;

    /**
     * Timestamp when the order was first confirmed, either by the waiter or kitchen staff.
     */
    @Column(name = "order_confirmed_time", columnDefinition = "DATETIME")
    private LocalDateTime orderConfirmedTime;

    /**
     * Timestamp when both the waiter and kitchen staff have confirmed, and the order is in progress.
     */
    @Column(name = "order_in_progress_time", columnDefinition = "DATETIME")
    private LocalDateTime orderInProgressTime;

    /**
     * Timestamp when the order was marked as delivered or completed by the waiter.
     */
    @Column(name = "order_delivered_time", columnDefinition = "DATETIME")
    private LocalDateTime orderDeliveredTime;

    /**
     * Default constructor.
     */
    public OrderTime() {}

    // Getters and Setters

    /**
     * Gets the unique identifier of the order time record.
     *
     * @return the order time ID.
     */
    public Long getId() {
        return id;
    }

    /**
     * Gets the associated order for this order time record.
     *
     * @return the associated order.
     */
    public Order getOrder() {
        return order;
    }

    /**
     * Sets the associated order for this order time record.
     *
     * @param order the order to set.
     */
    public void setOrder(Order order) {
        this.order = order;
    }

    /**
     * Gets the timestamp when the order was placed.
     *
     * @return the order placed time.
     */
    public LocalDateTime getOrderPlacedTime() {
        return orderPlacedTime;
    }

    /**
     * Sets the timestamp when the order was placed.
     *
     * @param orderPlacedTime the new order placed time.
     */
    public void setOrderPlacedTime(LocalDateTime orderPlacedTime) {
        this.orderPlacedTime = orderPlacedTime;
    }

    /**
     * Gets the timestamp when the order was first confirmed.
     *
     * @return the order confirmed time.
     */
    public LocalDateTime getOrderConfirmedTime() {
        return orderConfirmedTime;
    }

    /**
     * Sets the timestamp when the order was first confirmed.
     *
     * @param orderConfirmedTime the new order confirmed time.
     */
    public void setOrderConfirmedTime(LocalDateTime orderConfirmedTime) {
        this.orderConfirmedTime = orderConfirmedTime;
    }

    /**
     * Gets the timestamp when the order was marked as in progress.
     *
     * @return the order in progress time.
     */
    public LocalDateTime getOrderInProgressTime() {
        return orderInProgressTime;
    }

    /**
     * Sets the timestamp when the order was marked as in progress.
     *
     * @param orderInProgressTime the new order in progress time.
     */
    public void setOrderInProgressTime(LocalDateTime orderInProgressTime) {
        this.orderInProgressTime = orderInProgressTime;
    }

    /**
     * Gets the timestamp when the order was marked as delivered or complete.
     *
     * @return the order delivered time.
     */
    public LocalDateTime getOrderDeliveredTime() {
        return orderDeliveredTime;
    }

    /**
     * Sets the timestamp when the order was marked as delivered or complete.
     *
     * @param orderDeliveredTime the new order delivered time.
     */
    public void setOrderDeliveredTime(LocalDateTime orderDeliveredTime) {
        this.orderDeliveredTime = orderDeliveredTime;
    }
}