package com.oaxaca.controllers;

import com.oaxaca.models.WaiterRequest;
import com.oaxaca.services.WaiterRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/waiter-requests")
@CrossOrigin(origins = "http://localhost:3000") // Allow frontend access
public class WaiterRequestController {
    @Autowired
    private WaiterRequestService waiterRequestService;

    // Allow any user to request a waiter
    @PostMapping("/call")
    public WaiterRequest callWaiter(@RequestBody WaiterRequest request) {
        return waiterRequestService.createWaiterRequest(request.getUserId(), request.getUsername());
    }

    // Fetch all active waiter requests
    @GetMapping("/active")
    public List<WaiterRequest> getActiveRequests() {
        return waiterRequestService.getActiveRequests();
    }

    // Clear a request after being handled
    @DeleteMapping("/clear/{id}")
    public void clearRequest(@PathVariable Long id) {
        waiterRequestService.clearRequest(id);
    }
}
