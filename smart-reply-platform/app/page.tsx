import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageSquare, Bot, BarChart3, Zap, Shield, Users } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const features = [
    {
      icon: MessageSquare,
      title: "Centralisation des Messages",
      description: "Tous vos messages de réseaux sociaux et Google My Business dans une seule interface",
    },
    {
      icon: Bot,
      title: "Réponses IA Automatiques",
      description: "Intelligence artificielle pour répondre automatiquement aux questions fréquentes",
    },
    {
      icon: BarChart3,
      title: "Analyses Avancées",
      description: "Statistiques détaillées sur vos interactions et performances",
    },
    {
      icon: Zap,
      title: "Publication Multi-Plateformes",
      description: "Publiez sur tous vos réseaux sociaux en un seul clic",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800">Plateforme de Gestion des Réseaux Sociaux</Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Smart Reply Platform</h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Centralisez la gestion de vos réseaux sociaux et Google My Business. Automatisez vos réponses avec l'IA et
            boostez votre engagement client.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/dashboard">
                <Users className="mr-2 h-5 w-5" />
                Espace Entreprise
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/admin">
                <Shield className="mr-2 h-5 w-5" />
                Administration
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <div className="mx-auto mb-4 p-3 bg-blue-100 rounded-full w-fit">
                  <feature.icon className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-8 md:grid-cols-2 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-green-600" />
                Pour les Entreprises
              </CardTitle>
              <CardDescription>Gérez vos réseaux sociaux et interactions clients</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm">
                <li>✓ Connexion de tous vos comptes sociaux</li>
                <li>✓ Réponses automatiques personnalisées</li>
                <li>✓ Gestion centralisée des messages</li>
                <li>✓ Publication multi-plateformes</li>
                <li>✓ Analyses et statistiques détaillées</li>
              </ul>
              <Button asChild className="w-full">
                <Link href="/dashboard">Accéder au Tableau de Bord</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                Pour les Administrateurs
              </CardTitle>
              <CardDescription>Gérez les entreprises et contrôlez les accès</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm">
                <li>✓ Gestion complète des entreprises</li>
                <li>✓ Contrôle des droits d'accès</li>
                <li>✓ Supervision des activités</li>
                <li>✓ Rapports globaux</li>
                <li>✓ Configuration système</li>
              </ul>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/admin">Panneau d'Administration</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Plateformes Supportées</h2>
          <div className="flex justify-center items-center gap-8 opacity-60">
            <div className="text-blue-600 font-semibold">Facebook</div>
            <div className="text-pink-600 font-semibold">Instagram</div>
            <div className="text-blue-400 font-semibold">Twitter</div>
            <div className="text-blue-700 font-semibold">LinkedIn</div>
            <div className="text-black font-semibold">TikTok</div>
            <div className="text-yellow-600 font-semibold">Google My Business</div>
          </div>
        </div>
      </div>
    </div>
  )
}
