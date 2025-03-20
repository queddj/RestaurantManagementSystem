// package com.oaxaca.services;

// import com.oaxaca.models.WaiterTable;
// import com.oaxaca.repositories.WaiterTableRepository;
// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.Optional;

// @Service
// public class WaiterTableService {

//     @Autowired
//     private WaiterTableRepository waiterTableRepository;

//     public List<WaiterTable> getAllWaiters() {
//         return waiterTableRepository.findAll();
//     }

//     public Optional<WaiterTable> getWaiterById(Long id) {
//         return waiterTableRepository.findById(id);
//     }

//     public WaiterTable assignTablesToWaiter(Long waiterId, List<Long> tableIds) {
//         Optional<WaiterTable> waiterOpt = waiterTableRepository.findById(waiterId);
//         if (waiterOpt.isPresent()) {
//             WaiterTable waiter = waiterOpt.get();
//             List<WaiterTable> tablesToRemove = waiterTableRepository.findAllById(tableIds);
//             if (tablesToRemove.size() != tableIds.size()) {
//                 throw new IllegalArgumentException("One or more tables were not found");
//             }
//             waiter.setTables(null);
//             return waiterTableRepository.save(waiter);
//             } else {
//                 throw new IllegalArgumentException("Waiter not found with ID: " + waiterId);
//         }
//     }

//     @SuppressWarnings("unlikely-arg-type")
//     public WaiterTable unassignTablesFromWaiter(Long waiterId, List<Long> tableIds) {
//         Optional<WaiterTable> waiterOpt = waiterTableRepository.findById(waiterId);
//         if (waiterOpt.isPresent()) {
//             WaiterTable waiter = waiterOpt.get();
//             List<WaiterTable> tablesToRemove = waiterTableRepository.findAllById(tableIds);
//             if (tablesToRemove.size() != tableIds.size()) {
//                 throw new IllegalArgumentException("One or more tables were not found");
//             }
//             waiter.getTables().removeAll(tablesToRemove);
//             return waiterTableRepository.save(waiter);
//             } else {
//                 throw new IllegalArgumentException("Waiter not found with ID: " + waiterId);
//         }
//     }

//     public WaiterTable saveOrUpdateWaiter(WaiterTable waiter) {
//         return waiterTableRepository.save(waiter);
//     }

// }
