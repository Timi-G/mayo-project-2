import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Facebook, Instagram, Twitter, Linkedin, ImageIcon, Calendar, Send, Eye } from "lucide-react"

export default function PublishPage() {
  const platforms = [
    { id: "facebook", name: "Facebook", icon: Facebook, connected: true, color: "text-blue-600" },
    { id: "instagram", name: "Instagram", icon: Instagram, connected: true, color: "text-pink-600" },
    { id: "twitter", name: "Twitter", icon: Twitter, connected: true, color: "text-blue-400" },
    { id: "linkedin", name: "LinkedIn", icon: Linkedin, connected: false, color: "text-blue-700" },
  ]

  const scheduledPosts = [
    {
      id: 1,
      content: "Découvrez notre nouveau menu de saison ! 🍂 Des saveurs automnales qui réchauffent le cœur.",
      platforms: ["Facebook", "Instagram"],
      scheduledFor: "2024-01-15 18:00",
      status: "scheduled",
    },
    {
      id: 2,
      content: "Réservez votre table pour le weekend ! Places limitées.",
      platforms: ["Facebook", "Twitter"],
      scheduledFor: "2024-01-16 12:00",
      status: "scheduled",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Publication Multi-Plateformes</h2>
        <p className="text-muted-foreground">Publiez sur tous vos réseaux sociaux en un seul clic</p>
      </div>

      <Tabs defaultValue="compose" className="space-y-4">
        <TabsList>
          <TabsTrigger value="compose">Composer</TabsTrigger>
          <TabsTrigger value="scheduled">Publications Programmées</TabsTrigger>
          <TabsTrigger value="history">Historique</TabsTrigger>
        </TabsList>

        <TabsContent value="compose" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Nouveau Post</CardTitle>
                  <CardDescription>Rédigez votre message et sélectionnez les plateformes</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="post-content">Contenu du post</Label>
                    <Textarea
                      id="post-content"
                      placeholder="Que voulez-vous partager avec vos clients ?"
                      className="min-h-[120px]"
                    />
                    <div className="text-sm text-muted-foreground text-right">0/280 caractères</div>
                  </div>

                  <div className="space-y-3">
                    <Label>Sélectionner les plateformes</Label>
                    <div className="grid gap-3 md:grid-cols-2">
                      {platforms.map((platform) => (
                        <div key={platform.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                          <Checkbox
                            id={platform.id}
                            disabled={!platform.connected}
                            defaultChecked={platform.connected}
                          />
                          <platform.icon className={`h-5 w-5 ${platform.color}`} />
                          <Label htmlFor={platform.id} className="flex-1">
                            {platform.name}
                          </Label>
                          {platform.connected ? (
                            <Badge className="bg-green-100 text-green-800">Connecté</Badge>
                          ) : (
                            <Badge variant="secondary">Non connecté</Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <ImageIcon className="mr-2 h-4 w-4" />
                      Ajouter une Image
                    </Button>
                    <Button variant="outline" size="sm">
                      <Calendar className="mr-2 h-4 w-4" />
                      Programmer
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-2">
                <Button className="flex-1">
                  <Send className="mr-2 h-4 w-4" />
                  Publier Maintenant
                </Button>
                <Button variant="outline">
                  <Eye className="mr-2 h-4 w-4" />
                  Aperçu
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Conseils de Publication</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="space-y-1">
                    <div className="font-medium">Meilleurs moments :</div>
                    <div className="text-muted-foreground">
                      • Lun-Ven : 12h-14h, 18h-20h
                      <br />• Weekend : 10h-12h, 19h-21h
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="font-medium">Hashtags populaires :</div>
                    <div className="text-muted-foreground">#restaurant #gastronomie #paris #cuisine</div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Statistiques Récentes</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Posts cette semaine :</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Engagement moyen :</span>
                    <span className="font-medium">4.2%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Portée totale :</span>
                    <span className="font-medium">8,547</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="scheduled" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Publications Programmées</CardTitle>
              <CardDescription>Gérez vos publications planifiées à l'avance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {scheduledPosts.map((post) => (
                  <div key={post.id} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm">{post.content}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant="outline">
                            <Calendar className="mr-1 h-3 w-3" />
                            {post.scheduledFor}
                          </Badge>
                          <Badge className="bg-blue-100 text-blue-800">Programmé</Badge>
                        </div>
                        <div className="flex gap-1 mt-2">
                          {post.platforms.map((platform) => (
                            <Badge key={platform} variant="secondary" className="text-xs">
                              {platform}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          Modifier
                        </Button>
                        <Button variant="ghost" size="sm">
                          Supprimer
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                {scheduledPosts.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">Aucune publication programmée</div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Historique des Publications</CardTitle>
              <CardDescription>Consultez vos publications passées et leurs performances</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">Historique des publications à venir...</div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
