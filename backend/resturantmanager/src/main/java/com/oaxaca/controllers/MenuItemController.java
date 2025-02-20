package com.oaxaca.controllers;

import com.oaxaca.models.MenuItem;
import com.oaxaca.models.UnavailableItem;
import com.oaxaca.services.MenuItemService;
import com.oaxaca.repositories.UnavailableItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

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

    @PostMapping
    public MenuItem addMenuItem(@RequestBody MenuItem menuItem) {
        return menuItemService.addMenuItem(menuItem);
    }

    @PutMapping("/{id}")
    public MenuItem updateMenuItem(@PathVariable int id, @RequestBody MenuItem updatedItem) {
        return menuItemService.updateMenuItem(id, updatedItem);
    }

    @DeleteMapping("/{id}")
    public void deleteMenuItem(@PathVariable int id) {
        menuItemService.deleteMenuItem(id);
    }
    
    @PostMapping("/{id}/unavailable")
    public void markAsUnavailable(@PathVariable int id) {
        menuItemService.markAsUnavailable(id);
    }

    @DeleteMapping("/{id}/unavailable")
    public void markAsAvailable(@PathVariable int id) {
        menuItemService.markAsAvailable(id);
    }


}
