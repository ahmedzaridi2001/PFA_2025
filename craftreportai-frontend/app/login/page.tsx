"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"

// Import individuels pour éviter l'erreur TypeScript
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

import { 
  Search, FileText, Users, Calendar, Clock, CheckCircle, AlertCircle, 
  Brain, Plus, Stethoscope, TrendingUp, LogOut, Settings, Bell 
} from "lucide-react"

export default function DashboardPage() {
  const router = useRouter()
  const [userName, setUserName] = useState("Utilisateur")
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const storedUserName = localStorage.getItem("userName")
    if (!storedUserName) {
      router.push("/login")
    } else {
      setUserName(storedUserName)
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("userName")
    router.push("/login")
  }

  const stats = [
    { title: "Prescriptions ce mois", value: "127", change: "+12%", icon: FileText, color: "text-blue-600" },
    { title: "Patients actifs", value: "89", change: "+5%", icon: Users, color: "text-green-600" },
    { title: "RDV cette semaine", value: "24", change: "+8%", icon: Calendar, color: "text-purple-600" },
    { title: "Temps moyen/prescription", value: "3.2min", change: "-15%", icon: Clock, color: "text-orange-600" },
  ]

  const recentPrescriptions = [
    { id: 1, patient: "Fatima Zahra El Amrani", date: "2024-01-15", status: "Signée", medication: "Amoxicilline 500mg" },
    { id: 2, patient: "Ahmed Benali", date: "2024-01-14", status: "En attente", medication: "Paracétamol 1g" },
    { id: 3, patient: "Sara Alami", date: "2024-01-14", status: "Envoyée", medication: "Ibuprofène 400mg" },
    { id: 4, patient: "Youssef Mansour", date: "2024-01-13", status: "Signée", medication: "Doliprane 500mg" },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-50 p-4 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/images/logo.png" alt="Logo" width={40} height={40} />
          <div>
            <div className="font-bold text-gray-900">CraftReportAI</div>
            <div className="text-xs text-green-600">MEDICAL PRESCRIPTION</div>
          </div>
        </Link>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm"><Bell className="w-4 h-4" /></Button>
          <Button variant="ghost" size="sm"><Settings className="w-4 h-4" /></Button>
          <Button variant="ghost" size="sm" onClick={handleLogout}><LogOut className="w-4 h-4" /></Button>
        </div>
      </header>

      <div className="flex">
        <aside className="w-64 bg-white border-r p-4 space-y-2">
          <Link href="/dashboard"><Button variant="secondary" className="w-full justify-start"><TrendingUp className="w-4 h-4 mr-2"/>Tableau de bord</Button></Link>
          <Link href="/prescriptions/new"><Button variant="ghost" className="w-full justify-start"><Plus className="w-4 h-4 mr-2"/>Nouvelle prescription</Button></Link>
          <Link href="/prescriptions"><Button variant="ghost" className="w-full justify-start"><FileText className="w-4 h-4 mr-2"/>Mes prescriptions</Button></Link>
          <Link href="/patients"><Button variant="ghost" className="w-full justify-start"><Users className="w-4 h-4 mr-2"/>Patients</Button></Link>
          <Link href="/calendar"><Button variant="ghost" className="w-full justify-start"><Calendar className="w-4 h-4 mr-2"/>Agenda</Button></Link>
        </aside>

        <main className="flex-1 p-6">
          <h1 className="text-xl mb-4">Bonjour, {userName} 👋</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, idx) => (
              <Card key={idx}><CardContent className="p-4 flex justify-between items-center">
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-green-600">{stat.change}</p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </CardContent></Card>
            ))}
          </div>

          <Card className="mb-6">
            <CardHeader><CardTitle>Prescriptions récentes</CardTitle><CardDescription>Vos dernières prescriptions</CardDescription></CardHeader>
            <CardContent>
              {recentPrescriptions.map(p => (
                <div key={p.id} className="flex justify-between p-4 border rounded-lg mb-2">
                  <div>
                    <p className="font-medium">{p.patient}</p>
                    <p className="text-sm text-gray-600">{p.medication}</p>
                    <p className="text-xs text-gray-500">{p.date}</p>
                  </div>
                  <Badge variant={p.status === "Signée" ? "default" : p.status === "Envoyée" ? "secondary" : "outline"}>{p.status}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}