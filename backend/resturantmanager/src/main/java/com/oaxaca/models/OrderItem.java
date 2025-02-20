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
	
	public Long getId() {
		return id;
	}
	
	public void setId(Long id) {
		this.id = id;
	}
	
	public Order getOrder() {
		return order;
	}

	public void setOrder(Order order) {
		this.order = order;
	}
	
	public MenuItem getMenuItem() {
		return menuItem;
	}
	
	public void setMenuItem(MenuItem menuItem) {
		this.menuItem = menuItem;
	}
	
	public int getQuantity() {
		return quantity;
	}
	
	public void setQuantity(int quantity) {
		this.quantity = quantity;
	}
}
