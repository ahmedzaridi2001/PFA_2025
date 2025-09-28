package com.example.pdf_sender.controller;

import com.example.pdf_sender.service.PdfSenderService;
import com.example.pdf_sender.whatsapp.WhatsAppSenderService;
import jakarta.mail.MessagingException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;

@RestController
@RequestMapping("/api/pdf-sender")
public class PdfSenderController {

    @Autowired
    private PdfSenderService emailSender;

    @Autowired
    private WhatsAppSenderService whatsappSender;

    @PostMapping(value = "/send-email", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<String> sendPdfByEmailUpload(
            @RequestParam("file") MultipartFile file,
            @RequestParam("toEmail") String toEmail) {
        try {
            emailSender.sendUploadedPdfByEmail(file, toEmail);
            return ResponseEntity.ok("PDF envoyé par email avec succès !");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur lors de l'envoi du mail : " + e.getMessage());
        }
    }

    @PostMapping(value = "/send-whatsapp-pdf", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<String> sendPdfViaWhatsApp(
            @RequestParam("file") MultipartFile file,
            @RequestParam("phone") String phone) {
        try {
            String filename = file.getOriginalFilename();
            if (filename == null || filename.isEmpty()) {
                return ResponseEntity.badRequest().body("Nom de fichier invalide");
            }

            String localPath = "/Users/ahmedzaridi/public_html/pdf_storage/";
            File directory = new File(localPath);
            if (!directory.exists()) {
                directory.mkdirs();
            }

            File savedFile = new File(localPath + filename);
            file.transferTo(savedFile);

            String publicUrl = "https://monserveur.com/pdf_storage/" + filename;

            whatsappSender.sendDocumentMessage(phone, publicUrl, filename);

            return ResponseEntity.ok("PDF envoyé via WhatsApp !");
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Erreur lors de l'envoi WhatsApp PDF : " + e.getMessage());
        }
    }
}