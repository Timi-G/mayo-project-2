import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Building2, MessageSquare, TrendingUp, AlertCircle, CheckCircle } from "lucide-react"

export default function AdminDashboard() {
  const stats = [
    {
      title: "Entreprises Actives",
      value: "24",
      description: "Entreprises utilisant la plateforme",
      icon: Building2,
      trend: "+12%",
    },
    {
      title: "Utilisateurs Totaux",
      value: "156",
      description: "Utilisateurs enregistrés",
      icon: Users,
      trend: "+8%",
    },
    {
      title: "Messages Traités",
      value: "2,847",
      description: "Messages traités ce mois",
      icon: MessageSquare,
      trend: "+23%",
    },
    {
      title: "Taux de Réponse IA",
      value: "87%",
      description: "Réponses automatiques réussies",
      icon: TrendingUp,
      trend: "+5%",
    },
  ]

  const recentActivities = [
    {
      company: "Restaurant Le Gourmet",
      action: "Nouvelle connexion Instagram",
      time: "Il y a 2h",
      status: "success",
    },
    {
      company: "Boutique Mode & Style",
      action: "Configuration FAQ mise à jour",
      time: "Il y a 4h",
      status: "success",
    },
    {
      company: "Garage Auto Plus",
      action: "Erreur connexion Facebook",
      time: "Il y a 6h",
      status: "error",
    },
    {
      company: "Salon Beauté Divine",
      action: "Nouveau compte créé",
      time: "Il y a 1j",
      status: "success",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Tableau de Bord Administrateur</h2>
        <p className="text-muted-foreground">Vue d'ensemble de la plateforme et gestion des entreprises</p>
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
            <CardTitle>Activités Récentes</CardTitle>
            <CardDescription>Dernières actions des entreprises sur la plateforme</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {activity.status === "success" ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-red-500" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.company}</p>
                    <p className="text-sm text-gray-500">{activity.action}</p>
                  </div>
                  <div className="flex-shrink-0 text-sm text-gray-500">{activity.time}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Actions Rapides</CardTitle>
            <CardDescription>Raccourcis vers les fonctions d'administration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <Users className="mr-2 h-4 w-4" />
              Gérer les Entreprises
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <Building2 className="mr-2 h-4 w-4" />
              Ajouter une Nouvelle Entreprise
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <MessageSquare className="mr-2 h-4 w-4" />
              Voir les Messages en Attente
            </Button>
            <Button className="w-full justify-start bg-transparent" variant="outline">
              <TrendingUp className="mr-2 h-4 w-4" />
              Rapports Détaillés
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
