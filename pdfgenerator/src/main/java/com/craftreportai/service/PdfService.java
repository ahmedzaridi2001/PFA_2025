package com.craftreportai.service;

import com.craftreportai.model.RapportData;
import com.itextpdf.kernel.pdf.PdfDocument;
import com.itextpdf.kernel.pdf.PdfWriter;
import com.itextpdf.layout.Document;
import com.itextpdf.layout.element.Paragraph;
import org.springframework.core.io.FileSystemResource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.nio.file.Files;
import java.time.Instant;
import java.util.List;
import java.util.UUID;

@Service
public class PdfService {

    private final RestTemplate restTemplate = new RestTemplate();

    public byte[] genererPdf(RapportData data) throws Exception {
        ByteArrayOutputStream outputStream = new ByteArrayOutputStream();

        PdfWriter writer = new PdfWriter(outputStream);
        PdfDocument pdf = new PdfDocument(writer);
        Document doc = new Document(pdf);

        doc.add(new Paragraph(" Rapport Médical"));
        doc.add(new Paragraph(" Patient : " + data.getPatient()));
        doc.add(new Paragraph(" Diagnostic : " + data.getDiagnostic()));
        doc.add(new Paragraph(" Recommandations : " + data.getRecommandations()));
        doc.add(new Paragraph(" Médicaments :"));
        doc.add(new Paragraph(" Description : " + data.getDescriptionMedications()));
        doc.add(new Paragraph(" Nombre : " + data.getNombreMedications()));
        doc.add(new Paragraph(" Dosage : " + data.getDosageMedications()));
        doc.add(new Paragraph(" Fréquence : " + data.getFrequenceParJour() + " fois par jour"));

        doc.close();
        return outputStream.toByteArray();
    }

    public File genererPdfEtSauvegarder(RapportData data) throws Exception {
        byte[] pdfBytes = genererPdf(data);

        byte[] signedPdf;
        try {
            signedPdf = signerAvecPdfSignature(pdfBytes);
        } catch (Exception e) {
            System.err.println("⚠️ Erreur lors de la signature, le PDF original sera utilisé. Détail : " + e.getMessage());
            signedPdf = pdfBytes; // Fallback vers le PDF non signé
        }

        String uniqueFileName = "rapport_" + Instant.now().toEpochMilli() + "_" + UUID.randomUUID() + ".pdf";
        String dossier = "/Users/ahmedzaridi/Downloads/pdf_storage/";

        File folder = new File(dossier);
        if (!folder.exists()) {
            folder.mkdirs();
        }

        File file = new File(dossier + uniqueFileName);
        Files.write(file.toPath(), signedPdf);

        return file;
    }

    private byte[] signerAvecPdfSignature(byte[] pdfBytes) throws Exception {
        String url = "http://localhost:8084/api/pdf_signature/sign";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        File tempFile = File.createTempFile("to_sign_", ".pdf");
        Files.write(tempFile.toPath(), pdfBytes);

        FileSystemResource fileResource = new FileSystemResource(tempFile);

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("file", fileResource);

        HttpEntity<MultiValueMap<String, Object>> request = new HttpEntity<>(body, headers);
        ResponseEntity<byte[]> response = restTemplate.postForEntity(url, request, byte[].class);

        tempFile.delete();

        if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
            return response.getBody();
        } else {
            throw new RuntimeException("Erreur lors de la signature du PDF");
        }
    }

    public void appelerPdfSender(File file, String toEmail) {
        String url = "http://localhost:8083/api/pdf-sender/send-email";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("file", new FileSystemResource(file));
        body.add("toEmail", toEmail);

        HttpEntity<MultiValueMap<String, Object>> request = new HttpEntity<>(body, headers);

        try {
            restTemplate.postForEntity(url, request, String.class);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void appelerPdfSenderWhatsApp(File file, String phone) {
        String url = "http://localhost:8083/api/pdf-sender/send-whatsapp-pdf";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("file", new FileSystemResource(file));
        body.add("phone", phone);

        HttpEntity<MultiValueMap<String, Object>> request = new HttpEntity<>(body, headers);

        try {
            restTemplate.postForEntity(url, request, String.class);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void appelerPdfStorage(File file, List<String> keywords) {
        String url = "http://localhost:8082/api/pdf/upload";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("file", new FileSystemResource(file));
        body.add("keywords", String.join(",", keywords));

        HttpEntity<MultiValueMap<String, Object>> request = new HttpEntity<>(body, headers);

        try {
            restTemplate.postForEntity(url, request, String.class);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public void supprimerFichierTemporaire(File file) {
        if (file != null && file.exists()) {
            if (file.delete()) {
                System.out.println(" Fichier temporaire supprimé : " + file.getAbsolutePath());
            } else {
                System.err.println(" Impossible de supprimer le fichier : " + file.getAbsolutePath());
            }
        } else {
            System.err.println(" Fichier déjà inexistant : " + (file != null ? file.getAbsolutePath() : "null"));
        }
    }
}