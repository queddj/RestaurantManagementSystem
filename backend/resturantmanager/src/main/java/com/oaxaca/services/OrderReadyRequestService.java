package com.oaxaca.services;

import com.oaxaca.models.OrderReadyRequest;
import com.oaxaca.repositories.OrderReadyRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderReadyRequestService {
    @Autowired
    private OrderReadyRequestRepository orderReadyRequestRepository;

    // Mark an order as ready
    public OrderReadyRequest markOrderAsReady(Long orderId, Long userId) {
        OrderReadyRequest request = new OrderReadyRequest(orderId, userId, true);
        return orderReadyRequestRepository.save(request);
    }

    // Fetch all active "ready" orders
    public List<OrderReadyRequest> getReadyOrders() {
        return orderReadyRequestRepository.findByFlagTrue();
    }

    // Clear an order after a waiter picks it up
    public void clearReadyOrder(Long id) {
        orderReadyRequestRepository.deleteById(id);
    }
}