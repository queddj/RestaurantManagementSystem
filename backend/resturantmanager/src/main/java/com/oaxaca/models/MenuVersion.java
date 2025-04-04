package com.oaxaca.models;

import jakarta.persistence.*;

/**
 * Represents a version of the menu, tracking the last update timestamp.
 * This entity can be used to manage and track changes to the menu over time.
 */
@Entity
public class MenuVersion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long lastUpdated;

    /**
     * Gets the timestamp of the last update to the menu.
     * 
     * @return the timestamp of the last update
     */
    public Long getLastUpdated() {
        return lastUpdated;
    }

    /**
     * Sets the timestamp for the last update to the menu.
     * 
     * @param lastUpdated the timestamp of the last update
     */
    public void setLastUpdated(Long lastUpdated) {
        this.lastUpdated = lastUpdated;
    }
}
