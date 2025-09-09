package com.example.School.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class NewsThreeController {

    @GetMapping("/newsThreePage")
    public String newsThreePage(Model model) {
        model.addAttribute("title", "Билет в будущее");
        return "newsThreePage";
    }

}