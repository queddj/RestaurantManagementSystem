package com.oaxaca.services;

import com.oaxaca.models.MenuItem;
import com.oaxaca.repositories.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MenuItemService {

    @Autowired
    private MenuItemRepository menuItemRepository;

    public List<MenuItem> getAllMenuItems() {
        return menuItemRepository.findAll();
    }

    public Optional<MenuItem> getMenuItemById(int id) {
        return menuItemRepository.findById(id);
    }

    public MenuItem addMenuItem(MenuItem menuItem) {
        return menuItemRepository.save(menuItem);
    }

    public MenuItem updateMenuItem(int id, MenuItem updatedItem) {
        return menuItemRepository.findById(id)
                .map(item -> {
                    item.setName(updatedItem.getName());
                    item.setPrice(updatedItem.getPrice());
                    item.setVegan(updatedItem.isVegan());
                    item.setVegetarian(updatedItem.isVegetarian());
                    item.setGlutenFree(updatedItem.isGlutenFree());
                    item.setDescription(updatedItem.getDescription());
                    item.setCategory(updatedItem.getCategory());
                    item.setSubcategory(updatedItem.getSubcategory());
                    item.setCalories(updatedItem.getCalories());
                    return menuItemRepository.save(item);
                }).orElseThrow(() -> new RuntimeException("Menu item not found"));
    }

    public void deleteMenuItem(int id) {
        menuItemRepository.deleteById(id);
    }
}
