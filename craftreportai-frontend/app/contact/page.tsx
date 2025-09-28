'use client'

import { useState } from 'react'
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Mail, Phone, MapPin, Clock, Send, MessageSquare, Calendar, Users, Headphones } from 'lucide-react'

export default function ContactPage() {
const [formData, setFormData] = useState({
  name: '',
  email: '',
  phone: '',
  company: '',
  subject: '',
  message: '',
  contactReason: ''
})

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  // Simulation d'envoi
  alert('Message envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.')
  setFormData({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: '',
    contactReason: ''
  })
}

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    content: "contact@craftreportai.ma", // Updated email for Morocco
    description: "Réponse sous 24h"
  },
  {
    icon: Phone,
    title: "Téléphone",
    content: "+212 5 22 34 56 78", // Updated phone for Morocco
    description: "Lun-Ven 9h-18h"
  },
  {
    icon: MapPin,
    title: "Adresse",
    content: "123 Boulevard Zerktouni\n20000 Casablanca, Maroc", // Updated address for Morocco
    description: "Siège social"
  },
  {
    icon: Clock,
    title: "Horaires",
    content: "Lun-Ven: 9h-18h\nSam: 9h-12h",
    description: "Support technique"
  }
]

const supportOptions = [
  {
    icon: MessageSquare,
    title: "Support Technique",
    description: "Assistance pour l'utilisation de la plateforme",
    action: "Ouvrir un ticket"
  },
  {
    icon: Calendar,
    title: "Demander une Démo",
    description: "Présentation personnalisée de CraftReportAI",
    action: "Planifier une démo"
  },
  {
    icon: Users,
    title: "Ventes & Partenariats",
    description: "Discuter de vos besoins et solutions",
    action: "Contacter l'équipe"
  },
  {
    icon: Headphones,
    title: "Formation",
    description: "Sessions de formation pour votre équipe",
    action: "Demander une formation"
  }
]

return (
  <div className="min-h-screen bg-gray-50">
    {/* Header */}
    <header className="bg-white border-b">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-green-600">
              <ArrowLeft className="w-4 h-4" />
              <span>Retour à l'accueil</span>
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

    <div className="max-w-7xl mx-auto p-6">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <Badge className="mb-6 bg-blue-100 text-blue-800">
          <Mail className="w-4 h-4 mr-2" />
          Contactez-Nous
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Nous Sommes Là
          <span className="text-blue-600 block">Pour Vous Aider</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Notre équipe d'experts est à votre disposition pour répondre à toutes vos questions 
          et vous accompagner dans votre transformation numérique.
        </p>
      </div>

      {/* Contact Info Cards */}
      <section className="mb-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactInfo.map((info, index) => (
            <Card key={index} className="text-center border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <info.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <CardTitle className="text-lg">{info.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-900 font-medium whitespace-pre-line mb-2">
                  {info.content}
                </p>
                <p className="text-sm text-gray-600">{info.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="text-2xl">Envoyez-nous un message</CardTitle>
              <CardDescription>
                Remplissez le formulaire ci-dessous et nous vous répondrons rapidement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Nom complet *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                      placeholder="Dr. Jean Dupont"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email professionnel *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                      placeholder="jean.dupont@hopital.ma" // Updated email placeholder
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="phone">Téléphone</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+212 5 22 34 56 78" // Updated phone placeholder
                    />
                  </div>
                  <div>
                    <Label htmlFor="company">Établissement</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({...formData, company: e.target.value})}
                      placeholder="Hôpital Cheikh Zaid" // Updated hospital placeholder
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="contactReason">Motif de contact *</Label>
                  <Select value={formData.contactReason} onValueChange={(value) => setFormData({...formData, contactReason: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionnez un motif" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="demo">Demander une démo</SelectItem>
                      <SelectItem value="support">Support technique</SelectItem>
                      <SelectItem value="sales">Informations commerciales</SelectItem>
                      <SelectItem value="partnership">Partenariat</SelectItem>
                      <SelectItem value="training">Formation</SelectItem>
                      <SelectItem value="other">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="subject">Sujet *</Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    required
                    placeholder="Intégration CraftReportAI dans notre établissement au Maroc" // Updated subject placeholder
                  />
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    required
                    rows={6}
                    placeholder="Décrivez votre demande en détail..."
                  />
                </div>

                <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-3">
                  <Send className="w-5 h-5 mr-2" />
                  Envoyer le message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Support Options */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Options de Support</CardTitle>
              <CardDescription>
                Choisissez le type d'assistance dont vous avez besoin
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {supportOptions.map((option, index) => (
                <div key={index} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-start space-x-3">
                    <option.icon className="w-6 h-6 text-blue-600 mt-1" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-1">{option.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{option.description}</p>
                      <Button variant="outline" size="sm" className="text-xs">
                        {option.action}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="border-red-200 bg-red-50">
            <CardHeader>
              <CardTitle className="text-red-800">Support d'Urgence</CardTitle>
              <CardDescription className="text-red-700">
                Pour les problèmes critiques uniquement
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-red-800">
                  <strong>Téléphone d'urgence:</strong><br />
                  +212 5 22 34 56 90
                </p>
                <p className="text-sm text-red-800">
                  <strong>Email d'urgence:</strong><br />
                  urgence@craftreportai.ma
                </p>
                <p className="text-xs text-red-600 mt-3">
                  Disponible 24h/24 pour les clients Premium
                </p>
              </div>
            </CardContent>
          </Card>

          {/* FAQ Link */}
          <Card>
            <CardHeader>
              <CardTitle>Questions Fréquentes</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Consultez notre FAQ pour des réponses rapides aux questions courantes.
              </p>
              <Button variant="outline" className="w-full">
                Voir la FAQ
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <section className="mt-16 text-center bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-12 text-white">
        <h2 className="text-3xl font-bold mb-4">
          Prêt à Commencer ?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Planifiez une démonstration personnalisée de CraftReportAI
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3">
            <Calendar className="w-5 h-5 mr-2" />
            Planifier une Démo
          </Button>
          <Link href="/login">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-3">
              Essai Gratuit
            </Button>
          </Link>
        </div>
      </section>
    </div>
  </div>
)
}
