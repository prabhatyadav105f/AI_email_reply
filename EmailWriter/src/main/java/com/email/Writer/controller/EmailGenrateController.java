package com.email.Writer.controller;

import com.email.Writer.service.EmailGenrateService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/email")
@CrossOrigin(origins = {"http://localhost:5173", "https://mail.google.com"})
public class EmailGenrateController {
    private final EmailGenrateService emailGenrateService;

    public EmailGenrateController(EmailGenrateService emailGenrateService) {
        this.emailGenrateService = emailGenrateService;
    }

    @PostMapping("/generates")
    public ResponseEntity<String> generateEmail(@RequestBody EmailRequest emailRequest){
        System.out.println("request aayi toh hain");
        String response=emailGenrateService.generateEmailReply(emailRequest);
        return ResponseEntity.ok(response);
    }
}
