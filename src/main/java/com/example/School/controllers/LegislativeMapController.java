package com.example.School.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class LegislativeMapController {

    @GetMapping("/legislative-map")
    public String LegislativeMap(Model model) {
        model.addAttribute("title", "Законодательная карта");
        return "legislative-map";
    }

}