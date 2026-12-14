package com.srinithi.portfolio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ContactMessageRequest {

    @NotBlank(message = "Please enter your name.")
    private String name;

    @NotBlank(message = "Please enter your email address.")
    @Pattern(
        regexp = "^[A-Za-z0-9._%+-]+@gmail\\.com$",
        message = "Please enter a valid Gmail address ending with @gmail.com."
    )
    private String email;

    @NotBlank(message = "Please enter a subject.")
    private String subject;

    @NotBlank(message = "Please enter your message.")
    @Size(min = 10, message = "Please enter a message with at least 10 characters.")
    private String message;
}