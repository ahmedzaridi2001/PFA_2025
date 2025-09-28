'use client'

import { useState } from 'react'
import Image from "next/image"
import Link from "next/link"
import { useRouter } from 'next/navigation' // Import useRouter
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, CalendarIcon, Plus, Clock, User, MessageSquare, MapPin, Bell } from 'lucide-react'
import { Label } from "@/components/ui/label"

export default function CalendarPage() {
  const [view, setView] = useState('day') // 'day', 'week', 'month'
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]) // Current date in YYYY-MM-DD format
  const router = useRouter() // Initialize useRouter

  const appointments = [
    {
      id: 1,
      title: 'Consultation Dr. El Amrani',
      patient: 'Fatima Zahra El Amrani',
      time: '09:00 - 09:30',
      date: '2024-08-06', // Example date, adjust as needed
      type: 'Consultation',
      location: 'Cabinet principal',
      notes: 'Suivi post-opératoire',
      status: 'confirmed'
    },
    {
      id: 2,
      title: 'Rendez-vous avec Ahmed Benali',
      patient: 'Ahmed Benali',
      time: '10:00 - 10:45',
      date: '2024-08-06',
      type: 'Examen',
      location: 'Salle d\'examen 2',
      notes: 'Bilan annuel',
      status: 'pending'
    },
    {
      id: 3,
      title: 'Téléconsultation Sara Alami',
      patient: 'Sara Alami',
      time: '11:00 - 11:15',
      date: '2024-08-06',
      type: 'Téléconsultation',
      location: 'En ligne',
      notes: 'Résultats d\'analyses',
      status: 'confirmed'
    },
    {
      id: 4,
      title: 'Réunion d\'équipe',
      patient: 'Équipe CraftReportAI',
      time: '14:00 - 15:00',
      date: '2024-08-07',
      type: 'Interne',
      location: 'Salle de conférence',
      notes: 'Planification Q3',
      status: 'confirmed'
    },
    {
      id: 5,
      title: 'Formation Logiciel',
      patient: 'Dr. Youssef Mansour',
      time: '16:00 - 17:30',
      date: '2024-08-07',
      type: 'Formation',
      location: 'Salle de formation',
      notes: 'Nouvelles fonctionnalités IA',
      status: 'confirmed'
    },
  ]

  // Helper function to format date to YYYY-MM-DD
  const formatDate = (date: Date) => date.toISOString().split('T')[0];

  const handleToday = () => {
    setSelectedDate(formatDate(new Date()));
  };

  const handlePreviousDay = () => {
    const current = new Date(selectedDate);
    current.setDate(current.getDate() - 1);
    setSelectedDate(formatDate(current));
  };

  const handleNextDay = () => {
    const current = new Date(selectedDate);
    current.setDate(current.getDate() + 1);
    setSelectedDate(formatDate(current));
  };

  const handleNewEventClick = () => {
    router.push('/calendar/new');
  };

  const handleViewDetails = (id: number) => {
    console.log(`Voir les détails du rendez-vous ${id}`);
    // Implement navigation to a detail page or open a modal here
    // router.push(`/calendar/${id}`);
  };

  const handleToggleReminder = (id: number) => {
    console.log(`Basculer le rappel pour le rendez-vous ${id}`);
    // Implement reminder logic here
  };

  const filteredAppointments = appointments.filter(appt => {
    // Filter by selected date for 'day' view
    if (view === 'day') {
      return appt.date === selectedDate
    }
    // For 'week' and 'month' views, we'd need more complex date range logic.
    // For simplicity, let's show all for now if not 'day' view.
    return true
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'default'
      case 'pending': return 'secondary'
      case 'cancelled': return 'destructive'
      default: return 'outline'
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

      <div className="max-w-7xl mx-auto p-6">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Mon Agenda
            </h1>
            <p className="text-gray-600">
              Gérez vos rendez-vous et événements professionnels
            </p>
          </div>
          <Button className="bg-green-600 hover:bg-green-700" onClick={handleNewEventClick}>
            <Plus className="w-4 h-4 mr-2" />
            Nouvel événement
          </Button>
        </div>

        {/* Controls and Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="flex-1 flex items-center gap-4">
                <Label htmlFor="date-picker" className="sr-only">Sélectionner une date</Label>
                <Input
                  id="date-picker"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-auto"
                />
                <Select value={view} onValueChange={setView}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Vue" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="day">Jour</SelectItem>
                    <SelectItem value="week">Semaine</SelectItem>
                    <SelectItem value="month">Mois</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={handleToday}>Aujourd'hui</Button>
                <Button variant="outline" size="sm" onClick={handlePreviousDay}>Précédent</Button>
                <Button variant="outline" size="sm" onClick={handleNextDay}>Suivant</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Appointments List */}
        <div className="space-y-4">
          {filteredAppointments.length > 0 ? (
            filteredAppointments.map((appt) => (
              <Card key={appt.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <CalendarIcon className="w-5 h-5 text-blue-600" />
                        <h3 className="font-semibold text-gray-900 text-lg">{appt.title}</h3>
                        <Badge variant={getStatusColor(appt.status)}>
                          {appt.status === 'confirmed' ? 'Confirmé' : appt.status === 'pending' ? 'En attente' : 'Annulé'}
                        </Badge>
                      </div>
                      <div className="ml-8 space-y-1 text-sm text-gray-600">
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4" />
                          <span>{appt.time}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <User className="w-4 h-4" />
                          <span>Patient: {appt.patient}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>Lieu: {appt.location}</span>
                        </div>
                        {appt.notes && (
                          <div className="flex items-start space-x-2">
                            <MessageSquare className="w-4 h-4 mt-0.5" />
                            <p className="flex-1">Notes: {appt.notes}</p>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" onClick={() => handleViewDetails(appt.id)}>
                        Détails
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => handleToggleReminder(appt.id)}>
                        <Bell className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <CalendarIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Aucun rendez-vous pour cette date
                </h3>
                <p className="text-gray-600 mb-4">
                  Planifiez de nouveaux événements pour les voir ici.
                </p>
                <Button className="bg-green-600 hover:bg-green-700" onClick={handleNewEventClick}>
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter un rendez-vous
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
