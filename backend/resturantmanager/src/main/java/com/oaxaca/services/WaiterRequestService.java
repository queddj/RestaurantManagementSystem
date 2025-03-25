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

    // Create a new waiter request
    public WaiterRequest createWaiterRequest(WaiterRequest request) {
        return waiterRequestRepository.save(request);
    }

    // Retrieve all active waiter requests
    public List<WaiterRequest> getActiveRequests() {
        return waiterRequestRepository.findByActiveTrue();
    }
    
    //Retrieve all waiter requests
    public List<WaiterRequest> getAllWaiterRequests() {
    	return waiterRequestRepository.findAll();
    }

    // Cancel (clear) a waiter request by marking it inactive
    public WaiterRequest cancelWaiterRequest(Long requestId) {
        WaiterRequest request = waiterRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Waiter request not found"));
        request.setActive(false);
        return waiterRequestRepository.save(request);
    }
    
    // Delete all waiter requests for a specific order
    public void deleteByOrderId(Long orderId) {
        waiterRequestRepository.deleteByOrderId(orderId);
    }
}
