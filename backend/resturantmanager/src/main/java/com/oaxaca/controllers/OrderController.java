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

/**
 * OrderController handles all the RESTful endpoints related to managing orders in the restaurant.
 * It provides methods for creating, updating, retrieving, and deleting orders.
 */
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

    /**
     * Creates a new empty order for a user.
     * 
     * @param request A map containing the userId and waiterId for the order.
     * @return A ResponseEntity containing the orderId of the newly created order.
     * @throws RuntimeException if the userId or waiterId is missing, or if the user or waiter is not found.
     */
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
    
     /**
     * Adds items to an existing order.
     * 
     * @param orderId The ID of the order to which items are being added.
     * @param items A list of OrderItemRequest objects containing menuId and quantity for each item.
     * @return A ResponseEntity indicating success or failure of the operation.
     * @throws RuntimeException if the order is not found or if any menu item is not found.
     */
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

    /**
     * Retrieves all pending orders.
     * 
     * @return A ResponseEntity containing a list of all orders with PENDING status.
     */
    @GetMapping("/pending")
    public ResponseEntity<List<Order>> getPendingOrders() {
        List<Order> pendingOrders = orderRepository.findByStatus(OrderStatus.PENDING);
        return ResponseEntity.ok(pendingOrders);
    }
    
    /**
     * Retrieves orders by their status.
     * 
     * @param status The status of the orders to retrieve.
     * @return A ResponseEntity containing a list of orders with the specified status.
     */
    @GetMapping("/status/{status}")
    public ResponseEntity<List<Order>> getOrderByStatus(@PathVariable OrderStatus status){
    	List<Order> orders = orderRepository.findByStatus(status);
    	return ResponseEntity.ok(orders);
    }

    /**
     * Confirms an order by the waiter.
     * If the kitchen has confirmed, the status is updated to IN_PROGRESS, otherwise, it is set to CONFIRMED.
     * 
     * @param orderId The ID of the order to confirm.
     * @return A ResponseEntity indicating success or failure of the operation.
     * @throws RuntimeException if the order is not found.
     */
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

    /**
     * Confirms an order by the kitchen staff.
     * If the waiter has confirmed, the status is updated to IN_PROGRESS, otherwise, it is set to CONFIRMED.
     * 
     * @param orderId The ID of the order to confirm.
     * @return A ResponseEntity indicating success or failure of the operation.
     * @throws RuntimeException if the order is not found.
     */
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

    /**
     * Marks an IN_PROGRESS order as COMPLETE and clears any associated waiter requests.
     * 
     * @param orderId The ID of the order to complete.
     * @return A ResponseEntity indicating success or failure of the operation.
     * @throws RuntimeException if the order is not found or if the order cannot be completed.
     */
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
    
    /**
     * Cancels an order and deletes any associated order items.
     * 
     * @param orderId The ID of the order to cancel.
     * @return A ResponseEntity indicating success or failure of the operation.
     * @throws RuntimeException if the order is not found.
     */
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
    
     /**
     * Deletes a specific order item from an order.
     * 
     * @param orderId The ID of the order from which the item will be deleted.
     * @param orderItemId The ID of the order item to delete.
     * @return A ResponseEntity indicating success or failure of the operation.
     * @throws RuntimeException if the order item is not found or doesn't belong to the specified order.
     */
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
    
    /**
     * Deletes an entire order and all associated order items.
     * 
     * @param orderId The ID of the order to delete.
     * @return A ResponseEntity indicating success or failure of the operation.
     * @throws RuntimeException if the order is not found.
     */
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
    
     /**
     * Retrieves all orders.
     * 
     * @return A ResponseEntity containing a list of all orders.
     */
    @GetMapping("/all")
    public ResponseEntity<List<Order>> getAllOrders() {
        List<Order> orders = orderRepository.findAll();
        return ResponseEntity.ok(orders);
    }
    
    /**
     * Notifies the waiter that an order is ready for delivery.
     * 
     * @param orderId The ID of the order to notify as ready.
     * @return A ResponseEntity indicating success or failure of the operation.
     * @throws RuntimeException if the order is not found or is not in progress.
     */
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

    /**
     * Retrieves all orders assigned to the currently logged-in waiter using their worker ID.
     * 
     * @param waiterId The ID of the waiter retrieved from the frontend session
     * @return A ResponseEntity containing a list of the waiter's orders
     */
    @GetMapping("/waiter-orders")
    public ResponseEntity<List<Order>> getWaiterOrders(
        @RequestHeader("Worker-ID") Long waiterId // Get from frontend headers
    ) {
        List<Order> orders = orderService.getOrdersByWaiterId(waiterId);
        return ResponseEntity.ok(orders);
    }

    /**
     * Retrieves all orders for a specific customer
     * 
     * @param userId The ID of the customer from frontend session
     * @return A ResponseEntity containing the customer's order history
     */
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Order>> getOrdersByUser(@PathVariable Long userId) {
        List<Order> orders = orderService.getOrdersByUserId(userId);
        return ResponseEntity.ok(orders);
    }
    
    /**
     * Retrieves detailed tracking information for a specific order.
     * 
     * @param orderId The ID of the order to track.
     * @return A ResponseEntity containing tracking details for the specified order.
     */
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

    
    /**
     * Retrieves the status of a specific order.
     * 
     * @param orderId The ID of the order to track.
     * @return A ResponseEntity containing a status message for the specified order.
     */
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
