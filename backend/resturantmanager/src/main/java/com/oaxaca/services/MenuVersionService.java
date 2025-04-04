package com.oaxaca.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.oaxaca.models.*;
import com.oaxaca.repositories.*;

import java.util.List;

/**
 * Service class responsible for managing menu version-related operations.
 * It provides functionality to get and update the last updated timestamp for the menu version.
 */
@Service
public class MenuVersionService {

    @Autowired
    private MenuVersionRepository menuVersionRepository;

    /**
     * Retrieves the last updated timestamp of the menu version from the database.
     * It assumes that there is only one entry in the table or returns the first entry.
     * If no entry is found, it defaults to returning 0.
     * 
     * @return the last updated timestamp, or 0 if no entry is found
     */
    public Long getLastUpdated() {
        // Assuming there is only one entry in the table or you want the first entry
        return menuVersionRepository.findAll().stream()
            .findFirst()
            .map(MenuVersion::getLastUpdated)
            .orElse(0L); // Default to 0 if no entry is found
    }

    /**
     * Updates the last updated timestamp of the menu version in the database.
     * If no entry exists, a new menu version entry will be created with the provided timestamp.
     * 
     * @param newTimestamp the new timestamp to set as the last updated time
     */
    public void updateLastUpdated(Long newTimestamp) {
        List<MenuVersion> versions = menuVersionRepository.findAll();

        if (versions.isEmpty()) {
            // Create a new MenuVersion entry if no entries are found
            MenuVersion menuVersion = new MenuVersion();
            menuVersion.setLastUpdated(newTimestamp);
            menuVersionRepository.save(menuVersion);
        } else {
            // Update the first found MenuVersion entry with the new timestamp
            MenuVersion menuVersion = versions.get(0);
            menuVersion.setLastUpdated(newTimestamp);
            menuVersionRepository.save(menuVersion);
        }
    }
}