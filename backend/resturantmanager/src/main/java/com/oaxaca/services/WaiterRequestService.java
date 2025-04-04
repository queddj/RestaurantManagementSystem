package com.oaxaca.services;

import com.oaxaca.models.WaiterRequest;
import com.oaxaca.repositories.WaiterRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * Service class that provides business logic for managing waiter requests.
 * Includes methods to create, retrieve, cancel, and delete waiter requests.
 */
@Service
public class WaiterRequestService {

    @Autowired
    private WaiterRequestRepository waiterRequestRepository;

    /**
     * Creates a new waiter request.
     *
     * @param request the WaiterRequest object to be created
     * @return the saved WaiterRequest object
     */
    public WaiterRequest createWaiterRequest(WaiterRequest request) {
        return waiterRequestRepository.save(request);
    }

    /**
     * Retrieves all active waiter requests.
     * An active request is defined as a request where the "active" field is true.
     *
     * @return a list of active WaiterRequest objects
     */
    public List<WaiterRequest> getActiveRequests() {
        return waiterRequestRepository.findByActiveTrue();
    }

    /**
     * Retrieves all waiter requests, regardless of their status.
     *
     * @return a list of all WaiterRequest objects
     */
    public List<WaiterRequest> getAllWaiterRequests() {
        return waiterRequestRepository.findAll();
    }

    /**
     * Cancels a specific waiter request by marking it as inactive.
     *
     * @param requestId the ID of the waiter request to be canceled
     * @return the updated WaiterRequest object with the active status set to false
     * @throws RuntimeException if the request with the specified ID is not found
     */
    public WaiterRequest cancelWaiterRequest(Long requestId) {
        WaiterRequest request = waiterRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Waiter request not found"));
        request.setActive(false);
        return waiterRequestRepository.save(request);
    }

    /**
     * Deletes all waiter requests associated with a specific order ID.
     *
     * @param orderId the ID of the order whose associated waiter requests will be deleted
     */
    public void deleteByOrderId(Long orderId) {
        waiterRequestRepository.deleteByOrderId(orderId);
    }
}