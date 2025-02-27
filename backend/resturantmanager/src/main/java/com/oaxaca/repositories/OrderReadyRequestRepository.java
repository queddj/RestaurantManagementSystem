package com.oaxaca.repositories;

import com.oaxaca.models.OrderReadyRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderReadyRequestRepository extends JpaRepository<OrderReadyRequest, Long> {
    List<OrderReadyRequest> findByReadyFlagTrue(); // Fetch only active "ready" orders
}