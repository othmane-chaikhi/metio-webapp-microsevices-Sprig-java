package com.meteo.gateway.controller;

import org.springframework.core.io.ClassPathResource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Mono;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@RestController
public class StaticResourceController {
    
    @GetMapping(value = "/assets/css/{filename}", produces = "text/css")
    public Mono<ResponseEntity<String>> getCss(@PathVariable String filename) {
        try {
            ClassPathResource resource = new ClassPathResource("static/assets/css/" + filename);
            if (!resource.exists()) {
                return Mono.just(ResponseEntity.notFound().build());
            }
            String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
            return Mono.just(ResponseEntity.ok()
                    .contentType(MediaType.valueOf("text/css"))
                    .body(content));
        } catch (IOException e) {
            return Mono.just(ResponseEntity.notFound().build());
        }
    }
    
    @GetMapping(value = "/assets/js/{filename}", produces = "application/javascript")
    public Mono<ResponseEntity<String>> getJs(@PathVariable String filename) {
        try {
            ClassPathResource resource = new ClassPathResource("static/assets/js/" + filename);
            if (!resource.exists()) {
                return Mono.just(ResponseEntity.notFound().build());
            }
            String content = new String(resource.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
            return Mono.just(ResponseEntity.ok()
                    .contentType(MediaType.valueOf("application/javascript"))
                    .body(content));
        } catch (IOException e) {
            return Mono.just(ResponseEntity.notFound().build());
        }
    }
}

