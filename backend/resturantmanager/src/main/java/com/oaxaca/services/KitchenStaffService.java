package com.oaxaca.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.oaxaca.models.KitchenStaff;
import com.oaxaca.repositories.KitchenStaffRepository;

import java.util.List;
import java.util.Optional;

/**
 * Service class responsible for managing kitchen staff operations.
 * It interacts with the KitchenStaff repository to provide functionality such as fetching,
 * saving, and deleting kitchen staff records.
 */
@Service
public class KitchenStaffService {

    @Autowired
    private KitchenStaffRepository kitchenStaffRepository;

    /**
     * Retrieves all kitchen staff members from the database.
     * 
     * @return a list of all kitchen staff members
     */
    public List<KitchenStaff> getAllKitchenStaff() {
        return kitchenStaffRepository.findAll();
    }

    /**
     * Retrieves a kitchen staff member by their ID.
     * 
     * @param id the ID of the kitchen staff member to retrieve
     * @return an Optional containing the kitchen staff member if found, or empty if not
     */
    public Optional<KitchenStaff> getKitchenStaffById(Long id) {
        return kitchenStaffRepository.findById(id);
    }

    /**
     * Saves a new or updated kitchen staff member to the database.
     * 
     * @param staff the kitchen staff member to save
     * @return the saved kitchen staff member
     */
    public KitchenStaff saveKitchenStaff(KitchenStaff staff) {
        return kitchenStaffRepository.save(staff);
    }

    /**
     * Deletes a kitchen staff member from the database by their ID.
     * 
     * @param id the ID of the kitchen staff member to delete
     */
    public void deleteKitchenStaff(Long id) {
        kitchenStaffRepository.deleteById(id);
    }
}