package com.oaxaca.services;

import com.oaxaca.models.MenuItem;
import com.oaxaca.models.UnavailableItem;
import com.oaxaca.repositories.UnavailableItemRepository;
import com.oaxaca.repositories.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.Map;

@Service
public class MenuItemService {

    @Autowired
    private MenuItemRepository menuItemRepository;
    
    @Autowired
    private UnavailableItemRepository unavailableItemRepository;
    

   

    public List<MenuItem> getAllMenuItems() {
        return menuItemRepository.findAll();
    }

    public Optional<MenuItem> getMenuItemById(int id) {
        return menuItemRepository.findById(id);
    }

    public MenuItem addMenuItem(MenuItem menuItem) {
        return menuItemRepository.save(menuItem);
    }

    // public MenuItem updateMenuItem(int id, MenuItem updatedItem) {
    //     return menuItemRepository.findById(id)
    //             .map(item -> {
    //                 item.setName(updatedItem.getName());
    //                 item.setPrice(updatedItem.getPrice());
    //                 item.setDescription(updatedItem.getDescription());
    //                 return menuItemRepository.save(item);
    //             }).orElseThrow(() -> new RuntimeException("Menu item not found"));
    // }

    public MenuItem updateMenuItem(int id, Map<String, Object> updates) {
        return menuItemRepository.findById(id)
            .map(existingItem -> {
                updates.forEach((key, value) -> {
                    switch (key) {
                        case "name":
                            existingItem.setName((String) value);
                            break;
                        case "price":
                            existingItem.setPrice(Float.parseFloat((value.toString())));
                            break;
                        case "description":
                            existingItem.setDescription((String) value);
                            break;
                    }
                });
                return menuItemRepository.save(existingItem);
            }).orElseThrow(() -> new RuntimeException("Menu item not found"));
    }
    

    public void deleteMenuItem(int id) {
        menuItemRepository.deleteById(id);
    }

    @Transactional
    public void markAsUnavailable(int menuID) {
        MenuItem menuItem = menuItemRepository.findById(menuID).orElse(null);

        if (!unavailableItemRepository.existsByMenuItem(menuItem)) {
                UnavailableItem unavailableItem = new UnavailableItem(menuItem);
                unavailableItemRepository.save(unavailableItem);
        }else {
        throw new IllegalStateException("Menu item not found with ID: " + menuID);
        }
    }
    // Mark item as available
    @Transactional
    public void markAsAvailable(int menuID) {
        unavailableItemRepository.deleteByMenuItem_MenuID(menuID);
    }
}
