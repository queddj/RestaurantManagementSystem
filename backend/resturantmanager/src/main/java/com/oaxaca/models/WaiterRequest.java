package com.oaxaca.models;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

/**
 * Represents a request made by a customer to a waiter.
 * This entity stores the details of the request, including the associated order,
 * waiter username, request time, and the active status of the request.
 */
@Entity
@Table(name = "waiter_requests")
public class WaiterRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long orderId;

    @Column(nullable = false)
    private String waiterUsername;

    @Column(nullable = false)
    private Boolean active = true;

    @Column(nullable = false, updatable = false)
    @CreationTimestamp
    private LocalDateTime requestTime;

    /**
     * Gets the unique identifier of the waiter request.
     *
     * @return the ID of the waiter request.
     */
    public Long getId() {
        return id;
    }

    /**
     * Gets the order ID associated with the waiter request.
     *
     * @return the order ID.
     */
    public Long getOrderId() {
        return orderId;
    }

    /**
     * Sets the order ID associated with the waiter request.
     *
     * @param orderId the new order ID.
     */
    public void setOrderId(Long orderId) {
        this.orderId = orderId;
    }

    /**
     * Gets the username of the waiter handling the request.
     *
     * @return the username of the waiter.
     */
    public String getWaiterUsername() {
        return waiterUsername;
    }

    /**
     * Sets the username of the waiter handling the request.
     *
     * @param waiterUsername the new username of the waiter.
     */
    public void setWaiterUsername(String waiterUsername) {
        this.waiterUsername = waiterUsername;
    }

    /**
     * Gets the active status of the waiter request.
     *
     * @return the active status (true if active, false otherwise).
     */
    public Boolean getActive() {
        return active;
    }

    /**
     * Sets the active status of the waiter request.
     *
     * @param active the new active status of the request.
     */
    public void setActive(Boolean active) {
        this.active = active;
    }

    /**
     * Gets the timestamp when the waiter request was made.
     *
     * @return the timestamp of the request.
     */
    public LocalDateTime getRequestTime() {
        return requestTime;
    }

    /**
     * Sets the timestamp when the waiter request was made.
     *
     * @param requestTime the new timestamp of the request.
     */
    public void setRequestTime(LocalDateTime requestTime) {
        this.requestTime = requestTime;
    }
}
