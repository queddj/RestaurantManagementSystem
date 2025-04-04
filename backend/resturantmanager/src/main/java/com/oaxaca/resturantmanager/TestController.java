package com.oaxaca.resturantmanager;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller // This indicates that the class is a controller
@RequestMapping(path = "/api/tests") // This means URLs will start with /api/tests
public class TestController {

    @Autowired // This auto-injects the TestRepository bean
    private TestRepository testRepository;

    // Endpoint to add a new Test record (POST request)
    @PostMapping(path = "/add") // Maps POST requests to /api/tests/add
    public @ResponseBody String addNewTest(@RequestParam String name, @RequestParam String email) {
        Test test = new Test();
        test.setName(name);
        test.setEmail(email);
        testRepository.save(test);
        return "Saved";
    }

    // Endpoint to get all Test records (GET request)
    @GetMapping(path = "/all") // Maps GET requests to /api/tests/all
    public @ResponseBody Iterable<Test> getAllTests() {
        // Returns all Test records as JSON or XML
        return testRepository.findAll();
    }
    
    @GetMapping("/status")
    public String checkStatus() {
        return "Application is up and running!";
    }
}
