package com.example.School.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class NewsController {

    @GetMapping("/newsPage")
    public String newsPage(Model model) {
        model.addAttribute("title", "Фестиваль «Карамель»");
        return "newsPage";
    }

}