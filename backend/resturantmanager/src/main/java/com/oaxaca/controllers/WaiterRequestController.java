package com.oaxaca.controllers;

import com.oaxaca.models.WaiterRequest;
import com.oaxaca.services.WaiterRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * REST controller for managing waiter requests.
 * Provides endpoints to create, retrieve, and cancel waiter requests.
 */
@RestController
@RequestMapping("/api/waiter-requests")
@CrossOrigin(origins = "http://localhost:3000")
public class WaiterRequestController {

    @Autowired
    private WaiterRequestService waiterRequestService;

    /**
     * Creates a new waiter request, typically when a waiter clicks "Request Help".
     *
     * @param request the WaiterRequest object containing the details of the request
     * @return a ResponseEntity containing the created WaiterRequest
     */
    @PostMapping
    public ResponseEntity<WaiterRequest> createWaiterRequest(@RequestBody WaiterRequest request) {
        WaiterRequest createdRequest = waiterRequestService.createWaiterRequest(request);
        return ResponseEntity.ok(createdRequest);
    }
    
    /**
     * Retrieves all waiter requests, typically for the Manager Dashboard.
     *
     * @return a ResponseEntity containing a list of all WaiterRequest objects
     */
    @GetMapping("api/waiter-requests/all")
    public ResponseEntity<List<WaiterRequest>> getAllWaiterRequests() {
        List<WaiterRequest> waiterRequests = waiterRequestService.getAllWaiterRequests();
        return ResponseEntity.ok(waiterRequests);
    }

    /**
     * Retrieves all active waiter requests, typically for display on dashboards.
     *
     * @return a ResponseEntity containing a list of active WaiterRequest objects
     */
    @GetMapping("/active")
    public ResponseEntity<List<WaiterRequest>> getActiveRequests() {
        List<WaiterRequest> activeRequests = waiterRequestService.getActiveRequests();
        return ResponseEntity.ok(activeRequests);
    }

    /**
     * Cancels (clears) a waiter request, for example, when the requester cancels their help request.
     *
     * @param id the id of the waiter request to cancel
     * @return a ResponseEntity containing the updated WaiterRequest after cancellation
     */
    @PutMapping("/clear/{id}")
    public ResponseEntity<WaiterRequest> clearWaiterRequest(@PathVariable Long id) {
        WaiterRequest clearedRequest = waiterRequestService.cancelWaiterRequest(id);
        return ResponseEntity.ok(clearedRequest);
    }
}