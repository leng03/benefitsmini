package com.yorksolutions.benefitsmini;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.UUID;

@RestController
@RequestMapping("/")
public class BenefitsminiController {

    private BenefitsminiService benefitsminiService;

    @Autowired
    public BenefitsminiController(@NonNull BenefitsminiService benefitsminiService) {
        this.benefitsminiService = benefitsminiService;
    }

//    return whatever input/string I put in i.e. localhost:8080/?input=someString
    @CrossOrigin
    @GetMapping("/")
    String echo(@RequestParam String input) {
        return input;
    }

    @CrossOrigin
    @GetMapping("/login")
    Boolean login(@RequestParam String username, @RequestParam String password) {
        return benefitsminiService.login(username, password);
    }

    @CrossOrigin
    @GetMapping("/register")
    public void register(@RequestParam String username, @RequestParam String password) {
        benefitsminiService.register(username, password);
    }


}
