package com.example.School.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class NewsFourController {

    @GetMapping("/newsFourPage")
    public String newsFourPage(Model model) {
        model.addAttribute("title", "Итоги конкурсного отбора в 10 класс");
        return "newsFourPage";
    }

}