package com.oaxaca.services;

import com.oaxaca.models.WaiterTable;
import com.oaxaca.repositories.WaiterTableRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class WaiterTableService {

    @Autowired
    private WaiterTableRepository waiterTableRepository;

    public List<WaiterTable> getAllWaiters() {
        return waiterTableRepository.findAll();
    }

    public Optional<WaiterTable> getWaiterById(Long id) {
        return waiterTableRepository.findById(id);
    }

    public WaiterTable assignTablesToWaiter(Long waiterId, List<Long> tableIds) {
        Optional<WaiterTable> waiterOpt = waiterTableRepository.findById(waiterId);
        if (waiterOpt.isPresent()) {
            WaiterTable waiter = waiterOpt.get();
            return waiterTableRepository.save(waiter);
        }
        return null;
    }

    public WaiterTable saveOrUpdateWaiter(WaiterTable waiter) {
        return waiterTableRepository.save(waiter);
    }

}
