package com.oaxaca.services;

import com.oaxaca.models.MenuCategory;
import com.oaxaca.repositories.MenuCategoryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MenuCategoryService {

    @Autowired
    private MenuCategoryRepository menuCategoryRepository;

    public List<MenuCategory> getAllMenuCategories() {
        return menuCategoryRepository.findAll();
    }

    public Optional<MenuCategory> getMenuCategoryById(int id) {
        return menuCategoryRepository.findById(id);
    }

    public MenuCategory addMenuCategory(MenuCategory menuCategory) {
        return menuCategoryRepository.save(menuCategory);
    }

    public void deleteMenuCategory(int id) {
        menuCategoryRepository.deleteById(id);
    }
}
