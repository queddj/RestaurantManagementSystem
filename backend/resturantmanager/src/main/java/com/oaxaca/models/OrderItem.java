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
