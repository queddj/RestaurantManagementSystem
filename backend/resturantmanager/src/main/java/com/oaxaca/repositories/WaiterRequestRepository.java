package com.oaxaca.repositories;

import com.oaxaca.models.WaiterRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WaiterRequestRepository extends JpaRepository<WaiterRequest, Long> {
    List<WaiterRequest> findByFlagTrue(); // Fetch all active waiter requests
}
