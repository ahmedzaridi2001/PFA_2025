package com.example.pdf_sender.whatsapp;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Service
public class WhatsAppSenderService {

    @Value("${whatsapp.api-url}")
    private String apiUrl;

    @Value("${whatsapp.token}")
    private String token;

    public void sendTextMessage(String recipientNumber, String message) {
        RestTemplate restTemplate = new RestTemplate();

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(token);
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> body = new HashMap<>();
        body.put("messaging_product", "whatsapp");
        body.put("to", recipientNumber);
        body.put("type", "text");
        body.put("text", Map.of("body", message));

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
        restTemplate.postForEntity(apiUrl, request, String.class);
    }

    public void sendDocumentMessage(String recipientNumber, String documentUrl, String filename) {
        RestTemplate restTemplate = new RestTemplate();

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(token);
        headers.setContentType(MediaType.APPLICATION_JSON);

        Map<String, Object> document = new HashMap<>();
        document.put("link", documentUrl);
        document.put("filename", filename);

        Map<String, Object> body = new HashMap<>();
        body.put("messaging_product", "whatsapp");
        body.put("to", recipientNumber);
        body.put("type", "document");
        body.put("document", document);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
        restTemplate.postForEntity(apiUrl, request, String.class);
    }
}