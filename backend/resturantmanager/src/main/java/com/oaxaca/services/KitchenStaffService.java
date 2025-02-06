package com.oaxaca.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.oaxaca.models.KitchenStaff;
import com.oaxaca.repositories.KitchenStaffRepository;

import java.util.List;
import java.util.Optional;

@Service
public class KitchenStaffService {

    @Autowired
    private KitchenStaffRepository kitchenStaffRepository;

    public List<KitchenStaff> getAllKitchenStaff() {
        return kitchenStaffRepository.findAll();
    }

    public Optional<KitchenStaff> getKitchenStaffById(Long id) {
        return kitchenStaffRepository.findById(id);
    }

    // Save a new or updated kitchen staff member
    public KitchenStaff saveKitchenStaff(KitchenStaff staff) {
        return kitchenStaffRepository.save(staff);
    }

    public void deleteKitchenStaff(Long id) {
        kitchenStaffRepository.deleteById(id);
    }
}
