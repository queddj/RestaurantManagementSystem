package com.oaxaca.controllers;

import com.oaxaca.models.MenuItem;
import com.oaxaca.models.UnavailableItem;
import com.oaxaca.services.MenuItemService;
import com.oaxaca.repositories.UnavailableItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;


import java.util.List;
import java.util.Optional;
import java.util.Map;

@RestController
@RequestMapping("/api/menu")
@CrossOrigin(origins = "http://localhost:3000")
public class MenuItemController {

    @Autowired
    private MenuItemService menuItemService;
    
    @Autowired
    private UnavailableItemRepository unavailableItemRepository;

    @GetMapping
    public List<MenuItem> getAllMenuItems() {
        return menuItemService.getAllMenuItems();
    }

    @GetMapping("/{id}")
    public Optional<MenuItem> getMenuItemById(@PathVariable int id) {
        return menuItemService.getMenuItemById(id);
    }

    @GetMapping("/unavailable-items")
    public List<UnavailableItem> getUnavailableItems() {
        return unavailableItemRepository.findAll();
    }


    @PostMapping
    public MenuItem addMenuItem(@RequestBody MenuItem menuItem) {
        return menuItemService.addMenuItem(menuItem);
    }

    // @PutMapping("/{id}")
    // public MenuItem updateMenuItem(@PathVariable int id, @RequestBody MenuItem updatedItem) {
    //     return menuItemService.updateMenuItem(id, updatedItem);
    // }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateMenuItem(@PathVariable int id, @RequestBody Map<String, Object> updates) {
        try {
            MenuItem updatedMenuItem = menuItemService.updateMenuItem(id, updates);
            return ResponseEntity.ok(updatedMenuItem);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Menu item not found");
        }
    }

    @DeleteMapping("/{id}")
    public void deleteMenuItem(@PathVariable int id) {
        menuItemService.deleteMenuItem(id);
    }

    @PostMapping("/unavailable-items")
    public void markAsUnavailable(@RequestBody Map<String, Integer> body) {
        int menuID = body.get("menuID");
        menuItemService.markAsUnavailable(menuID);
    }

    // @PostMapping("/unavailable-items")
    // public void markAsUnavailable(@RequestBody MenuItem menuItem) {
    //     menuItemService.markAsUnavailable(menuItem.getMenuID());
    // }
    
    // @PostMapping("/unavailable-items")
    // public void markAsUnavailable(@PathVariable int id) {
    //     menuItemService.markAsUnavailable(id);
    // }

    @DeleteMapping("/unavailable-items")
    public void markAsAvailable(@RequestBody Map<String, Integer> body) {
        int menuID = body.get("menuID");
        menuItemService.markAsAvailable(menuID);
    }


    // @DeleteMapping("/unavailable-items")
    // public void markAsAvailable(@RequestBody MenuItem menuItem) {
    //     menuItemService.markAsAvailable(menuItem.getMenuID());
    // }

    // @DeleteMapping("/unavailable-items")
    // public void markAsAvailable(@PathVariable int id) {
    //     menuItemService.markAsAvailable(id);
    // }
}
