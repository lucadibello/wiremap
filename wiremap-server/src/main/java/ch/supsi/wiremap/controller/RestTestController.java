package ch.supsi.wiremap.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RestTestController {

    // Get mapping only for authorization testing
    @GetMapping("/test")
    public String test() {
        return "If you see this, you are authorized";
    }
}
