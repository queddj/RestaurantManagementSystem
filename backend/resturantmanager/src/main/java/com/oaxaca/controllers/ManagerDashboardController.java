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

/**
 * REST controller for handling requests related to the manager dashboard.
 */
@RestController
@RequestMapping("/api")
public class ManagerDashboardController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private WaiterRequestService waiterRequestService;

    @Autowired
    private OrderTimeService orderTimeService;

    /**
     * Retrieves a list of orders with a status of PENDING.
     *
     * @return a list of order objects with status PENDING
     */
    @GetMapping("/orders")
    public List<Order> getOrders() {
        return orderService.getOrdersByStatus(OrderStatus.PENDING);
    }

    /**
     * Retrieves all waiter requests from the database.
     *
     * @return a list of WaiterRequest objects
     */
    @GetMapping("/waiter-requests")
    public List<WaiterRequest> getWaiterRequests() {
        return waiterRequestService.getAllWaiterRequests();
    }

    /**
     * Retrieves all recorded order times.
     *
     * @return a list of OrderTime objects
     */
    @GetMapping("/order-times")
    public List<OrderTime> getOrderTimes() {
        return orderTimeService.getAllOrderTimes();
    }

    /**
     * Retrieves orders based on their PENDING status.
     *
     * @return a list of Order objects with status PENDING
     */
    @GetMapping("/order-status")
    public List<Order> getOrderStatus() {
        return orderService.getOrdersByStatus(OrderStatus.PENDING);
    }
}