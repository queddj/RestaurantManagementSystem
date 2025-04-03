package com.oaxaca.controllers;

import com.oaxaca.models.MenuItem;
import com.oaxaca.models.Order;
import com.oaxaca.models.OrderItem;
import com.oaxaca.models.OrderStatus;
import com.oaxaca.models.User;
import com.oaxaca.repositories.MenuItemRepository;
import com.oaxaca.repositories.OrderItemRepository;
import com.oaxaca.repositories.OrderRepository;
import com.oaxaca.repositories.UserRepository;
import com.oaxaca.repositories.RegisteredUserRepository;
import com.oaxaca.services.OrderService;
import com.oaxaca.services.OrderTimeService;
import com.oaxaca.services.WaiterRequestService;
import com.oaxaca.models.*;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RegisteredUserRepository registeredUserRepository;
    
    @Autowired
    private MenuItemRepository menuItemRepository;

    @Autowired
    private OrderService orderService;
    
    @Autowired
    private OrderTimeService orderTimeService;
    
    @Autowired
    private WaiterRequestService waiterRequestService;

    // Create empty order
    @PostMapping
    public ResponseEntity<Long> createOrder(@RequestBody Map<String, Object> request) {
        // Validate that the request contains a userId
        if (!request.containsKey("userId")) {
            throw new RuntimeException("Missing userId in request");
        }
        Long userId = ((Number)request.get("userId")).longValue();
        Long waiterId = ((Number)request.get("waiterId")).longValue();
        
        // Look up the user using the provided userId
        User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found: " + userId));

        RegisteredUser waiter = registeredUserRepository.findById(waiterId)
            .orElseThrow(() -> new RuntimeException("Waiter not found: " + waiterId));

        // Create order via service layer (handles OrderTime creation)
        Order order = orderService.createNewOrder(userId, waiterId);
        
        // Associate the order with the user that is placing the order
        // order.setUser(user);
        // order.setWaiter(waiter);

        Order savedOrder = orderRepository.save(order);
        return ResponseEntity.ok(savedOrder.getOrderId());
    }

    // Add items to order
    @PostMapping("/{orderId}/items")
    public ResponseEntity<String> addItemsToOrder(
        @PathVariable Long orderId,
        @RequestBody List<OrderItemRequest> items
    ) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));

        for (OrderItemRequest request : items) {
            OrderItem item = new OrderItem();
            item.setOrder(order);
            // Lookup MenuItem using the provided menuId
            MenuItem menuItem = menuItemRepository.findById(request.getMenuId())
                .orElseThrow(() -> new RuntimeException("Menu item not found"));
            item.setMenuItem(menuItem);
            item.setQuantity(request.getQuantity());
            orderItemRepository.save(item);
        }

        return ResponseEntity.ok("Items added to order");
    }

    // GET endpoint to fetch pending orders
    @GetMapping("/pending")
    public ResponseEntity<List<Order>> getPendingOrders() {
        List<Order> pendingOrders = orderRepository.findByStatus(OrderStatus.PENDING);
        return ResponseEntity.ok(pendingOrders);
    }
    
    //GET endpoint for fetching orders by status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Order>> getOrderByStatus(@PathVariable OrderStatus status){
    	List<Order> orders = orderRepository.findByStatus(status);
    	return ResponseEntity.ok(orders);
    }

    // Endpoint for waiter confirmation
    @PutMapping("/confirm/waiter/{orderId}")
    public ResponseEntity<String> confirmOrderByWaiter(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setWaiterConfirmed(true);
        // If kitchen has confirmed, update status to IN_PROGRESS, otherwise CONFIRMED
        if (order.getKitchenConfirmed()) {
            order.setStatus(OrderStatus.IN_PROGRESS);
            orderTimeService.updateOrderInProgressTime(order); // Update in-progress time
        } else {
            order.setStatus(OrderStatus.CONFIRMED);
            orderTimeService.updateOrderConfirmedTime(order); // Update confirmed time
        }
        orderRepository.save(order);
        return ResponseEntity.ok("Order confirmed by waiter");
    }

    // Endpoint for kitchen confirmation
    @PutMapping("/confirm/kitchen/{orderId}")
    public ResponseEntity<String> confirmOrderByKitchen(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setKitchenConfirmed(true);
        // If waiter has confirmed, update status to IN_PROGRESS, otherwise CONFIRMED
        if (order.getWaiterConfirmed()) {
            order.setStatus(OrderStatus.IN_PROGRESS);
            orderTimeService.updateOrderInProgressTime(order);
        } else {
            order.setStatus(OrderStatus.CONFIRMED);
            orderTimeService.updateOrderConfirmedTime(order);
        }
        orderRepository.save(order);
        return ResponseEntity.ok("Order confirmed by kitchen staff");
    }

    // Endpoint for waiter to mark an IN_PROGRESS order as COMPLETE
    @PutMapping("/complete/{orderId}")
    public ResponseEntity<String> completeOrder(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));

        if (order.getStatus() == OrderStatus.IN_PROGRESS) {
            order.setStatus(OrderStatus.COMPLETED);
            orderTimeService.updateOrderDeliveredTime(order);
            orderRepository.save(order);
            
            // Clear any waiter requests associated with this order
            waiterRequestService.deleteByOrderId(orderId);
            
            return ResponseEntity.ok("Order marked as complete and associated waiter requests cleared");
        } else {
            return ResponseEntity.badRequest().body("Order cannot be completed at this stage");
        }
    }
    
    // Endpoint for waiter to cancel an order (cancels order and deletes associated order items)
    @Transactional
    @PutMapping("/cancel/{orderId}")
    public ResponseEntity<String> cancelOrder(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        
        // Delete all order items associated with the order
        orderItemRepository.deleteByOrderOrderId(orderId);
        
        order.setStatus(OrderStatus.CANCELLED);
        orderRepository.save(order);
        return ResponseEntity.ok("Order cancelled");
    }
    
    // Endpoint to delete a specific order item from an order
    @DeleteMapping("/{orderId}/items/{orderItemId}")
    public ResponseEntity<String> deleteOrderItem(@PathVariable Long orderId, @PathVariable Long orderItemId) {
        OrderItem orderItem = orderItemRepository.findById(orderItemId)
            .orElseThrow(() -> new RuntimeException("Order item not found"));
        if (orderItem.getOrder() == null || !orderItem.getOrder().getOrderId().equals(orderId)) {
            return ResponseEntity.badRequest().body("Order item does not belong to the specified order");
        }
        orderItemRepository.deleteById(orderItemId);
        return ResponseEntity.ok("Order item deleted");
    }
    
    // Endpoint to delete an entire order
    @Transactional
    @DeleteMapping("/{orderId}")
    public ResponseEntity<String> deleteOrder(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        // Delete all associated order items first
        orderItemRepository.deleteByOrderOrderId(orderId);
        // Then delete the order itself
        orderRepository.delete(order);
        return ResponseEntity.ok("Order deleted");
    }
    
    // Endpoint to fetch all orders
    @GetMapping("/all")
    public ResponseEntity<List<Order>> getAllOrders() {
        List<Order> orders = orderRepository.findAll();
        return ResponseEntity.ok(orders);
    }
    
    // Endpoint for kitchen staff to notify waiters that an order is ready.
    @PutMapping("/notify-ready/{orderId}")
    public ResponseEntity<String> notifyOrderReady(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found"));
        
        if (order.getStatus() == OrderStatus.IN_PROGRESS) {
            order.setOrderReady(true);
            orderRepository.save(order);
            return ResponseEntity.ok("Order marked as ready for delivery");
        } else {
            return ResponseEntity.badRequest().body("Order is not in progress");
        }
    }

    // Endpoint to retrieve all orders placed by a specific user
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Order>> getOrdersByUser(@PathVariable Long userId) {
        List<Order> orders = orderService.getOrdersByUserId(userId);
        return ResponseEntity.ok(orders);
    }
    
    //Endpoint for ManagerDashboard, to get detailed tracking info
    @GetMapping("/track/details/{orderId}")
    public ResponseEntity<OrderTrackingResponse> trackOrderDetails(@PathVariable Long orderId){
    	Order order = orderRepository.findById(orderId)
    			.orElseThrow(() -> new RuntimeException("Order not found."));
    	
    	OrderTrackingResponse response = new OrderTrackingResponse(
    			order.getOrderId(),
    			order.getStatus().name(),
    			order.getOrderTime().getOrderPlacedTime(),
    			order.getOrderTime().getOrderConfirmedTime(),
    			order.getOrderTime().getOrderInProgressTime(),
    			order.getOrderTime().getOrderDeliveredTime()
    	);
    	return ResponseEntity.ok(response);
    }

    
    // Endpoint to track the status of a specific order
    @GetMapping("/track/{orderId}")
    public ResponseEntity<String> trackOrder(@PathVariable Long orderId) {
        Order order = orderRepository.findById(orderId)
            .orElseThrow(() -> new RuntimeException("Order not found."));

        String responseMessage;

        switch (order.getStatus()) {
            case PENDING:
                responseMessage = "Your order has been placed and is waiting for confirmation.";
                break;
            case CONFIRMED:
                responseMessage = "Your order has been confirmed and will be prepared soon.";
                break;
            case IN_PROGRESS:
                responseMessage = "Your order is being prepared.";
                break;
            case COMPLETED:
                responseMessage = "Your order is being delivered to you.";
                break;
            case CANCELLED:
                responseMessage = "Your order has been cancelled.";
                break;
            default:
                responseMessage = "Your order status is unavailable.";
        }

        return ResponseEntity.ok(responseMessage);
     }


    // DTO for order items
    public static class OrderItemRequest {
        private int menuId;
        private int quantity;

        public int getMenuId() { return menuId; }
        public void setMenuId(int menuId) { this.menuId = menuId; }
        public int getQuantity() { return quantity; }
        public void setQuantity(int quantity) { this.quantity = quantity; }
    }

    public static class OrderTrackingResponse {
        public Long orderId;
        public String status;
        public LocalDateTime orderPlacedTime;
        public LocalDateTime orderConfirmedTime;
        public LocalDateTime orderInProgressTime;
        public LocalDateTime orderDeliveredTime;

        public OrderTrackingResponse(Long orderId, String status, LocalDateTime placed, LocalDateTime confirmed, LocalDateTime inProgress, LocalDateTime delivered) {
            this.orderId = orderId;
            this.status = status;
            this.orderPlacedTime = placed;
            this.orderConfirmedTime = confirmed;
            this.orderInProgressTime = inProgress;
            this.orderDeliveredTime = delivered;
        }
    }
}
