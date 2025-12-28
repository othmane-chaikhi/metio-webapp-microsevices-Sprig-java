package com.meteo.gateway.controller;

import org.springframework.core.io.ClassPathResource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Mono;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@RestController
public class IndexController {
    
    @GetMapping(value = {"/", "/index.html"}, produces = MediaType.TEXT_HTML_VALUE)
    public Mono<ResponseEntity<String>> index() {
        try {
            ClassPathResource resource = new ClassPathResource("static/index.html");
            String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
            return Mono.just(ResponseEntity.ok()
                    .contentType(MediaType.valueOf(MediaType.TEXT_HTML_VALUE))
                    .body(content));
        } catch (IOException e) {
            return Mono.just(ResponseEntity.notFound().build());
        }
    }
}

