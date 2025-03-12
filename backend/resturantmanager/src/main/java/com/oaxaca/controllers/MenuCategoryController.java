package com.oaxaca.controllers;

import com.oaxaca.models.MenuCategory;
import com.oaxaca.services.MenuCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/menu-categories")
@CrossOrigin(origins = "http://localhost:3000")
public class MenuCategoryController {

    @Autowired
    private MenuCategoryService menuCategoryService;

    @GetMapping
    public List<MenuCategory> getAllMenuCategories() {
    	System.out.println("Fetched categories: " + menuCategoryService.getAllMenuCategories());
        return menuCategoryService.getAllMenuCategories();
    }

    @GetMapping("/{id}")
    public Optional<MenuCategory> getMenuCategoryById(@PathVariable int id) {
        return menuCategoryService.getMenuCategoryById(id);
    }

    @PostMapping
    public MenuCategory createMenuCategory(@RequestBody MenuCategory menuCategory) {
        return menuCategoryService.addMenuCategory(menuCategory);
    }

    @DeleteMapping("/{id}")
    public void deleteMenuCategory(@PathVariable int id) {
        menuCategoryService.deleteMenuCategory(id);
    }
}
