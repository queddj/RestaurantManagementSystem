package com.oaxaca.controllers;

import com.oaxaca.models.MenuSubCategory;
import com.oaxaca.services.MenuSubCategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/menu-sub-categories")
@CrossOrigin(origins = "http://localhost:3000")
public class MenuSubCategoryController {

    @Autowired
    private MenuSubCategoryService menuSubCategoryService;

    @GetMapping
    public List<MenuSubCategory> getAllMenuSubCategories() {
        return menuSubCategoryService.getAllMenuSubCategories();
    }

    @GetMapping("/{id}")
    public Optional<MenuSubCategory> getMenuSubCategoryById(@PathVariable int id) {
        return menuSubCategoryService.getMenuSubCategoryById(id);
    }

    @PostMapping
    public MenuSubCategory createMenuSubCategory(@RequestBody MenuSubCategory menuSubCategory) {
        return menuSubCategoryService.addMenuSubCategory(menuSubCategory);
    }

    @DeleteMapping("/{id}")
    public void deleteMenuSubCategory(@PathVariable int id) {
        menuSubCategoryService.deleteMenuSubCategory(id);
    }
}
