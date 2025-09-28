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
import { ArrowLeft, UserPlus, Calendar, Phone, Mail, MapPin, Cake, MoonIcon as Venus, SpaceIcon as Mars } from 'lucide-react'

export default function NewPatientPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    dateOfBirth: '',
    gender: '',
    notes: ''
  })
  const router = useRouter()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData(prev => ({ ...prev, [id]: value }))
  }

  const handleSelectChange = (id: string, value: string) => {
    setFormData(prev => ({ ...prev, [id]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulation de l'ajout du patient
    console.log('Nouveau patient ajouté:', formData)
    alert(`Le patient ${formData.fullName} a été ajouté avec succès !`)
    router.push('/patients') // Rediriger vers la liste des patients après l'ajout
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/patients" className="flex items-center space-x-2 text-gray-600 hover:text-green-600">
                <ArrowLeft className="w-4 h-4" />
                <span>Retour à la liste des patients</span>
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
            Ajouter un Nouveau Patient
          </h1>
          <p className="text-gray-600">
            Remplissez les informations pour créer un nouveau dossier patient
          </p>
        </div>

        {/* Patient Form */}
        <Card className="shadow-lg border-0">
          <CardHeader>
            <CardTitle className="text-2xl">Informations du Patient</CardTitle>
            <CardDescription>
              Les champs marqués d'un astérisque (*) sont obligatoires.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName">Nom complet *</Label>
                  <Input
                    id="fullName"
                    type="text"
                    placeholder="Fatima Zahra El Amrani"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    className="h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="fatima.elamrani@exemple.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="h-10"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Téléphone *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+212 6 XX XX XX XX"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="h-10"
                  />
                </div>
                <div>
                  <Label htmlFor="dateOfBirth">Date de naissance *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    required
                    className="h-10"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Adresse</Label>
                <Input
                  id="address"
                  type="text"
                  placeholder="123 Rue des Roses, Casablanca"
                  value={formData.address}
                  onChange={handleChange}
                  className="h-10"
                />
              </div>

              <div>
                <Label htmlFor="gender">Sexe *</Label>
                <Select value={formData.gender} onValueChange={(value) => handleSelectChange('gender', value)}>
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Sélectionner le sexe" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="female">Femme <Venus className="inline-block ml-2 w-4 h-4 text-pink-500" /></SelectItem>
                    <SelectItem value="male">Homme <Mars className="inline-block ml-2 w-4 h-4 text-blue-500" /></SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="notes">Notes médicales (optionnel)</Label>
                <Textarea
                  id="notes"
                  placeholder="Antécédents médicaux, allergies, etc."
                  value={formData.notes}
                  onChange={handleChange}
                  rows={4}
                />
              </div>

              <Button type="submit" className="w-full h-12 bg-green-600 hover:bg-green-700 text-lg">
                <UserPlus className="w-5 h-5 mr-2" />
                Ajouter le patient
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
