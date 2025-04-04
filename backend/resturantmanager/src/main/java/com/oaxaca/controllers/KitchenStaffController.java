package com.oaxaca.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.oaxaca.models.KitchenStaff;
import com.oaxaca.services.KitchenStaffService;

import java.util.List;
import java.util.Optional;

/**
 * REST controller for managing kitchen staff.
 */
@RestController
@RequestMapping("/api/kitchen-staff")
public class KitchenStaffController {

    private final KitchenStaffService kitchenStaffService;

/**
 * 
 */
    @Autowired
    public KitchenStaffController(KitchenStaffService kitchenStaffService) {
        this.kitchenStaffService = kitchenStaffService;
    }

    @GetMapping
    public List<KitchenStaff> getAllKitchenStaff() {
        return kitchenStaffService.getAllKitchenStaff();
    }

    @GetMapping("/{id}")
    public ResponseEntity<KitchenStaff> getKitchenStaffById(@PathVariable Long id) {
        Optional<KitchenStaff> staff = kitchenStaffService.getKitchenStaffById(id);
        return staff.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public KitchenStaff createKitchenStaff(@RequestBody KitchenStaff kitchenStaff) {
        return kitchenStaffService.saveKitchenStaff(kitchenStaff);
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteKitchenStaff(@PathVariable Long id) {
        if (kitchenStaffService.getKitchenStaffById(id).isPresent()) {
            kitchenStaffService.deleteKitchenStaff(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
