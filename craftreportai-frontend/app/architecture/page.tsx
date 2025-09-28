import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Server, Database, Shield, Zap, Cloud, Globe, Lock, CheckCircle, ArrowRight, Layers, GitBranch } from 'lucide-react'

export default function ArchitecturePage() {
const microservices = [
  {
    name: "Spring Gateway",
    description: "Point d'entrée unique et sécurisé pour toutes les requêtes",
    technologies: ["Spring Boot", "Spring Cloud Gateway", "Load Balancer"],
    responsibilities: ["Routage des requêtes", "Authentification", "Rate limiting", "Monitoring"],
    color: "bg-green-100 text-green-800"
  },
  {
    name: "Keycloak",
    description: "Service d'authentification et d'autorisation centralisé",
    technologies: ["Keycloak", "OAuth 2.0", "OpenID Connect", "SAML"],
    responsibilities: ["Gestion des utilisateurs", "SSO", "Gestion des rôles", "Sécurité"],
    color: "bg-red-100 text-red-800"
  },
  {
    name: "Python OLLAMA",
    description: "Service d'intelligence artificielle pour l'analyse vocale",
    technologies: ["Python", "OLLAMA", "FastAPI", "TensorFlow"],
    responsibilities: ["Reconnaissance vocale", "Traitement NLP", "Génération de contenu", "Analyse prédictive"],
    color: "bg-blue-100 text-blue-800"
  },
  {
    name: "PDF Generator",
    description: "Microservice de génération de documents PDF",
    technologies: ["Java", "iText", "Apache PDFBox", "Spring Boot"],
    responsibilities: ["Génération PDF", "Templates", "Mise en forme", "Validation"],
    color: "bg-purple-100 text-purple-800"
  },
  {
    name: "PDF Signature",
    description: "Service de signature numérique des documents",
    technologies: ["Java", "BouncyCastle", "X.509", "PKCS#7"],
    responsibilities: ["Signature numérique", "Certificats", "Horodatage", "Validation"],
    color: "bg-orange-100 text-orange-800"
  },
  {
    name: "Storage Service",
    description: "Service de stockage et d'archivage des documents",
    technologies: ["MinIO", "Elasticsearch", "Redis", "PostgreSQL"],
    responsibilities: ["Stockage fichiers", "Indexation", "Recherche", "Archivage"],
    color: "bg-indigo-100 text-indigo-800"
  },
  {
    name: "Email Service",
    description: "Service d'envoi et de gestion des emails",
    technologies: ["Spring Boot", "JavaMail", "SMTP", "Templates"],
    responsibilities: ["Envoi d'emails", "Templates", "Notifications", "Tracking"],
    color: "bg-teal-100 text-teal-800"
  }
]

const architecturalPrinciples = [
  {
    title: "Scalabilité Horizontale",
    description: "Chaque microservice peut être mis à l'échelle indépendamment selon les besoins",
    icon: Layers
  },
  {
    title: "Résilience",
    description: "Circuit breakers et retry patterns pour une haute disponibilité",
    icon: Shield
  },
  {
    title: "Observabilité",
    description: "Monitoring, logging et tracing distribués pour une visibilité complète",
    icon: GitBranch
  },
  {
    title: "Sécurité",
    description: "Chiffrement end-to-end et authentification à tous les niveaux",
    icon: Lock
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
          <Server className="w-4 h-4 mr-2" />
          Architecture Technique
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Architecture
          <span className="text-blue-600 block">Microservices Moderne</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Une architecture distribuée, scalable et sécurisée conçue pour répondre 
          aux exigences des environnements médicaux critiques.
        </p>
      </div>

      {/* Architectural Principles */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Principes Architecturaux
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {architecturalPrinciples.map((principle, index) => (
            <Card key={index} className="text-center border-2 hover:border-blue-200 transition-colors">
              <CardHeader>
                <principle.icon className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <CardTitle className="text-lg">{principle.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">{principle.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Microservices Overview */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Microservices
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {microservices.map((service, index) => (
            <Card key={index} className="border-2 hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                  <Badge className={service.color}>Service</Badge>
                </div>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-sm text-gray-900 mb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-1">
                    {service.technologies.map((tech, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-gray-900 mb-2">Responsabilités</h4>
                  <ul className="space-y-1">
                    {service.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-center text-xs text-gray-600">
                        <CheckCircle className="w-3 h-3 text-green-500 mr-2 flex-shrink-0" />
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Data Flow */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Flux de Données
        </h2>
        <Card className="p-8">
          <div className="grid md:grid-cols-5 gap-4 items-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-green-600 font-bold">1</span>
              </div>
              <h3 className="font-semibold text-sm">Médecin</h3>
              <p className="text-xs text-gray-600">Dictée vocale</p>
            </div>
            <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-blue-600 font-bold">2</span>
              </div>
              <h3 className="font-semibold text-sm">Gateway</h3>
              <p className="text-xs text-gray-600">Routage sécurisé</p>
            </div>
            <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-purple-600 font-bold">3</span>
              </div>
              <h3 className="font-semibold text-sm">IA Processing</h3>
              <p className="text-xs text-gray-600">Analyse & génération</p>
            </div>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-4 items-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-orange-600 font-bold">4</span>
              </div>
              <h3 className="font-semibold text-sm">PDF & Signature</h3>
              <p className="text-xs text-gray-600">Génération & signature</p>
            </div>
            <ArrowRight className="w-6 h-6 text-gray-400 mx-auto" />
            <div className="text-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-teal-600 font-bold">5</span>
              </div>
              <h3 className="font-semibold text-sm">Stockage & Envoi</h3>
              <p className="text-xs text-gray-600">Archivage & distribution</p>
            </div>
          </div>
        </Card>
      </section>

      {/* Technical Stack */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          Stack Technologique
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Server className="w-5 h-5 mr-2 text-green-600" />
                Backend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Java Spring Boot</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Python FastAPI</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Spring Cloud Gateway</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Keycloak</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="w-5 h-5 mr-2 text-blue-600" />
                Données
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">PostgreSQL</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Elasticsearch</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Redis</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">MinIO</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Cloud className="w-5 h-5 mr-2 text-purple-600" />
                Infrastructure
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Docker & Kubernetes</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">Prometheus & Grafana</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">ELK Stack</span>
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                  <span className="text-sm">CI/CD Pipeline</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-white">
        <h2 className="text-3xl font-bold mb-4">
          Architecture Prête pour l'Entreprise
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Découvrez comment notre architecture peut s'adapter à vos besoins
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3">
              Consultation Technique
            </Button>
          </Link>
          <Link href="/features">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-3">
              Voir les Fonctionnalités
            </Button>
          </Link>
        </div>
      </section>
    </div>
  </div>
)
}
