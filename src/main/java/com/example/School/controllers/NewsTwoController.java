package com.example.School.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class NewsTwoController {

    @GetMapping("/newsTwoPage")
    public String newsTwoPage(Model model) {
        model.addAttribute("title", "Билет в будущее");
        return "newsTwoPage";
    }

}