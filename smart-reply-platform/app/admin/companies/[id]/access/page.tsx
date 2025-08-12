import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, Save, Shield, Users, MessageSquare, Bot, BarChart3, Share2 } from "lucide-react"
import Link from "next/link"

export default function CompanyAccessPage({ params }: { params: { id: string } }) {
  const companyName = "Restaurant Le Gourmet" // This would come from the database

  const features = [
    {
      id: "messages",
      name: "Gestion des Messages",
      description: "Accès à la boîte de réception centralisée",
      icon: MessageSquare,
      enabled: true,
      plan: "basic",
    },
    {
      id: "ai-responses",
      name: "Réponses IA Automatiques",
      description: "Configuration et utilisation de l'IA pour les réponses",
      icon: Bot,
      enabled: true,
      plan: "standard",
    },
    {
      id: "social-publishing",
      name: "Publication Multi-Plateformes",
      description: "Publier sur plusieurs réseaux sociaux simultanément",
      icon: Share2,
      enabled: true,
      plan: "standard",
    },
    {
      id: "advanced-analytics",
      name: "Analyses Avancées",
      description: "Rapports détaillés et statistiques approfondies",
      icon: BarChart3,
      enabled: false,
      plan: "premium",
    },
    {
      id: "team-management",
      name: "Gestion d'Équipe",
      description: "Ajouter et gérer plusieurs utilisateurs",
      icon: Users,
      enabled: false,
      plan: "premium",
    },
  ]

  const platformLimits = [
    { name: "Facebook", enabled: true, plan: "basic" },
    { name: "Instagram", enabled: true, plan: "basic" },
    { name: "Twitter", enabled: true, plan: "standard" },
    { name: "LinkedIn", enabled: false, plan: "standard" },
    { name: "TikTok", enabled: false, plan: "premium" },
    { name: "Google My Business", enabled: true, plan: "basic" },
  ]

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case "basic":
        return <Badge variant="secondary">Basic</Badge>
      case "standard":
        return <Badge className="bg-blue-100 text-blue-800">Standard</Badge>
      case "premium":
        return <Badge className="bg-purple-100 text-purple-800">Premium</Badge>
      default:
        return <Badge variant="secondary">{plan}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/admin/companies">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour
          </Link>
        </Button>
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Droits d'Accès - {companyName}</h2>
          <p className="text-muted-foreground">Configurez les fonctionnalités et limites pour cette entreprise</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Plan et Statut
              </CardTitle>
              <CardDescription>Configuration générale du compte entreprise</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="plan">Plan Actuel</Label>
                  <Select defaultValue="standard">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basic">Basic - 2 plateformes</SelectItem>
                      <SelectItem value="standard">Standard - 5 plateformes</SelectItem>
                      <SelectItem value="premium">Premium - Illimité</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Statut du Compte</Label>
                  <Select defaultValue="active">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Actif</SelectItem>
                      <SelectItem value="suspended">Suspendu</SelectItem>
                      <SelectItem value="trial">Période d'Essai</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">Compte Actif</Label>
                  <p className="text-sm text-muted-foreground">L'entreprise peut accéder à la plateforme</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Fonctionnalités Autorisées</CardTitle>
              <CardDescription>Contrôlez l'accès aux différentes fonctionnalités de la plateforme</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {features.map((feature) => (
                <div key={feature.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <feature.icon className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <div className="font-medium">{feature.name}</div>
                      <div className="text-sm text-muted-foreground">{feature.description}</div>
                      <div className="mt-1">{getPlanBadge(feature.plan)}</div>
                    </div>
                  </div>
                  <Switch defaultChecked={feature.enabled} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Plateformes Autorisées</CardTitle>
              <CardDescription>Sélectionnez les plateformes que l'entreprise peut connecter</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {platformLimits.map((platform) => (
                <div key={platform.name} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="font-medium">{platform.name}</span>
                    {getPlanBadge(platform.plan)}
                  </div>
                  <Switch defaultChecked={platform.enabled} />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Limites Actuelles</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span>Messages/mois :</span>
                <span className="font-medium">234 / 1000</span>
              </div>
              <div className="flex justify-between">
                <span>Plateformes connectées :</span>
                <span className="font-medium">3 / 5</span>
              </div>
              <div className="flex justify-between">
                <span>Utilisateurs :</span>
                <span className="font-medium">2 / 5</span>
              </div>
              <div className="flex justify-between">
                <span>Publications/jour :</span>
                <span className="font-medium">12 / 50</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Historique des Modifications</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Plan modifié :</span>
                  <span className="text-muted-foreground">Il y a 2j</span>
                </div>
                <div className="flex justify-between">
                  <span>IA activée :</span>
                  <span className="text-muted-foreground">Il y a 1 sem</span>
                </div>
                <div className="flex justify-between">
                  <span>Compte créé :</span>
                  <span className="text-muted-foreground">Il y a 1 mois</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Actions Rapides</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Réinitialiser Limites
              </Button>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Envoyer Notification
              </Button>
              <Button variant="outline" size="sm" className="w-full bg-transparent text-red-600">
                Suspendre Compte
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline">Annuler</Button>
        <Button>
          <Save className="mr-2 h-4 w-4" />
          Sauvegarder les Modifications
        </Button>
      </div>
    </div>
  )
}
