'use client'

import { useState } from 'react'
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, User, Calendar, Phone, Mail, MapPin, MoreHorizontal, ArrowLeft, FileText } from 'lucide-react'

export default function PatientsPage() {
const [searchQuery, setSearchQuery] = useState('')

const patients = [
  {
    id: '1',
    name: 'maroua rh',
    age: 45,
    gender: 'F',
    phone: '06 12 34 56 78',
    email: 'maroua.rh@email.com',
    address: '123 Rue de la Paix, Paris',
    lastVisit: '2024-01-15',
    prescriptions: 12,
    status: 'Actif'
  },
  {
    id: '2',
    name: 'Obad za',
    age: 62,
    gender: 'M',
    phone: '06 98 76 54 32',
    email: 'Obad.za@email.com',
    address: '456 Avenue des Champs, Lyon',
    lastVisit: '2024-01-14',
    prescriptions: 8,
    status: 'Actif'
  },
  {
    id: '3',
    name: ' imane rg',
    age: 34,
    gender: 'F',
    phone: '06 11 22 33 44',
    email: 'imane.rg@email.com',
    address: '789 Boulevard Saint-Michel, Marseille',
    lastVisit: '2024-01-12',
    prescriptions: 15,
    status: 'Actif'
  },
  {
    id: '4',
    name: 'Ilass mo',
    age: 58,
    gender: 'M',
    phone: '06 55 66 77 88',
    email: 'Ilass.mo@email.com',
    address: '321 Rue Victor Hugo, Toulouse',
    lastVisit: '2024-01-10',
    prescriptions: 6,
    status: 'Inactif'
  }
]

const filteredPatients = patients.filter(patient =>
  patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
  patient.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
  patient.phone.includes(searchQuery)
)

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
            Mes Patients
          </h1>
          <p className="text-gray-600">
            Gérez les informations de vos patients
          </p>
        </div>
        <Button className="bg-green-600 hover:bg-green-700">
          <Plus className="w-4 h-4 mr-2" />
          Nouveau patient
        </Button>
      </div>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Rechercher par nom, email ou téléphone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Patients Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPatients.map((patient) => (
          <Card key={patient.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{patient.name}</CardTitle>
                    <CardDescription>
                      {patient.age} ans • {patient.gender === 'M' ? 'Homme' : 'Femme'}
                    </CardDescription>
                  </div>
                </div>
                <Badge variant={patient.status === 'Actif' ? 'default' : 'secondary'}>
                  {patient.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                <span>{patient.phone}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span className="truncate">{patient.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span className="truncate">{patient.address}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Calendar className="w-4 h-4" />
                <span>Dernière visite: {patient.lastVisit}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <FileText className="w-4 h-4" />
                <span>{patient.prescriptions} prescriptions</span>
              </div>
              
              <div className="flex space-x-2 pt-4">
                <Button variant="outline" size="sm" className="flex-1">
                  Voir profil
                </Button>
                <Link href="/prescriptions/new">
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
                    Prescrire
                  </Button>
                </Link>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredPatients.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Aucun patient trouvé
            </h3>
            <p className="text-gray-600 mb-4">
              Aucun patient ne correspond à votre recherche.
            </p>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Ajouter un nouveau patient
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {patients.length}
            </div>
            <div className="text-sm text-gray-600">Total patients</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">
              {patients.filter(p => p.status === 'Actif').length}
            </div>
            <div className="text-sm text-gray-600">Patients actifs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">
              {Math.round(patients.reduce((acc, p) => acc + p.age, 0) / patients.length)}
            </div>
            <div className="text-sm text-gray-600">Âge moyen</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">
              {patients.reduce((acc, p) => acc + p.prescriptions, 0)}
            </div>
            <div className="text-sm text-gray-600">Total prescriptions</div>
          </CardContent>
        </Card>
      </div>
    </div>
  </div>
)
}
