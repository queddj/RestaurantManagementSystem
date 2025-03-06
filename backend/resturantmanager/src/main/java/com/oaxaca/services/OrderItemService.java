package com.oaxaca.services;
import com.oaxaca.controllers.*;
import com.oaxaca.models.*;
import com.oaxaca.repositories.OrderItemRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.*;

import java.util.*;

@Service
public class OrderItemService {

    @Autowired
    public OrderItemService orderItemService;

    @Autowired
	private OrderItemRepository orderItemRepository;
	
    public List<OrderItem> getAllOrderItems() {
        return orderItemRepository.findAll();
    }
	
	public Optional<OrderItem> isOrderItemAvailable(Long id){
        return orderItemRepository.findById(id);
	}

    public void deleteOrderItem(Long id) {
        orderItemRepository.deleteById(id);
    }
}
