package com.email.Writer.controller;

import lombok.Data;

@Data
public class EmailRequest {
    private String emailContent;
    private String tone;

}
