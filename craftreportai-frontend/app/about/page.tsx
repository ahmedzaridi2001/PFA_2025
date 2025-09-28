import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Heart, Target, Users, Award, Globe, Lightbulb, Shield, CheckCircle } from 'lucide-react'

export default function AboutPage() {
const values = [
{
  icon: Heart,
  title: "Passion pour la Santé",
  description: "Nous croyons que la technologie peut améliorer les soins de santé et la vie des patients.",
  color: "text-red-600"
},
{
  icon: Shield,
  title: "Sécurité Avant Tout",
  description: "La protection des données médicales est notre priorité absolue dans tout ce que nous développons.",
  color: "text-blue-600"
},
{
  icon: Lightbulb,
  title: "Innovation Continue",
  description: "Nous repoussons constamment les limites de l'IA pour créer des solutions révolutionnaires.",
  color: "text-yellow-600"
},
{
  icon: Users,
  title: "Collaboration",
  description: "Nous travaillons main dans la main avec les professionnels de santé pour comprendre leurs besoins.",
  color: "text-green-600"
}
]

const team = [
{
  name: "Dr. Fatima Zahra El Amrani",
  role: "CEO & Co-fondatrice",
  description: "Médecin généraliste avec 15 ans d'expérience, passionnée par l'innovation médicale.",
  character: "👩‍⚕️" // Emoji ajouté
},
{
  name: "Mohamed Dallal",
  role: "CTO & Co-fondateur",
  description: "Expert en IA et architectures distribuées, ancien ingénieur chez une grande tech marocaine.",
  character: "👨‍💻" // Emoji ajouté
},
{
  name: "Ahmed Zaridi",
  role: "Head of Product",
  description: "Designer UX/UI spécialisée dans les interfaces médicales, 10 ans d'expérience.",
  character: "🧑🏻‍💻" // Emoji ajouté
},
{
  name: "Dr. Youssef Mansour",
  role: "Medical Advisor",
  description: "Cardiologue et expert en systèmes d'information hospitaliers au Maroc.",
  character: "👨‍⚕️" // Emoji ajouté
}
]

const milestones = [
{
  year: "2025",
  title: "Fondation de CraftReportAI au Maroc",
  description: "Création de l'entreprise avec une vision claire : révolutionner la prescription médicale dans la région."
},
{
  year: "2026",
  title: "Première version MVP et adaptation locale",
  description: "Lancement de la première version avec reconnaissance vocale et génération PDF, spécifiquement adaptée aux besoins du marché marocain."
},
{
  year: "2027",
  title: "Intégration de l'IA avancée et expansion",
  description: "Déploiement de l'IA OLLAMA et des microservices pour une solution complète et performante, début de l'expansion vers d'autres marchés africains."
},
{
  year: "2028",
  title: "Certification et leadership régional",
  description: "Obtention des certifications nécessaires pour le secteur médical marocain et affirmation de notre position de leader dans la région."
}
]

const stats = [
{ number: "10,000+", label: "Prescriptions générées" },
{ number: "500+", label: "Médecins utilisateurs" },
{ number: "99.9%", label: "Disponibilité" },
{ number: "24/7", label: "Support technique" }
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
        <Heart className="w-4 h-4 mr-2" />
        À Propos de Nous
      </Badge>
      <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
        Notre Mission :
        <span className="text-green-600 block">Transformer la Médecine</span>
      </h1>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        CraftReportAI est née de la volonté de simplifier et sécuriser la prescription médicale 
        grâce à l'intelligence artificielle, pour que les médecins puissent se concentrer sur 
        l'essentiel : soigner leurs patients.
      </p>
    </div>

    {/* Stats Section */}
    <section className="mb-16">
      <div className="grid md:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-4xl font-bold text-green-600 mb-2">{stat.number}</div>
            <div className="text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="mb-16">
      <div className="grid md:grid-cols-2 gap-12">
        <Card className="border-2 border-green-200">
          <CardHeader>
            <Target className="w-12 h-12 text-green-600 mb-4" />
            <CardTitle className="text-2xl">Notre Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 leading-relaxed">
              Révolutionner la prescription médicale en combinant intelligence artificielle, 
              sécurité de pointe et expérience utilisateur exceptionnelle. Nous voulons 
              permettre aux professionnels de santé de gagner du temps tout en améliorant 
              la qualité et la sécurité des prescriptions.
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 border-blue-200">
          <CardHeader>
            <Globe className="w-12 h-12 text-blue-600 mb-4" />
            <CardTitle className="text-2xl">Notre Vision</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 leading-relaxed">
              Devenir la référence mondiale en matière de prescription médicale intelligente. 
              Nous imaginons un futur où chaque prescription est optimisée par l'IA, 
              où les erreurs médicamenteuses appartiennent au passé, et où les médecins 
              disposent d'un assistant intelligent pour leurs décisions thérapeutiques.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>

    {/* Values */}
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        Nos Valeurs
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {values.map((value, index) => (
          <Card key={index} className="text-center border-2 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <value.icon className={`w-12 h-12 ${value.color} mx-auto mb-4`} />
              <CardTitle className="text-lg">{value.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">{value.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>

    {/* Timeline */}
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        Notre Histoire
      </h2>
      <div className="space-y-8">
        {milestones.map((milestone, index) => (
          <div key={index} className="flex items-start space-x-6">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 font-bold">{milestone.year}</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
              <p className="text-gray-600">{milestone.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Team */}
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        Notre Équipe
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {team.map((member, index) => (
          <Card key={index} className="text-center border-2 hover:shadow-lg transition-all duration-300">
            <CardHeader>
              {/* Remplacer le composant Image par un div avec l'emoji */}
              <div className="w-24 h-24 text-6xl flex items-center justify-center mx-auto mb-4">
                {member.character}
              </div>
              <CardTitle className="text-lg">{member.name}</CardTitle>
              <CardDescription className="text-green-600 font-medium">
                {member.role}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">{member.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>

    {/* Certifications */}
    <section className="mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
        Certifications & Conformité
      </h2>
      <div className="grid md:grid-cols-3 gap-8">
        <Card className="text-center">
          <CardHeader>
            <Award className="w-12 h-12 text-gold-600 mx-auto mb-4" />
            <CardTitle>ISO 27001</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Certification de sécurité de l'information pour la protection des données médicales
            </p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <CardTitle>RGPD</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Conformité totale au Règlement Général sur la Protection des Données
            </p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <CardTitle>HDS</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Hébergement de Données de Santé certifié pour la France
            </p>
          </CardContent>
        </Card>
      </div>
    </section>

    {/* CTA Section */}
    <section className="text-center bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-12 text-white">
      <h2 className="text-3xl font-bold mb-4">
        Rejoignez Notre Mission
      </h2>
      <p className="text-xl mb-8 opacity-90">
        Ensemble, transformons l'avenir de la prescription médicale
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link href="/contact">
          <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-3">
            Nous Contacter
          </Button>
        </Link>
        <Link href="/login">
          <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600 text-lg px-8 py-3">
            Essayer Maintenant
          </Button>
        </Link>
      </div>
    </section>
  </div>
</div>
)
}
