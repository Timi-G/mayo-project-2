import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Facebook, Instagram, Twitter, Star, Send, Bot, Filter } from "lucide-react"

export default function MessagesPage() {
  const messages = [
    {
      id: 1,
      platform: "Facebook",
      icon: Facebook,
      customer: "Marie Dubois",
      avatar: "/placeholder.svg?height=40&width=40",
      message: "Bonjour, êtes-vous ouverts le dimanche ?",
      time: "Il y a 5 min",
      status: "auto-replied",
      aiResponse:
        "Bonjour Marie ! Oui, nous sommes ouverts le dimanche de 12h à 22h. Nous serions ravis de vous accueillir !",
      sentiment: "neutral",
    },
    {
      id: 2,
      platform: "Instagram",
      icon: Instagram,
      customer: "Pierre Martin",
      avatar: "/placeholder.svg?height=40&width=40",
      message: "Superbe plat ! Compliments au chef 👨‍🍳 #delicious",
      time: "Il y a 15 min",
      status: "pending",
      sentiment: "positive",
    },
    {
      id: 3,
      platform: "Google",
      icon: Star,
      customer: "Sophie Laurent",
      avatar: "/placeholder.svg?height=40&width=40",
      message: "Service décevant, attente trop longue. Je ne recommande pas.",
      time: "Il y a 1h",
      status: "needs-attention",
      sentiment: "negative",
      rating: 2,
    },
    {
      id: 4,
      platform: "Twitter",
      icon: Twitter,
      customer: "Lucas Moreau",
      avatar: "/placeholder.svg?height=40&width=40",
      message: "Quelle est votre spécialité du jour ?",
      time: "Il y a 2h",
      status: "auto-replied",
      aiResponse:
        "Bonjour Lucas ! Notre spécialité du jour est le saumon grillé aux légumes de saison. Réservez vite !",
      sentiment: "neutral",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "auto-replied":
        return <Badge className="bg-green-100 text-green-800">Réponse Auto</Badge>
      case "pending":
        return <Badge className="bg-yellow-100 text-yellow-800">En Attente</Badge>
      case "needs-attention":
        return <Badge className="bg-red-100 text-red-800">Attention Requise</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case "Facebook":
        return "text-blue-600"
      case "Instagram":
        return "text-pink-600"
      case "Twitter":
        return "text-blue-400"
      case "Google":
        return "text-yellow-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Gestion des Messages</h2>
          <p className="text-muted-foreground">
            Gérez tous vos messages et commentaires depuis une interface centralisée
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filtrer
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">Tous les Messages</TabsTrigger>
          <TabsTrigger value="pending">En Attente</TabsTrigger>
          <TabsTrigger value="auto-replied">Réponses Auto</TabsTrigger>
          <TabsTrigger value="needs-attention">Attention Requise</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {messages.map((message) => (
            <Card key={message.id}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <message.icon className={`h-5 w-5 ${getPlatformColor(message.platform)}`} />
                    <div>
                      <CardTitle className="text-base">{message.customer}</CardTitle>
                      <CardDescription>{message.time}</CardDescription>
                    </div>
                  </div>
                  {getStatusBadge(message.status)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={message.avatar || "/placeholder.svg"} />
                    <AvatarFallback>
                      {message.customer
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm">{message.message}</p>
                      {message.rating && (
                        <div className="flex items-center mt-2">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${i < message.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {message.aiResponse && (
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Bot className="h-4 w-4 text-blue-600" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="bg-blue-50 p-3 rounded-lg">
                        <p className="text-sm">{message.aiResponse}</p>
                      </div>
                    </div>
                  </div>
                )}

                {message.status === "pending" || message.status === "needs-attention" ? (
                  <div className="space-y-3">
                    <Textarea placeholder="Tapez votre réponse..." className="min-h-[80px]" />
                    <div className="flex justify-between items-center">
                      <Button variant="outline" size="sm">
                        <Bot className="mr-2 h-4 w-4" />
                        Suggérer une Réponse IA
                      </Button>
                      <Button size="sm">
                        <Send className="mr-2 h-4 w-4" />
                        Envoyer
                      </Button>
                    </div>
                  </div>
                ) : null}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="pending">
          <Card>
            <CardHeader>
              <CardTitle>Messages en Attente</CardTitle>
              <CardDescription>Messages nécessitant une réponse manuelle</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Filtrage des messages en attente...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="auto-replied">
          <Card>
            <CardHeader>
              <CardTitle>Réponses Automatiques</CardTitle>
              <CardDescription>Messages traités automatiquement par l'IA</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Filtrage des réponses automatiques...</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="needs-attention">
          <Card>
            <CardHeader>
              <CardTitle>Attention Requise</CardTitle>
              <CardDescription>Messages nécessitant une attention particulière</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Filtrage des messages nécessitant une attention...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
