package com.craftreportai.model;

public class RapportData {
    private String patient;
    private String diagnostic;
    private String recommandations;
    private String descriptionMedications;
    private int nombreMedications;
    private String dosageMedications;
    private int frequenceParJour;

    public String getPatient() {
        return patient;
    }

    public void setPatient(String patient) {
        this.patient = patient;
    }

    public String getDiagnostic() {
        return diagnostic;
    }

    public void setDiagnostic(String diagnostic) {
        this.diagnostic = diagnostic;
    }

    public String getRecommandations() {
        return recommandations;
    }

    public void setRecommandations(String recommandations) {
        this.recommandations = recommandations;
    }

    public String getDescriptionMedications() {
        return descriptionMedications;
    }

    public void setDescriptionMedications(String descriptionMedications) {
        this.descriptionMedications = descriptionMedications;
    }

    public int getNombreMedications() {
        return nombreMedications;
    }

    public void setNombreMedications(int nombreMedications) {
        this.nombreMedications = nombreMedications;
    }

    public String getDosageMedications() {
        return dosageMedications;
    }

    public void setDosageMedications(String dosageMedications) {
        this.dosageMedications = dosageMedications;
    }

    public int getFrequenceParJour() {
        return frequenceParJour;
    }

    public void setFrequenceParJour(int frequenceParJour) {
        this.frequenceParJour = frequenceParJour;
    }
}