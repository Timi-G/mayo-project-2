import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Star,
  Plus,
  Settings,
  AlertCircle,
  CheckCircle,
} from "lucide-react"

export default function SocialAccountsPage() {
  const platforms = [
    {
      name: "Facebook",
      icon: Facebook,
      connected: true,
      status: "active",
      followers: "2,847",
      lastSync: "Il y a 5 min",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      name: "Instagram",
      icon: Instagram,
      connected: true,
      status: "active",
      followers: "5,234",
      lastSync: "Il y a 10 min",
      color: "text-pink-600",
      bgColor: "bg-pink-50",
    },
    {
      name: "Twitter",
      icon: Twitter,
      connected: true,
      status: "error",
      followers: "1,456",
      lastSync: "Il y a 2h",
      color: "text-blue-400",
      bgColor: "bg-blue-50",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      connected: false,
      status: "disconnected",
      followers: "-",
      lastSync: "-",
      color: "text-blue-700",
      bgColor: "bg-blue-50",
    },
    {
      name: "TikTok",
      icon: Youtube,
      connected: false,
      status: "disconnected",
      followers: "-",
      lastSync: "-",
      color: "text-black",
      bgColor: "bg-gray-50",
    },
    {
      name: "Google My Business",
      icon: Star,
      connected: true,
      status: "active",
      followers: "4.8★ (234 avis)",
      lastSync: "Il y a 1h",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />
      default:
        return <AlertCircle className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800">Connecté</Badge>
      case "error":
        return <Badge className="bg-red-100 text-red-800">Erreur</Badge>
      default:
        return <Badge variant="secondary">Non Connecté</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Comptes Réseaux Sociaux</h2>
        <p className="text-muted-foreground">Connectez et gérez vos comptes de réseaux sociaux et Google My Business</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {platforms.map((platform) => (
          <Card key={platform.name} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${platform.bgColor}`}>
                    <platform.icon className={`h-6 w-6 ${platform.color}`} />
                  </div>
                  <div>
                    <CardTitle className="text-base">{platform.name}</CardTitle>
                    <div className="flex items-center space-x-2 mt-1">
                      {getStatusIcon(platform.status)}
                      {getStatusBadge(platform.status)}
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {platform.connected ? (
                <>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Abonnés/Avis:</span>
                      <span className="font-medium">{platform.followers}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Dernière sync:</span>
                      <span className="font-medium">{platform.lastSync}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Réponses automatiques</span>
                    <Switch defaultChecked={platform.status === "active"} />
                  </div>

                  {platform.status === "error" ? (
                    <Button className="w-full bg-transparent" variant="outline">
                      <AlertCircle className="mr-2 h-4 w-4" />
                      Reconnecter
                    </Button>
                  ) : (
                    <Button className="w-full bg-transparent" variant="outline">
                      Gérer le Compte
                    </Button>
                  )}
                </>
              ) : (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Connectez votre compte {platform.name} pour centraliser vos messages et automatiser vos réponses.
                  </p>
                  <Button className="w-full">
                    <Plus className="mr-2 h-4 w-4" />
                    Connecter {platform.name}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Instructions de Connexion</CardTitle>
          <CardDescription>Guide pour connecter vos comptes de réseaux sociaux</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h4 className="font-medium">Réseaux Sociaux</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Autorisez l'accès à vos pages/comptes professionnels</li>
                <li>• Accordez les permissions de lecture et d'écriture</li>
                <li>• Vérifiez que vous êtes administrateur du compte</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium">Google My Business</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Connectez-vous avec votre compte Google</li>
                <li>• Sélectionnez votre établissement</li>
                <li>• Autorisez la gestion des avis et messages</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
