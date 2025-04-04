package com.oaxaca.models;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

/**
 * Represents a kitchen staff member in the restaurant. 
 * This class provides methods for managing and updating orders 
 * that are assigned to the kitchen staff.
 */
@Entity
@Table(name = "kitchen_staff")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class KitchenStaff {

    @Id
    private Long staffID;

    private String name;

    @OneToOne
    @MapsId // Ensures staffID matches RegisteredUser ID
    @JoinColumn(name = "staffID")
    private RegisteredUser registeredUser;

    @OneToMany(mappedBy = "kitchenStaff")
    @JsonIgnore
    private List<Order> orders;

    /**
     * Confirms an order by changing its status from PENDING to IN_PROGRESS.
     * 
     * @param order the order to be confirmed
     */
    public void confirmOrder(Order order) {
        if (order.getStatus() == OrderStatus.PENDING) {
            order.setStatus(OrderStatus.IN_PROGRESS);
        }
    }

    /**
     * Completes an order by changing its status from IN_PROGRESS to COMPLETED.
     * 
     * @param order the order to be completed
     */
    public void completeOrder(Order order) {
        if (order.getStatus() == OrderStatus.IN_PROGRESS) {
            order.setStatus(OrderStatus.COMPLETED);
        }
    }

    /**
     * Cancels an order by changing its status to CANCELLED. 
     * Can cancel orders that are either PENDING or IN_PROGRESS.
     * 
     * @param order the order to be cancelled
     */
    public void cancelOrder(Order order) {
        if (order.getStatus() == OrderStatus.PENDING || order.getStatus() == OrderStatus.IN_PROGRESS) {
            order.setStatus(OrderStatus.CANCELLED);
        }
    }
    
    /**
     * Gets the list of orders assigned to this kitchen staff member.
     * 
     * @return the list of orders assigned to this kitchen staff member
     */
    public List<Order> getOrders() { 
        return orders; 
    }
    
    /**
     * Sets the list of orders for this kitchen staff member.
     * 
     * @param orders the list of orders to assign to this kitchen staff member
     */
    public void setOrders(List<Order> orders) { 
        this.orders = orders; 
    }
}