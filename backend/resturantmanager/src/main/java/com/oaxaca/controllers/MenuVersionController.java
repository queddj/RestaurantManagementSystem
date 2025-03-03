package com.oaxaca.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.oaxaca.services.*;
import com.oaxaca.models.*;

import java.util.Map;

@RestController
@RequestMapping("/api/menu")
@CrossOrigin(origins = "http://localhost:3000")
public class MenuVersionController {

    @Autowired
    private MenuVersionService menuVersionService;

    @GetMapping("/version")
    public Long getLastUpdated() {
        return menuVersionService.getLastUpdated();
    }

    @PutMapping("/version")
    public void updateLastUpdated(@RequestBody Map<String, Long> requestBody) {
    Long lastUpdated = requestBody.get("lastUpdated");
    menuVersionService.updateLastUpdated(lastUpdated);
    }
}

