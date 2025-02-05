package com.oaxaca.models;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "order_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class OrderItem {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@ManyToOne
	@JoinColumn(name = "orderID", nullable = false)
	private Order order;
	
	@ManyToOne 
	@JoinColumn(name = "menuID", nullable = false)
	private MenuItem menuItem;
	
	private int quantity;

}
