package com.oaxaca.models;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "order_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class OrderNotification {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@ManyToOne
	@JoinColumn(name = "orderID", nullable = false)
	private OrderNotification orderNotification;
	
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
	
	public OrderNotification getOrderNotification() {
		return orderNotification;
	}

	public void setOrderNotification(OrderNotification orderNotification) {
		this.orderNotification = orderNotification;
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
