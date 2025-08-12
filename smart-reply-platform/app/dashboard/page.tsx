import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MessageSquare, Users, Clock, Facebook, Instagram, Twitter, Linkedin, Star } from "lucide-react"

export default function CompanyDashboard() {
  const stats = [
    {
      title: "Messages Reçus",
      value: "47",
      description: "Aujourd'hui",
      icon: MessageSquare,
      trend: "+12%",
    },
    {
      title: "Réponses Automatiques",
      value: "34",
      description: "Traitées par l'IA",
      icon: Clock,
      trend: "72%",
    },
    {
      title: "Engagement",
      value: "2,847",
      description: "Interactions ce mois",
      icon: Users,
      trend: "+23%",
    },
    {
      title: "Note Moyenne",
      value: "4.8",
      description: "Google My Business",
      icon: Star,
      trend: "+0.2",
    },
  ]

  const recentMessages = [
    {
      platform: "Facebook",
      icon: Facebook,
      customer: "Marie Dubois",
      message: "Bonjour, êtes-vous ouverts le dimanche ?",
      time: "Il y a 5 min",
      status: "auto-replied",
      sentiment: "neutral",
    },
    {
      platform: "Instagram",
      icon: Instagram,
      customer: "Pierre Martin",
      message: "Superbe plat ! Compliments au chef 👨‍🍳",
      time: "Il y a 15 min",
      status: "pending",
      sentiment: "positive",
    },
    {
      platform: "Google",
      icon: Star,
      customer: "Sophie Laurent",
      message: "Service décevant, attente trop longue...",
      time: "Il y a 1h",
      status: "needs-attention",
      sentiment: "negative",
    },
  ]

  const connectedPlatforms = [
    { name: "Facebook", icon: Facebook, status: "connected", color: "text-blue-600" },
    { name: "Instagram", icon: Instagram, status: "connected", color: "text-pink-600" },
    { name: "Twitter", icon: Twitter, status: "connected", color: "text-blue-400" },
    { name: "LinkedIn", icon: Linkedin, status: "connected", color: "text-blue-700" },
    { name: "Google My Business", icon: Star, status: "connected", color: "text-yellow-600" },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "auto-replied":
        return <Badge className="bg-green-100 text-green-800">Réponse Auto</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">En Attente</Badge>
      case "needs-attention":
        return <Badge className="bg-red-100 text-red-800">Attention</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Tableau de Bord</h2>
        <p className="text-muted-foreground">Vue d'ensemble de vos réseaux sociaux et interactions clients</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.description}</p>
              <div className="flex items-center pt-1">
                <Badge variant="secondary" className="text-xs">
                  {stat.trend}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Messages Récents</CardTitle>
            <CardDescription>Derniers messages et commentaires reçus</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentMessages.map((message, index) => (
                <div key={index} className="flex items-start space-x-4 p-3 border rounded-lg">
                  <div className="flex-shrink-0">
                    <message.icon
                      className={`h-5 w-5 ${message.platform === "Facebook" ? "text-blue-600" : message.platform === "Instagram" ? "text-pink-600" : "text-yellow-600"}`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{message.customer}</p>
                      {getStatusBadge(message.status)}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{message.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{message.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full mt-4 bg-transparent" variant="outline">
              Voir Tous les Messages
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Plateformes Connectées</CardTitle>
            <CardDescription>État de vos connexions aux réseaux sociaux</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {connectedPlatforms.map((platform) => (
              <div key={platform.name} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <platform.icon className={`h-5 w-5 ${platform.color}`} />
                  <span className="font-medium">{platform.name}</span>
                </div>
                <Badge className="bg-green-100 text-green-800">Connecté</Badge>
              </div>
            ))}
            <Button className="w-full bg-transparent" variant="outline">
              <MessageSquare className="mr-2 h-4 w-4" />
              Publier sur Toutes les Plateformes
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
