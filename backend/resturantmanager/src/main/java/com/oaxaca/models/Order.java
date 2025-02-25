package com.oaxaca.models;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.CascadeType;
import jakarta.persistence.FetchType;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import java.util.Date;
import java.util.List;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class Order {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)

  @Column(name = "orderid")
  private Long orderId;

  @Column(name = "order_date")
  private Date orderDate;
  

  @Column(nullable = false, updatable = false)
  private LocalDateTime createdAt = LocalDateTime.now();

  @Enumerated(EnumType.STRING)
  private OrderStatus status;

  private Boolean flag = false;  // This is the new flag to track help request status

  @ManyToOne
  @JoinColumn(name = "user_id", nullable = false)
  private User user;

  @ManyToOne
  @JoinColumn(name = "kitchen_staff_id", nullable = false)
  private KitchenStaff kitchenStaff;

  @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
  private List<OrderItem> orderItems;

  public OrderStatus getStatus() {
    return this.status;
  }

  public void setStatus(OrderStatus NewStatus) {
    this.status = NewStatus;
  }

  public Date getOrderDate() {
    return orderDate;
  }

  public void setOrderDate(Date orderDate) {
    this.orderDate = orderDate;
  }
  

  public LocalDateTime getCreatedAt() {
    return createdAt;
  }

  public void setCreatedAt(LocalDateTime createdAt) {
    this.createdAt = createdAt;
  }
  

  public void setOrderItems(List<OrderItem> orderItems) {
	    this.orderItems = orderItems;
	    if (orderItems != null) {
	      for (OrderItem item : orderItems) {
	        item.setOrder(this);
	      }
	    }
  }

}
