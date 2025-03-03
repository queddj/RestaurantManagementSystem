package com.oaxaca.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.oaxaca.models.*;
import com.oaxaca.repositories.*;

import java.util.List;

@Service
public class MenuVersionService {

    @Autowired
    private MenuVersionRepository menuVersionRepository;

    // Get the current lastUpdated timestamp from the database
    public Long getLastUpdated() {
        // Assuming there is only one entry in the table or you want the first entry
        return menuVersionRepository.findAll().stream()
            .findFirst()
            .map(MenuVersion::getLastUpdated)
            .orElse(0L); // Default to 0 if no entry is found
    }

    public void updateLastUpdated(Long newTimestamp) {
        List<MenuVersion> versions = menuVersionRepository.findAll();

        if (versions.isEmpty()) {
            MenuVersion menuVersion = new MenuVersion();
            menuVersion.setLastUpdated(newTimestamp);
            menuVersionRepository.save(menuVersion);
            // throw new IllegalStateException("No MenuVersion entry found!"); 
        } else {
            MenuVersion menuVersion = versions.get(0);
            menuVersion.setLastUpdated(newTimestamp);
            menuVersionRepository.save(menuVersion);
        }
    }
}
