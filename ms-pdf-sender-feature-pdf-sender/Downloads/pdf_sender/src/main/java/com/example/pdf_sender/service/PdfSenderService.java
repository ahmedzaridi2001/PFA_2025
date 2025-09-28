package com.example.pdf_sender.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.InputStreamSource;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;

@Service
public class PdfSenderService {

    @Value("${pdf.storage-path}")
    private String pdfStoragePath;

    @Autowired
    private JavaMailSender mailSender;

    // Envoi d'un PDF depuis un fichier existant sur le disque
    public void sendPdfByEmail(String fileName, String recipientEmail) throws MessagingException {
        File file = new File(pdfStoragePath + "/" + fileName);
        if (!file.exists()) {
            throw new IllegalArgumentException("Fichier non trouvé : " + fileName);
        }

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);

        helper.setTo(recipientEmail);
        helper.setSubject("Voici votre PDF");
        helper.setText("Merci, voici votre document.");
        helper.addAttachment(file.getName(), new FileSystemResource(file));

        mailSender.send(message);
    }

    // Envoi d'un PDF reçu via upload (MultipartFile)
    public void sendUploadedPdfByEmail(MultipartFile file, String recipientEmail) throws MessagingException {
        if (file.isEmpty()) {
            throw new IllegalArgumentException("Fichier vide");
        }

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);

        helper.setTo(recipientEmail);
        helper.setSubject("Voici votre PDF uploadé");
        helper.setText("Merci, voici votre document envoyé via formulaire.");

        helper.addAttachment(file.getOriginalFilename(), new InputStreamSource() {
            @Override
            public java.io.InputStream getInputStream() throws java.io.IOException {
                return file.getInputStream();
            }
        });

        mailSender.send(message);
    }
}