package com.oaxaca.models;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class OrderReadyRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long orderId; 

    @Column(nullable = false)
    private Long userId; 

    @Column(nullable = false)
    private boolean flag; 
    
    public OrderReadyRequest(Long orderId, Long userId, boolean flag) {
        this.orderId = orderId;
        this.userId = userId;
        this.flag = flag;
    }
    
    public Long getOrderId() {
        return this.orderId;
    }
    
    public Long getUserId() {
        return this.userId;
    }
}