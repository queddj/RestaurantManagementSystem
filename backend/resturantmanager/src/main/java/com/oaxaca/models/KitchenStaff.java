package com.oaxaca.models;

import jakarta.persistence.*;
import lombok.*;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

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

    // Method to confirm an order
    public void confirmOrder(Order order) {
        if (order.getStatus() == OrderStatus.PENDING) {
            order.setStatus(OrderStatus.IN_PROGRESS);
        }
    }

    // Method to complete an order
    public void completeOrder(Order order) {
        if (order.getStatus() == OrderStatus.IN_PROGRESS) {
            order.setStatus(OrderStatus.COMPLETED);
        }
    }

    // Method to cancel an order
    public void cancelOrder(Order order) {
        if (order.getStatus() == OrderStatus.PENDING || order.getStatus() == OrderStatus.IN_PROGRESS) {
            order.setStatus(OrderStatus.CANCELLED);
        }
    }
    
    // Method to get an order
    public List<Order> getOrders() { return orders; }
    
    // Method to set an order
    public void setOrders(List<Order> orders) { this.orders = orders; }
}
