import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, FileText, Shield, Zap, Users, CheckCircle, ArrowRight, Stethoscope, Database, Lock } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-3">
              <Image
                src="/images/logo.png"
                alt="CraftReportAI Logo"
                width={50}
                height={50}
                className="rounded-lg"
                priority
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">CraftReportAI</h1>
                <p className="text-sm text-green-600 font-medium">MEDICAL PRESCRIPTION</p>
              </div>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="/features" className="text-gray-600 hover:text-green-600 transition-colors">
                Fonctionnalités
              </Link>
              <Link href="/architecture" className="text-gray-600 hover:text-green-600 transition-colors">
                Architecture
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-green-600 transition-colors">
                À propos
              </Link>
              <Link href="/login">
                <Button className="bg-green-600 hover:bg-green-700">
                  Se Connecter
                </Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section - Modernized */}
      <section className="relative py-20 px-4 min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-white to-green-50">
        <div className="container mx-auto text-center z-10">
          <div className="max-w-4xl mx-auto transform -translate-y-12">
            <Badge className="mb-6 bg-green-100 text-green-800 hover:bg-green-100 px-4 py-1 rounded-full text-sm font-semibold">
              <Brain className="w-4 h-4 mr-2" />
              AI-Powered Medical Solution
            </Badge>
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
              CraftReportAI - The Future of
              <span className="text-green-600 block">Medical Prescription Solution</span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed max-w-3xl mx-auto">
              Simplifying the future of medical prescriptions. CraftReportAI offers labs
              to patients well-checked prescription in digital format.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/login">
                <Button size="lg" className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300">
                  <Stethoscope className="w-5 h-5 mr-2" />
                  Try for Free
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-gray-300 text-gray-800 hover:bg-gray-100 hover:border-gray-400 transition-all duration-300">
                View Demo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            {/* App Store Badges */}
            <div className="flex justify-center gap-4 mb-8 -mt-6">
              <Image
                src="/images/app-store-badge.png"
                alt="Available on the App Store"
                width={150}
                height={50}
                className="h-12 w-auto object-contain"
                priority
              />
              <Image
                src="/images/google-play-badge.png"
                alt="Available on Google Play"
                width={150}
                height={50}
                className="h-12 w-auto object-contain"
                priority
              />
            </div>

            {/* Phone screen element - now below the badges */}
            <div className="relative bg-gray-950 rounded-[2.5rem] p-2 shadow-2xl border border-gray-800 w-full max-w-[18rem] aspect-[9/7] flex flex-col items-center justify-start overflow-hidden mx-auto">
              {/* Subtle notch for iPhone look */}
              <div className="w-1/3 h-5 bg-gray-800 rounded-b-xl absolute top-0 z-20 flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-gray-700 rounded-full mr-1"></div> {/* Proximity sensor */}
                <div className="w-6 h-1.5 bg-gray-700 rounded-full"></div> {/* Earpiece */}
              </div>
              {/* Phone screen content in English */}
              <div className="flex flex-col items-start justify-start p-6 pt-10 w-full h-full">
                <h2 className="text-3xl font-bold text-white mb-2">
                  Hi, Ahmed <span role="img" aria-label="waving hand" className="text-yellow-400">👋</span>
                </h2>
                <p className="text-xl text-gray-300">
                  Your prescription is ready!
                </p>
                {/* Placeholder content below */}
                <div className="mt-6 w-full bg-gray-800 rounded-lg h-24 opacity-70"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

    

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Fonctionnalités Avancées
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une suite complète d'outils pour moderniser votre pratique médicale
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-green-200 transition-colors shadow-sm hover:shadow-md">
              <CardHeader>
                <Brain className="w-12 h-12 text-green-600 mb-4" />
                <CardTitle>IA Générative</CardTitle>
                <CardDescription>
                  Génération automatique de prescriptions basée sur l'analyse des symptômes
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-green-200 transition-colors shadow-sm hover:shadow-md">
              <CardHeader>
                <FileText className="w-12 h-12 text-blue-600 mb-4" />
                <CardTitle>PDF Intelligent</CardTitle>
                <CardDescription>
                  Création et gestion automatisée de documents PDF sécurisés
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-green-200 transition-colors shadow-sm hover:shadow-md">
              <CardHeader>
                <Shield className="w-12 h-12 text-red-600 mb-4" />
                <CardTitle>Signature Numérique</CardTitle>
                <CardDescription>
                  Signature électronique sécurisée conforme aux normes médicales
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-green-200 transition-colors shadow-sm hover:shadow-md">
              <CardHeader>
                <Lock className="w-12 h-12 text-purple-600 mb-4" />
                <CardTitle>Sécurité Keycloak</CardTitle>
                <CardDescription>
                  Authentification et autorisation robustes pour protéger les données
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-green-200 transition-colors shadow-sm hover:shadow-md">
              <CardHeader>
                <Database className="w-12 h-12 text-orange-600 mb-4" />
                <CardTitle>Stockage Sécurisé</CardTitle>
                <CardDescription>
                  Stockage et recherche avancée avec Elasticsearch
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-green-200 transition-colors shadow-sm hover:shadow-md">
              <CardHeader>
                <Zap className="w-12 h-12 text-yellow-600 mb-4" />
                <CardTitle>Performance</CardTitle>
                <CardDescription>
                  Architecture microservices pour une performance optimale
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section id="architecture" className="py-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Architecture Technique
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une architecture moderne et scalable basée sur des microservices
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <Card className="p-8 shadow-2xl">
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl">Composants du Système</CardTitle>
                <CardDescription>
                  Vue d'overview de l'architecture CraftReportAI
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-green-600">Composants Principaux</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Spring Gateway - Point d'entrée sécurisé
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Keycloak - Gestion d'identité
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Python OLLAMA - IA générative
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        PDF Generator - Création de documents
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-blue-600">Services Avancés</h4>
                    <ul className="space-y-2 text-gray-600">
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                        PDF Signature - Signature numérique
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                        PDF Storage - Stockage sécurisé
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                        Elasticsearch - Recherche avancée
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="w-4 h-4 text-blue-500 mr-2" />
                        PDF Sender - Distribution automatique
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-green-600 text-white">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">99.9%</div>
              <div className="text-green-100">Disponibilité</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">{'<2s'}</div>
              <div className="text-green-100">Temps de Réponse</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">256-bit</div>
              <div className="text-green-100">Chiffrement</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-green-100">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gray-900 text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Practice?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join healthcare professionals who trust CraftReportAI
            for their medical prescriptions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/login">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3">
                <Users className="w-5 h-5 mr-2" />
                Request a Demo
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-lg px-8 py-3 border-gray-600 text-white hover:bg-gray-800">
                Contact the Team
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <Link href="/" className="flex items-center space-x-3 mb-4 md:mb-0">
              <Image
                src="/images/logo.png"
                alt="CraftReportAI Logo"
                width={40}
                height={40}
                className="rounded-lg"
                priority
              />
              <div>
                <div className="font-bold text-gray-900">CraftReportAI</div>
                <div className="text-sm text-green-600">MEDICAL PRESCRIPTION</div>
              </div>
            </Link>
            <div className="text-gray-600 text-sm">
              © 2025 CraftReportAI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
