package com.oaxaca.services;

import com.oaxaca.models.WaiterRequest;
import com.oaxaca.repositories.WaiterRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class WaiterRequestService {
    @Autowired
    private WaiterRequestRepository waiterRequestRepository;

    // Create a request for any logged-in user
    public WaiterRequest createWaiterRequest(Long userId, String username) {
        WaiterRequest request = new WaiterRequest(null, userId, username, true);
        return waiterRequestRepository.save(request);
    }

    // Fetch all active requests
    public List<WaiterRequest> getActiveRequests() {
        return waiterRequestRepository.findByFlagTrue();
    }

    // Clear a waiter request
    public void clearRequest(Long id) {
        waiterRequestRepository.deleteById(id);
    }
}
