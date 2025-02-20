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
<<<<<<< HEAD
	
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
=======

        private int quantity;

	private int menuId;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "orderid", referencedColumnName = "orderid")
        private Order order;

        public int getMenuId() {
            return menuId;
        }

        public int getQuantity() {
            return quantity;
        }
>>>>>>> 55beaa41 (#15 Modified OrderItem & OrderService files to support order confirmation)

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
