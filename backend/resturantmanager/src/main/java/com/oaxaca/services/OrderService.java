package com.oaxaca.services;

import com.oaxaca.models.MenuItem;
import com.oaxaca.models.Order;
import com.oaxaca.models.OrderStatus;
import com.oaxaca.models.OrderItem;
import com.oaxaca.repositories.MenuItemRepository;
import com.oaxaca.repositories.OrderItemRepository;
import com.oaxaca.repositories.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

	@Autowired
	private OrderRepository orderRepository;

        @Autowired
        private OrderItemRepository orderItemRepository;

        @Autowired
        private MenuItemRepository menuItemRepository;

	public List<Order> getAllOrders(){
		return orderRepository.findAll();
	}

	public Optional<Order> getOrderById(Long id){
		return orderRepository.findById(id);
	}

	public Order addOrder(Order order) {
		return orderRepository.save(order);
	}

	public Order updateOrder(Long id, Order updatedOrder) {
        return orderRepository.findById(id)
        		.map(order -> {
        			order.setOrderDate(updatedOrder.getOrderDate());
        			order.setStatus(updatedOrder.getStatus());
        			return orderRepository.save(order);
    			}).orElseThrow(() -> new RuntimeException("Order not found"));
    }

     public void deleteOrder(Long id) {
        if (!orderRepository.existsById(id)) {
            throw new RuntimeException("Cannot Delete -  Order not found with ID: " + id);
        }
        orderRepository.deleteById(id);
    }

    public boolean verifyAndConfirmOrder(Long orderId) {
        Optional<Order> orderOptional = orderRepository.findById(orderId);
        if (orderOptional.isEmpty()) {
            throw new RuntimeException("Order not found with ID: " + orderId);
        }

        List<OrderItem> orderItems = orderItemRepository.findByOrderOrderId(orderId);

        for (OrderItem orderItem : orderItems) {
        MenuItem menuItem = menuItemRepository.findById(orderItem.getMenuId())
                .orElseThrow(() -> new RuntimeException("Menu item not found with ID: " + orderItem.getMenuId()));
        if (menuItem.getStock() < orderItem.getQuantity()) {
            throw new RuntimeException("Not enough stock for item: " + menuItem.getName());
        }
    }

        for (OrderItem orderItem : orderItems) {
            MenuItem menuItem = menuItemRepository.findById(orderItem.getMenuId()).get();
            menuItem.setStock(menuItem.getStock() - orderItem.getQuantity());
            menuItemRepository.save(menuItem);
        }

        Order order = orderOptional.get();
        order.setStatus(OrderStatus.COMPLETED);
        orderRepository.save(order);

        return true;
    }
}
