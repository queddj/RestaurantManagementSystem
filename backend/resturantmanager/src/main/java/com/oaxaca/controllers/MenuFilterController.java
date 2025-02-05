package com.oaxaca.controllers;

import com.oaxaca.models.MenuFilter;
import com.oaxaca.services.MenuFilterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/menuFilter")
@CrossOrigin(origins = "http://localhost:3000")

public class MenuFilterController {

    @Autowired
    private MenuFilterService menuFilterService;
    
    @GetMapping
    public List<MenuFilter> getFilteredItems() {
        return menuFilterService.filterMenuItems();
    }

}
