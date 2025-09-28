'use client'

import { useState } from 'react'
import Image from "next/image"
import Link from "next/link"
import { useRouter } from 'next/navigation'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, CalendarIcon, Clock, User, MapPin, MessageSquare, Plus } from 'lucide-react'

export default function NewCalendarEventPage() {
  const [formData, setFormData] = useState({
    title: '',
    patient: '',
    date: '',
    time: '',
    type: '',
    location: '',
    notes: ''
  })
  const router = useRouter()

  const patients = [
    { id: '1', name: 'Fatima Zahra El Amrani' },
    { id: '2', name: 'Ahmed Benali' },
    { id: '3', name: 'Sara Alami' },
    { id: '4', name: 'Youssef Mansour' },
  ]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({ ...prev, [id]: value }))
  }

  const handleSelectChange = (id: string, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulation de l'ajout de l'événement
    console.log('Nouvel événement ajouté:', formData)
    alert(`L'événement "${formData.title}" a été ajouté avec succès !`)
    router.push('/calendar') // Rediriger vers l'agenda après l'ajout
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/calendar" className="flex items-center space-x-2 text-gray-600 hover:text-green-600">
                <ArrowLeft className="w-4 h-4" />
                <span>Retour à l'agenda</span>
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

      <div className="max-w-4xl mx-auto p-6">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Ajouter un Nouvel Événement
          </h1>
          <p className="text-gray-600">
            Planifiez un nouveau rendez-vous ou une activité dans votre agenda
          </p>
        </div>

        {/* Event Form */}
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-2xl">Détails de l'Événement</CardTitle>
            <CardDescription>
              Remplissez les informations pour créer un nouvel événement.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="title">Titre de l'événement *</Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="Consultation de suivi"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="h-10"
                />
              </div>

              <div>
                <Label htmlFor="patient">Patient (optionnel)</Label>
                <Select value={formData.patient} onValueChange={(value) => handleSelectChange('patient', value)}>
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Sélectionner un patient" />
                  </SelectTrigger>
                  <SelectContent>
                    {patients.map((patient) => (
                      <SelectItem key={patient.id} value={patient.name}>
                        {patient.name}
                      </SelectItem>
                    ))}
                    <SelectItem value="other">Autre / Non lié à un patient</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="date">Date *</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="time">Heure *</Label>
                  <Input
                    id="time"
                    type="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="h-10"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="type">Type d'événement *</Label>
                <Select value={formData.type} onValueChange={(value) => handleSelectChange('type', value)}>
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Sélectionner un type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="consultation">Consultation</SelectItem>
                    <SelectItem value="examen">Examen</SelectItem>
                    <SelectItem value="teleconsultation">Téléconsultation</SelectItem>
                    <SelectItem value="reunion">Réunion</SelectItem>
                    <SelectItem value="formation">Formation</SelectItem>
                    <SelectItem value="autre">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="location">Lieu</Label>
                <Input
                  id="location"
                  type="text"
                  placeholder="Cabinet, En ligne, Hôpital..."
                  value={formData.location}
                  onChange={handleChange}
                  className="h-10"
                />
              </div>

              <div>
                <Label htmlFor="notes">Notes (optionnel)</Label>
                <Textarea
                  id="notes"
                  placeholder="Détails supplémentaires, instructions..."
                  value={formData.notes}
                  onChange={handleChange}
                  rows={4}
                />
              </div>

              <Button type="submit" className="w-full h-12 bg-green-600 hover:bg-green-700 text-lg">
                <Plus className="w-5 h-5 mr-2" />
                Ajouter l'événement
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
