package com.craftreportai.controller;

import com.craftreportai.model.RapportData;
import com.craftreportai.service.PdfService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.io.File;
import java.nio.file.Files;
import java.util.List;

@RestController
@RequestMapping("/generate-pdf")
public class PdfController {

    @Autowired
    private PdfService pdfService;

    @PostMapping("/dispatch")
    public ResponseEntity<?> generateAndDispatchPdf(
            @RequestBody RapportData data,
            @RequestParam(defaultValue = "false") boolean email,
            @RequestParam(defaultValue = "false") boolean whatsapp,
            @RequestParam(defaultValue = "false") boolean storage,
            @RequestParam(defaultValue = "false") boolean download,
            @RequestParam(required = false) String toEmail,
            @RequestParam(required = false) String phone,
            @RequestParam(required = false) List<String> keywords
    ) {
        File file = null;
        try {
            file = pdfService.genererPdfEtSauvegarder(data);

            if (email && toEmail != null && !toEmail.isEmpty()) {
                pdfService.appelerPdfSender(file, toEmail);
            }

            if (whatsapp && phone != null && !phone.isEmpty()) {
                pdfService.appelerPdfSenderWhatsApp(file, phone);
            }

            if (storage && keywords != null && !keywords.isEmpty()) {
                pdfService.appelerPdfStorage(file, keywords);
            }

            if (download) {
                byte[] fileBytes = Files.readAllBytes(file.toPath());

                HttpHeaders headers = new HttpHeaders();
                headers.setContentDisposition(ContentDisposition
                        .attachment()
                        .filename(file.getName())
                        .build());
                headers.setContentType(MediaType.APPLICATION_PDF);

                return ResponseEntity.ok()
                        .headers(headers)
                        .body(fileBytes);
            }

            return ResponseEntity.ok(" PDF genere et distribue avec succes.");

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(" Erreur lors de la génération ou de l'envoi du PDF : " + e.getMessage());
        } finally {
            pdfService.supprimerFichierTemporaire(file); // suppression centralisee
        }
    }

    @PostMapping(value = "/simple", produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<byte[]> generatePdfSimple(@RequestBody RapportData data) throws Exception {
        byte[] pdfBytes = pdfService.genererPdf(data);

        HttpHeaders headers = new HttpHeaders();
        headers.setContentDisposition(ContentDisposition
                .attachment()
                .filename("rapport.pdf")
                .build());

        return ResponseEntity.ok()
                .headers(headers)
                .contentType(MediaType.APPLICATION_PDF)
                .body(pdfBytes);
    }

    @GetMapping("/test")
    public String test() {
        return " Le service PDF Generator est actif.";
    }
}