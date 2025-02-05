package com.oaxaca.models;

import jakarta.persistence.*;
import lombok.*;
import java.util.Date;
import java.util.List;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class Order {
	
	@Id
	@GeneratedValue( strategy = GenerationType.IDENTITY)
	private Long orderID;
	private Date orderDate;
	private OrderStatus status;
	
	@ManyToOne
	@JoinColumn(name = "userID", nullable = false)
	private User user;
	
	@OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
	private List<OrderItem> orderItems;
	
}
