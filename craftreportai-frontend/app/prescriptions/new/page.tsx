'use client'

import { useState, useRef } from 'react'
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, Mic, Square, FileText, Send, User, Pill, CheckCircle, Sparkles, Mail, Database, PenTool, Download, Cloud } from 'lucide-react'

interface ProcessingStep {
  id: string
  name: string
  status: 'pending' | 'processing' | 'completed' | 'error'
  description: string
}

export default function NewPrescriptionPage() {
  const [selectedPatient, setSelectedPatient] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null)
  const [transcription, setTranscription] = useState('')
  const [generatedPrescription, setGeneratedPrescription] = useState<any>(null)
  const [signedPdfUrl, setSignedPdfUrl] = useState<string | null>(null)
  const [processingSteps, setProcessingSteps] = useState<ProcessingStep[]>([])
  const [currentStep, setCurrentStep] = useState<number>(0)
  const [sendByEmail, setSendByEmail] = useState(false)
  const [storeDocument, setStoreDocument] = useState(true)
  const [requireSignature, setRequireSignature] = useState(true)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])

  const patients = [
    { id: '1', name: 'Fatima Zahra El Amrani', age: 45, email: 'fatima.elamrani@email.com' },
    { id: '2', name: 'Ahmed Benali', age: 62, email: 'ahmed.benali@email.com' },
    { id: '3', name: 'Sara Alami', age: 34, email: 'sara.alami@email.com' },
  ]

  const initializeProcessingSteps = () => {
    const steps: ProcessingStep[] = [
      {
        id: 'voice-to-text',
        name: 'Transcription vocale',
        status: 'pending',
        description: 'Conversion de l\'enregistrement vocal en texte'
      },
      {
        id: 'send-to-gateway',
        name: 'Traitement via Gateway',
        status: 'pending',
        description: 'Envoi des données à la passerelle pour le workflow backend'
      },
      {
        id: 'display-results',
        name: 'Affichage des résultats',
        status: 'pending',
        description: 'Préparation et affichage de la prescription'
      }
    ]
    return steps
  }

  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('Votre navigateur ne supporte pas l\'enregistrement audio')
        return
      }
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      audioChunksRef.current = []

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' })
        setAudioBlob(audioBlob)
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
    } catch (error) {
      console.error('Erreur lors du démarrage de l\'enregistrement:', error)
      alert('Impossible d\'accéder au microphone. Vérifiez les permissions.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const processVoicePrescription = async () => {
    if (!audioBlob || !selectedPatient) {
      alert('Veuillez sélectionner un patient et enregistrer un audio')
      return
    }

    try {
      const steps = initializeProcessingSteps()
      setProcessingSteps(steps)
      setCurrentStep(0)
      setTranscription('') // Reset transcription
      setGeneratedPrescription(null) // Reset generated prescription
      setSignedPdfUrl(null) // Reset signed PDF URL

      // Step 1: Voice to Text (simulated)
      setProcessingSteps(prev => prev.map((step, index) => index === 0 ? { ...step, status: 'processing' } : step))
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate processing time
      setTranscription("Patient présente des symptômes de fièvre 38.5°C, maux de tête et fatigue depuis 2 jours. Prescription: Paracétamol 1g, 3 fois par jour pendant 5 jours.")
      setProcessingSteps(prev => prev.map((step, index) => index === 0 ? { ...step, status: 'completed' } : step))

      // Step 2: Send to Gateway
      setCurrentStep(1)
      setProcessingSteps(prev => prev.map((step, index) => index === 1 ? { ...step, status: 'processing' } : step))

      const selectedPatientData = patients.find(p => p.id === selectedPatient)
      const payload = {
        patientInfo: selectedPatientData,
        prescriptionText: transcription,
        options: {
          sendByEmail,
          storeDocument,
          requireSignature,
        },
        // This 'action' field is a placeholder. Your gateway might use a different mechanism
        // to determine which backend workflow to trigger (e.g., a specific path, a header).
        action: 'generate_and_process_prescription' 
      }

      try {
        console.log("Appel à la passerelle:", payload)
        const response = await fetch('http://localhost:8085/habitUnit/dispatch', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            // 'Authorization': 'Bearer YOUR_AUTH_TOKEN' // Add if authentication is needed
          },
          body: JSON.stringify(payload),
        })

        if (!response.ok) {
          const errorData = await response.json()
          throw new Error(`Erreur de la passerelle: ${response.status} - ${errorData.message || response.statusText}`)
        }

        const result = await response.json()
        console.log("Réponse de la passerelle:", result)

        // Assuming the gateway returns the final prescription data and URLs
        const finalPrescriptionData = {
          id: result.prescriptionId || 'PRESC-' + Date.now(),
          patient: selectedPatientData?.name || 'Patient inconnu',
          medications: result.medications || [{ name: 'Paracétamol', dosage: '1g', frequency: '3 fois par jour', duration: '5 jours' }], // Use gateway's parsed meds or default
          diagnosis: result.diagnosis || 'Syndrome grippal', // Use gateway's parsed diagnosis or default
          date: result.date || new Date().toLocaleDateString('fr-FR'),
          pdfUrl: result.generatedPdfUrl || '/placeholder.svg?height=600&width=400' // Use URL from gateway or placeholder
        }
        setGeneratedPrescription(finalPrescriptionData)
        setSignedPdfUrl(result.signedPdfUrl || null) // Set signed URL if provided by gateway

        setProcessingSteps(prev => prev.map((step, index) => index === 1 ? { ...step, status: 'completed' } : step))

        // Step 3: Display Results
        setCurrentStep(2)
        setProcessingSteps(prev => prev.map((step, index) => index === 2 ? { ...step, status: 'completed' } : step))

      } catch (apiError) {
        console.error('Erreur lors de l\'appel à la passerelle:', apiError)
        setProcessingSteps(prev => prev.map((step, index) => 
          index === 1 ? { ...step, status: 'error', description: `Erreur: ${apiError instanceof Error ? apiError.message : String(apiError)}` } : step
        ))
        // Mark subsequent steps as error or skip them
        for (let j = 2; j < steps.length; j++) { // Start from index 2 (display-results)
          setProcessingSteps(prev => prev.map((step, index) => 
            index === j ? { ...step, status: 'error', description: 'Étape précédente échouée' } : step
          ))
        }
        throw apiError // Re-throw to stop the workflow
      }
    } catch (error) {
      console.error('Erreur lors du traitement global:', error)
      // Mark the current step as error if it hasn't been already
      setProcessingSteps(prev => prev.map((step, index) => 
        index === currentStep && step.status !== 'error' ? { ...step, status: 'error', description: `Erreur: ${error instanceof Error ? error.message : String(error)}` } : step
      ))
    }
  }

  const getStepIcon = (step: ProcessingStep) => {
    switch (step.id) {
      case 'voice-to-text': return <Mic className="w-4 h-4" />
      case 'send-to-gateway': return <Cloud className="w-4 h-4" /> // Represents the central gateway
      case 'display-results': return <Sparkles className="w-4 h-4" />
      default: return <CheckCircle className="w-4 h-4" />
    }
  }

  const getStepColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-600'
      case 'processing': return 'text-blue-600'
      case 'error': return 'text-red-600'
      default: return 'text-gray-400'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard" className="flex items-center space-x-2 text-gray-600 hover:text-green-600">
                <ArrowLeft className="w-4 h-4" />
                <span>Retour au tableau de bord</span>
              </Link>
            </div>
            <div className="flex items-center space-x-2">
              <Image
                src="/images/logo.png"
                alt="CraftReportAI Logo"
                width={32}
                height={32}
                className="rounded-lg"
                priority
              />
              <span className="font-bold text-gray-900">CraftReportAI</span>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Nouvelle Prescription Vocale
          </h1>
          <p className="text-gray-600">
            Dictez votre prescription et laissez l'IA traiter le workflow complet
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Workflow */}
          <div className="lg:col-span-2 space-y-6">
            {/* Patient Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  Sélection du patient
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="patient">Patient</Label>
                    <Select value={selectedPatient} onValueChange={setSelectedPatient}>
                      <SelectTrigger>
                        <SelectValue placeholder="Sélectionner un patient" />
                      </SelectTrigger>
                      <SelectContent>
                        {patients.map((patient) => (
                          <SelectItem key={patient.id} value={patient.id}>
                            {patient.name} - {patient.age} ans
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Voice Recording */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mic className="w-5 h-5 mr-2 text-green-600" />
                  Enregistrement vocal
                </CardTitle>
                <CardDescription>
                  Dictez votre prescription - elle sera automatiquement traitée par l'IA
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
                    {!isRecording && !audioBlob && (
                      <div className="text-center">
                        <Mic className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-4">Cliquez pour commencer l'enregistrement</p>
                        <Button 
                          onClick={startRecording}
                          disabled={!selectedPatient}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Mic className="w-4 h-4 mr-2" />
                          Commencer l'enregistrement
                        </Button>
                      </div>
                    )}

                    {isRecording && (
                      <div className="text-center">
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                          <Mic className="w-8 h-8 text-red-600" />
                        </div>
                        <p className="text-red-600 font-medium mb-4">Enregistrement en cours...</p>
                        <Button 
                          onClick={stopRecording}
                          variant="outline"
                          className="border-red-600 text-red-600 hover:bg-red-50"
                        >
                          <Square className="w-4 h-4 mr-2" />
                          Arrêter l'enregistrement
                        </Button>
                      </div>
                    )}

                    {audioBlob && !processingSteps.length && (
                      <div className="text-center">
                        <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                        <p className="text-green-600 font-medium mb-4">Enregistrement terminé</p>
                        <div className="space-y-2">
                          <Button 
                            onClick={processVoicePrescription}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <Sparkles className="w-4 h-4 mr-2" />
                            Traiter la prescription
                          </Button>
                          <Button 
                            onClick={() => {
                              setAudioBlob(null)
                              setTranscription('')
                              setGeneratedPrescription(null)
                              setSignedPdfUrl(null)
                              setProcessingSteps([]) // Reset steps
                            }}
                            variant="outline"
                          >
                            Recommencer
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Options de traitement */}
                  <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900">Options de traitement</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="email"
                          checked={sendByEmail}
                          onCheckedChange={(checked) => setSendByEmail(checked as boolean)}
                        />
                        <Label htmlFor="email" className="text-sm">
                          Envoyer par email au patient
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="storage"
                          checked={storeDocument}
                          onCheckedChange={(checked) => setStoreDocument(checked as boolean)}
                        />
                        <Label htmlFor="storage" className="text-sm">
                          Stocker le document
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="signature"
                          checked={requireSignature}
                          onCheckedChange={(checked) => setRequireSignature(checked as boolean)}
                        />
                        <Label htmlFor="signature" className="text-sm">
                          Signature numérique requise
                        </Label>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Processing Steps */}
            {processingSteps.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Workflow de traitement</CardTitle>
                  <CardDescription>
                    Suivi en temps réel du traitement via la passerelle
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress value={(processingSteps.filter(s => s.status === 'completed').length / processingSteps.length) * 100} className="w-full mb-4" />
                  
                  <div className="space-y-3">
                    {processingSteps.map((step, index) => (
                      <div key={step.id} className="flex items-start space-x-3 p-3 rounded-lg border">
                        <div className={`${getStepColor(step.status)}`}>
                          {step.status === 'processing' ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                          ) : (
                            getStepIcon(step)
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">{step.name}</p>
                          <p className="text-sm text-gray-600">{step.description}</p>
                        </div>
                        <Badge variant={
                          step.status === 'completed' ? 'default' :
                          step.status === 'processing' ? 'secondary' :
                          step.status === 'error' ? 'destructive' : 'outline'
                        }>
                          {step.status === 'pending' ? 'En attente' :
                           step.status === 'processing' ? 'En cours' :
                           step.status === 'completed' ? 'Terminé' : 'Erreur'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Transcription */}
            {transcription && (
              <Card>
                <CardHeader>
                  <CardTitle>Transcription vocale</CardTitle>
                  <CardDescription>
                    Texte extrait de votre enregistrement vocal
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-blue-900">{transcription}</p>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Generated Prescription */}
            {generatedPrescription && (
              <Card>
                <CardHeader>
                  <CardTitle>Prescription générée</CardTitle>
                  <CardDescription>
                    Document PDF créé par le workflow backend
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg bg-white">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-lg">Prescription Médicale</h3>
                        <Badge>{generatedPrescription.id}</Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <div>
                          <p className="font-medium">Patient: {generatedPrescription.patient}</p>
                          <p className="text-sm text-gray-600">Date: {generatedPrescription.date}</p>
                        </div>
                        
                        <div>
                          <p className="font-medium">Diagnostic: {generatedPrescription.diagnosis}</p>
                        </div>
                        
                        <div>
                          <p className="font-medium mb-2">Médicaments prescrits:</p>
                          {generatedPrescription.medications.map((med: any, index: number) => (
                            <div key={index} className="flex items-center space-x-2 p-2 bg-green-50 rounded">
                              <Pill className="w-4 h-4 text-green-600" />
                              <span className="text-green-900">
                                {med.name} {med.dosage} - {med.frequency} pendant {med.duration}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <a 
                        href={signedPdfUrl || generatedPrescription.pdfUrl} 
                        download={signedPdfUrl ? `prescription_signee_${generatedPrescription.id}.pdf` : `prescription_${generatedPrescription.id}.pdf`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button className="bg-green-600 hover:bg-green-700" disabled={!generatedPrescription.pdfUrl && !signedPdfUrl}>
                          <Download className="w-4 h-4 mr-2" />
                          Télécharger PDF {signedPdfUrl ? '(Signé)' : ''}
                        </Button>
                      </a>
                      <Button variant="outline" disabled={!generatedPrescription.pdfUrl && !signedPdfUrl}>
                        <Mail className="w-4 h-4 mr-2" />
                        Envoyer par email
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Microservices Status */}
            <Card>
              <CardHeader>
                <CardTitle>État des microservices</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Python (Ollama)</span>
                    <Badge variant="default">Actif</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">GeneratorPDF</span>
                    <Badge variant="default">Actif</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Envoi de Mail</span>
                    <Badge variant="default">Actif</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Stockage</span>
                    <Badge variant="default">Actif</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Signature</span>
                    <Badge variant="default">Actif</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Templates */}
            <Card>
              <CardHeader>
                <CardTitle>Modèles vocaux</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start text-sm">
                    "Patient avec fièvre..."
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-sm">
                    "Douleurs articulaires..."
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-sm">
                    "Prescription de routine..."
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
