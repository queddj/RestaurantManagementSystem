package com.oaxaca.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.oaxaca.services.*;

import java.util.Map;

/**
 * REST Controller for managing the menu version.
 * Provides endpoints for retrieving and updating the last updated timestamp of the menu.
 */
@RestController
@RequestMapping("/api/menu")
@CrossOrigin(origins = "http://localhost:3000")
public class MenuVersionController {

    @Autowired
    private MenuVersionService menuVersionService;

    /**
     * Retrieves the last updated timestamp of the menu.
     *
     * @return the last updated timestamp as a Long value
     */
    @GetMapping("/version")
    public Long getLastUpdated() {
        return menuVersionService.getLastUpdated();
    }

    /**
     * Updates the last updated timestamp of the menu.
     *
     * @param requestBody a map containing the key "lastUpdated" with the new timestamp value
     */
    @PutMapping("/version")
    public void updateLastUpdated(@RequestBody Map<String, Long> requestBody) {
        Long lastUpdated = requestBody.get("lastUpdated");
        menuVersionService.updateLastUpdated(lastUpdated);
    }
}
