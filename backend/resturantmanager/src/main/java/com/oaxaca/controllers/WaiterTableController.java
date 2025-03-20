// package com.oaxaca.controllers;

// import com.oaxaca.models.WaiterTable;
// import com.oaxaca.services.WaiterTableService;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.web.bind.annotation.*;

// import java.util.List;
// import java.util.Optional;

// @RestController
// @RequestMapping("/api/tables")
// @CrossOrigin(origins = "http://localhost:3000")

// public class WaiterTableController {
    
//     @Autowired
//     private WaiterTableService waiterTableService;

//     @PostMapping
//     public WaiterTable createWaiter(@RequestBody WaiterTable waiter) {
//         return waiterTableService.saveOrUpdateWaiter(waiter);
//     }

//     @GetMapping
//     public List<WaiterTable> getAllWaiters() {
//         return waiterTableService.getAllWaiters();
//     }

//     @GetMapping("/{id}")
//     public Optional<WaiterTable> getWaiterById(@PathVariable Long id) {
//         return waiterTableService.getWaiterById(id);
//     }

//     @PutMapping("/{id}/assignTables")
//     public WaiterTable assignTablesToWaiter(@PathVariable Long id, @RequestBody List<Long> tableIds) {
//         return waiterTableService.assignTablesToWaiter(id, tableIds);
//     }
// }

