import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Brain, FileText, Shield, Zap, Database, Lock, Mic, Users, Calendar, Search, BarChart3, Globe, Smartphone, Cloud, CheckCircle } from 'lucide-react'

export default function FeaturesPage() {
const features = [
  {
    icon: Brain,
    title: "Intelligence Artificielle Avancée",
    description: "IA générative basée sur OLLAMA pour l'analyse des symptômes et la génération automatique de prescriptions",
    benefits: ["Analyse contextuelle des symptômes", "Suggestions de traitement personnalisées", "Apprentissage continu", "Précision diagnostique améliorée"],
    color: "text-green-600"
  },
  {
    icon: Mic,
    title: "Reconnaissance Vocale",
    description: "Dictée vocale intelligente pour une saisie rapide et naturelle des prescriptions",
    benefits: ["Transcription en temps réel", "Support multilingue", "Correction automatique", "Interface mains-libres"],
    color: "text-blue-600"
  },
  {
    icon: FileText,
    title: "Génération PDF Intelligente",
    description: "Création automatique de documents PDF conformes aux standards médicaux",
    benefits: ["Templates personnalisables", "Mise en forme automatique", "Conformité réglementaire", "Export multi-formats"],
    color: "text-purple-600"
  },
  {
    icon: Shield,
    title: "Signature Numérique Sécurisée",
    description: "Signature électronique certifiée conforme aux normes de sécurité médicale",
    benefits: ["Certificats numériques", "Horodatage sécurisé", "Traçabilité complète", "Validation juridique"],
    color: "text-red-600"
  },
  {
    icon: Lock,
    title: "Sécurité Keycloak",
    description: "Authentification et autorisation robustes avec gestion des rôles et permissions",
    benefits: ["SSO (Single Sign-On)", "Gestion des rôles", "Audit de sécurité", "Conformité RGPD"],
    color: "text-orange-600"
  },
  {
    icon: Database,
    title: "Stockage et Recherche Avancée",
    description: "Stockage sécurisé avec Elasticsearch pour une recherche rapide et précise",
    benefits: ["Recherche full-text", "Indexation intelligente", "Sauvegarde automatique", "Archivage sécurisé"],
    color: "text-indigo-600"
  },
  {
    icon: Zap,
    title: "Architecture Microservices",
    description: "Performance optimale grâce à une architecture distribuée et scalable",
    benefits: ["Haute disponibilité", "Scalabilité automatique", "Déploiement continu", "Monitoring en temps réel"],
    color: "text-yellow-600"
  },
  {
    icon: Globe,
    title: "Intégration API",
    description: "APIs RESTful pour l'intégration avec les systèmes existants",
    benefits: ["Documentation OpenAPI", "SDK multi-langages", "Webhooks", "Rate limiting"],
    color: "text-teal-600"
  },
  {
    icon: Smartphone,
    title: "Interface Responsive",
    description: "Accès optimal sur tous les appareils : desktop, tablette, mobile",
    benefits: ["Design adaptatif", "Mode hors-ligne", "Synchronisation", "UX optimisée"],
    color: "text-pink-600"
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
        <Badge className="mb-6 bg-green-100 text-green-800">
          <Brain className="w-4 h-4 mr-2" />
          Fonctionnalités Avancées
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Une Suite Complète pour la
          <span className="text-green-600 block">Prescription Médicale</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Découvrez toutes les fonctionnalités qui font de CraftReportAI la solution 
          de référence pour les professionnels de santé modernes.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        {features.map((feature, index) => (
          <Card key={index} className="border-2 hover:border-green-200 transition-all duration-300 hover:shadow-lg">
            <CardHeader>
              <feature.icon className={`w-12 h-12 ${feature.color} mb-4`} />
              <CardTitle className="text-xl">{feature.title}</CardTitle>
              <CardDescription className="text-base">
                {feature.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {feature.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Workflow Section */}
      <section className="mb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Workflow Intelligent
          </h2>
          <p className="text-xl text-gray-600">
            Un processus optimisé de la consultation à la prescription
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mic className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">1. Dictée Vocale</h3>
            <p className="text-sm text-gray-600">Dictez votre prescription naturellement</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">2. Analyse IA</h3>
            <p className="text-sm text-gray-600">L'IA analyse et structure les données</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">3. Génération PDF</h3>
            <p className="text-sm text-gray-600">Création automatique du document</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-red-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">4. Signature & Envoi</h3>
            <p className="text-sm text-gray-600">Signature numérique et distribution</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-12 text-white">
        <h2 className="text-3xl font-bold mb-4">
          Prêt à Découvrir CraftReportAI ?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Testez toutes ces fonctionnalités gratuitement pendant 30 jours
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/login">
            <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-3">
              Essai Gratuit
            </Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600 text-lg px-8 py-3">
              Demander une Démo
            </Button>
          </Link>
        </div>
      </section>
    </div>
  </div>
)
}
