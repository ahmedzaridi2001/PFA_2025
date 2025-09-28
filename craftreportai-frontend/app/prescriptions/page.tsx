'use client'

import { useState } from 'react'
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Filter, Plus, FileText, Download, Eye, Calendar, User, Pill, MoreHorizontal, ArrowLeft } from 'lucide-react'

export default function PrescriptionsPage() {
const [searchQuery, setSearchQuery] = useState('')
const [statusFilter, setStatusFilter] = useState('all')
const [dateFilter, setDateFilter] = useState('all')

const prescriptions = [
  {
    id: 'P001',
    patient: 'Omar Alami',
    date: '2024-01-15',
    status: 'Signée',
    medications: ['Amoxicilline 500mg', 'Paracétamol 1g'],
    diagnosis: 'Infection respiratoire',
    lastModified: '2024-01-15 14:30'
  },
  {
    id: 'P002',
    patient: 'Hajar',
    date: '2024-01-14',
    status: 'En attente',
    medications: ['Paracétamol 1g', 'Ibuprofène 400mg'],
    diagnosis: 'Douleurs articulaires',
    lastModified: '2024-01-14 16:45'
  },
  {
    id: 'P003',
    patient: 'Taha',
    date: '2024-01-14',
    status: 'Envoyée',
    medications: ['Doliprane 500mg'],
    diagnosis: 'Céphalées',
    lastModified: '2024-01-14 11:20'
  },
  {
    id: 'P004',
    patient: 'Nada',
    date: '2024-01-13',
    status: 'Signée',
    medications: ['Aspirine 100mg', 'Atorvastatine 20mg'],
    diagnosis: 'Prévention cardiovasculaire',
    lastModified: '2024-01-13 09:15'
  },
  {
    id: 'P005',
    patient: 'Imane',
    date: '2024-01-12',
    status: 'Brouillon',
    medications: ['Oméprazole 20mg'],
    diagnosis: 'Reflux gastro-œsophagien',
    lastModified: '2024-01-12 17:30'
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Signée': return 'default'
    case 'Envoyée': return 'secondary'
    case 'En attente': return 'outline'
    case 'Brouillon': return 'destructive'
    default: return 'outline'
  }
}

const filteredPrescriptions = prescriptions.filter(prescription => {
  const matchesSearch = prescription.patient.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       prescription.diagnosis.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       prescription.id.toLowerCase().includes(searchQuery.toLowerCase())
  
  const matchesStatus = statusFilter === 'all' || prescription.status === statusFilter
  
  return matchesSearch && matchesStatus
})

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
            Mes Prescriptions
          </h1>
          <p className="text-gray-600">
            Gérez et consultez toutes vos prescriptions médicales
          </p>
        </div>
        <Link href="/prescriptions/new">
          <Button className="bg-green-600 hover:bg-green-700">
            <Plus className="w-4 h-4 mr-2" />
            Nouvelle prescription
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Rechercher par patient, diagnostic ou ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Statut" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="Signée">Signée</SelectItem>
                  <SelectItem value="En attente">En attente</SelectItem>
                  <SelectItem value="Envoyée">Envoyée</SelectItem>
                  <SelectItem value="Brouillon">Brouillon</SelectItem>
                </SelectContent>
              </Select>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Période" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les dates</SelectItem>
                  <SelectItem value="today">Aujourd'hui</SelectItem>
                  <SelectItem value="week">Cette semaine</SelectItem>
                  <SelectItem value="month">Ce mois</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Prescriptions List */}
      <div className="space-y-4">
        {filteredPrescriptions.map((prescription) => (
          <Card key={prescription.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <FileText className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 flex items-center space-x-2">
                        <span>{prescription.id}</span>
                        <Badge variant={getStatusColor(prescription.status)}>
                          {prescription.status}
                        </Badge>
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{prescription.patient}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{prescription.date}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="ml-14">
                    <p className="text-sm font-medium text-gray-900 mb-2">
                      Diagnostic: {prescription.diagnosis}
                    </p>
                    <div className="flex items-center space-x-2 mb-2">
                      <Pill className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-600">
                        {prescription.medications.join(', ')}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      Dernière modification: {prescription.lastModified}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredPrescriptions.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Aucune prescription trouvée
            </h3>
            <p className="text-gray-600 mb-4">
              Aucune prescription ne correspond à vos critères de recherche.
            </p>
            <Link href="/prescriptions/new">
              <Button className="bg-green-600 hover:bg-green-700">
                <Plus className="w-4 h-4 mr-2" />
                Créer votre première prescription
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}

      {/* Stats Footer */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {prescriptions.length}
            </div>
            <div className="text-sm text-gray-600">Total prescriptions</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {prescriptions.filter(p => p.status === 'Signée').length}
            </div>
            <div className="text-sm text-gray-600">Signées</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {prescriptions.filter(p => p.status === 'En attente').length}
            </div>
            <div className="text-sm text-gray-600">En attente</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">
              {prescriptions.filter(p => p.status === 'Brouillon').length}
            </div>
            <div className="text-sm text-gray-600">Brouillons</div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
)
}
