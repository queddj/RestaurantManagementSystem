package com.oaxaca.services;
import com.oaxaca.models.OrderNotification;
import com.oaxaca.repositories.OrderNotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.*;

@Service
public class OrderNotificationService {
	
	@Autowired
	private OrderNotificationRepository orderNotificationRepository;
	
    public List<OrderNotification> getAllOrderNotifications() {
        return orderNotificationRepository.findAll();
    }
	
	public List<OrderNotification> isOrderReady(){
		return orderNotificationRepository.findAll();
	}
	
	public OrderNotification receiveOrderNotification(OrderNotification order) {
		return (OrderNotification) orderNotificationRepository.findAll();
	}

    public OrderNotification sendOrderNotification(OrderNotification orderNotification) {
        return (OrderNotification) orderNotificationRepository.findAll();
    }
      


}
