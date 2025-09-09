package com.example.School.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class PaidServicesController {

    @GetMapping("/paid-services")
    public String paidServices(Model model) {
        model.addAttribute("title", "Платные образовательные услуги");
        return "paid-services";
    }

}