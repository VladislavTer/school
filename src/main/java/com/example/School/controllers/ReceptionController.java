package com.example.School.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class ReceptionController {

    @GetMapping("/reception")
    public String reception(Model model) {
        model.addAttribute("title", "Приём в школу");
        return "reception";
    }

}