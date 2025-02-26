package com.oaxaca.models;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class WaiterRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long userId; // Customer who requested the waiter

    @Column(nullable = false)
    private String username; // Customer's name

    @Column(nullable = false)
    private boolean flag; // Indicates whether the waiter is needed
}
