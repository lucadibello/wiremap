package ch.supsi.wiremap.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Objects;

@RestController
public class RestTestController {

    // Get mapping only for authorization testing
    @GetMapping("/pcap")
    public String test() {
        return "OK";
    }
}
