package com.oaxaca.services;

import com.oaxaca.models.MenuFilter;
import com.oaxaca.repositories.MenuFilterRepository;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class MenuFilterService {

    @Autowired
    private MenuFilterRepository menuFilterRepository;

    public List<MenuFilter> filterMenuItems() {
        return menuFilterRepository.findAll();
    }

    public List<MenuFilter> filterMenuItemsByPrice(double price) {
        return menuFilterRepository.findAll();
    }

    public List<MenuFilter> filterMenuItemsByVegan(boolean vegan) {
        return menuFilterRepository.findAll();
    }

    public List<MenuFilter> filterMenuItemsByVegetarian(boolean vegetarian) {
        return menuFilterRepository.findAll();
    }


}
