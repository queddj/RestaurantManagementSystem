package com.oaxaca.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.oaxaca.models.Order;
import com.oaxaca.models.OrderStatus; 
import com.oaxaca.models.OrderTime; 
import com.oaxaca.services.OrderService; 
import com.oaxaca.services.OrderTimeService; 
import com.oaxaca.services.WaiterRequestService; 
import com.oaxaca.models.WaiterRequest; 

@RestController
@RequestMapping("/api")
public class ManagerDashboardController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private WaiterRequestService waiterRequestService;

    @Autowired
    private OrderTimeService orderTimeService;

    // Fetch orders from the database by status
    @GetMapping("/orders")
    public List<Order> getOrders() {
        // You can pass a specific status or use PENDING as default
        return orderService.getOrdersByStatus(OrderStatus.PENDING);
    }

    // Fetch waiter requests from the database
    @GetMapping("/waiter-requests")
    public List<WaiterRequest> getWaiterRequests() {
        return waiterRequestService.getAllWaiterRequests();
    }

    // Fetch order times from the database
    @GetMapping("/order-times")
    public List<OrderTime> getOrderTimes() {
        return orderTimeService.getAllOrderTimes();
    }

    // Fetch order statuses from the database (using OrderService)
    @GetMapping("/order-status")
    public List<Order> getOrderStatus() {
        // Here you can use `OrderService` to fetch orders by different statuses
        return orderService.getOrdersByStatus(OrderStatus.PENDING); // Example, you can pass any status here
    }
}