package com.oaxaca.controllers;

import com.oaxaca.models.OrderNotification;
import com.oaxaca.services.OrderNotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/order-notifications")
@CrossOrigin(origins = "http://localhost:3000")
public class OrderNotificationController {

    @Autowired
    private OrderNotificationService orderNotificationService;

    @GetMapping
    public List<OrderNotification> getAllOrderNotifications() {
        return orderNotificationService.getAllOrderNotifications();
    }

    @PostMapping
    public OrderNotification addOrderNotification(@RequestBody OrderNotification orderNotification) {
        return orderNotificationService.receiveOrderNotification(orderNotification);
    }

    @PutMapping("/{id}")
    public OrderNotification sendOrderNotification(@RequestBody OrderNotification orderNotification) {
        return orderNotificationService.sendOrderNotification(orderNotification);
    }

}

