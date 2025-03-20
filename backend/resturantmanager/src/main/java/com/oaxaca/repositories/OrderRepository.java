package com.oaxaca.repositories;

import com.oaxaca.models.Order;
import com.oaxaca.models.OrderStatus;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByStatus(OrderStatus status);
    Optional<Order> findByOrderId(Long orderId);
    List<Order> findByUserUserId(Long userId);
}
