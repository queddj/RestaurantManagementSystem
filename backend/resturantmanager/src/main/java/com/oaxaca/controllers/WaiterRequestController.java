package com.oaxaca.controllers;

import com.oaxaca.models.WaiterRequest;
import com.oaxaca.services.WaiterRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/waiter-requests")
@CrossOrigin(origins = "http://localhost:3000")
public class WaiterRequestController {

    @Autowired
    private WaiterRequestService waiterRequestService;

    // Create a new waiter request (e.g., when a waiter clicks "Request Help")
    @PostMapping
    public ResponseEntity<WaiterRequest> createWaiterRequest(@RequestBody WaiterRequest request) {
        WaiterRequest createdRequest = waiterRequestService.createWaiterRequest(request);
        return ResponseEntity.ok(createdRequest);
        
    }
    
 // Fetch all waiter requests for the Manager Dashboard
    @GetMapping("api/waiter-requests/all")
    public ResponseEntity<List<WaiterRequest>> getAllWaiterRequests() {
        List<WaiterRequest> waiterRequests = waiterRequestService.getAllWaiterRequests();
        return ResponseEntity.ok(waiterRequests);
    }

    // Get all active waiter requests for display on dashboards
    @GetMapping("/active")
    public ResponseEntity<List<WaiterRequest>> getActiveRequests() {
        List<WaiterRequest> activeRequests = waiterRequestService.getActiveRequests();
        return ResponseEntity.ok(activeRequests);
    }

    // Cancel (clear) a waiter request – for example, when the requester cancels their help request
    @PutMapping("/clear/{id}")
    public ResponseEntity<WaiterRequest> clearWaiterRequest(@PathVariable Long id) {
        WaiterRequest clearedRequest = waiterRequestService.cancelWaiterRequest(id);
        return ResponseEntity.ok(clearedRequest);
    }
    
    
}
