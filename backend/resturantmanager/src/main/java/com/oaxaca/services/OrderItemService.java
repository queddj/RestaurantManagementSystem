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
    public OrderItemRepository orderItemRepository;

    

}
