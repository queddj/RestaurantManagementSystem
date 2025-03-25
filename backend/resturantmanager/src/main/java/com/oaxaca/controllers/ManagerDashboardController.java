package com.oaxaca.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.oaxaca.models.OrderStatus;
import com.oaxaca.models.OrderTime;
import com.oaxaca.services.OrderService;
import com.oaxaca.services.OrderTimeService;
import com.oaxaca.services.WaiterRequestService;

@RestController
@RequestMapping("/api")
public class ManagerDashboardController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private WaiterRequestService waiterRequestService;

    @Autowired
    private OrderTimeService orderTimeService;

    @Autowired
    private OrderStatusService orderStatusService;

    // Fetch orders from the database
    @GetMapping("/orders")
    public List<Order> getOrders() {
        return orderService.getAllOrders();
    }

    // Fetch waiter requests from the database
    @GetMapping("/waiter-requests")
    public List<WaiterRequest> getWaiterRequests() {
        return waiterRequestService.getAllRequests();
    }

    // Fetch order times from the database
    @GetMapping("/order-times")
    public List<OrderTime> getOrderTimes() {
        return orderTimeService.getAllOrderTimes();
    }

    // Fetch order statuses from the database
    @GetMapping("/order-status")
    public List<OrderStatus> getOrderStatus() {
        return orderStatusService.getAllOrderStatus();
    }
}