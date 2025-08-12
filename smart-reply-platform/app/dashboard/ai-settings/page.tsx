import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Bot, Building2, MessageSquare, Star, Plus, Trash2, Edit } from "lucide-react"

export default function AISettingsPage() {
  const faqs = [
    {
      id: 1,
      question: "Quels sont vos horaires d'ouverture ?",
      answer: "Nous sommes ouverts du lundi au samedi de 12h à 14h30 et de 19h à 22h30. Le dimanche de 12h à 22h.",
    },
    {
      id: 2,
      question: "Acceptez-vous les réservations ?",
      answer: "Oui, nous acceptons les réservations par téléphone au 01 23 45 67 89 ou directement sur notre site web.",
    },
    {
      id: 3,
      question: "Avez-vous des options végétariennes ?",
      answer:
        "Absolument ! Nous proposons plusieurs plats végétariens et végétaliens. Notre chef se fera un plaisir de vous conseiller.",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Configuration IA</h2>
        <p className="text-muted-foreground">
          Configurez les réponses automatiques et les informations de votre entreprise
        </p>
      </div>

      <Tabs defaultValue="business-info" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="business-info">Infos Entreprise</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
          <TabsTrigger value="auto-replies">Réponses Auto</TabsTrigger>
          <TabsTrigger value="reviews">Avis</TabsTrigger>
        </TabsList>

        <TabsContent value="business-info" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Informations de l'Entreprise
              </CardTitle>
              <CardDescription>
                Ces informations seront utilisées par l'IA pour personnaliser les réponses
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="business-name">Nom de l'entreprise</Label>
                  <Input id="business-name" defaultValue="Restaurant Le Gourmet" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="business-type">Type d'activité</Label>
                  <Input id="business-type" defaultValue="Restaurant gastronomique" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="business-description">Description</Label>
                <Textarea
                  id="business-description"
                  placeholder="Décrivez votre entreprise, vos spécialités, votre ambiance..."
                  defaultValue="Restaurant gastronomique français proposant une cuisine raffinée dans un cadre élégant. Spécialités de saison avec des produits locaux."
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="address">Adresse</Label>
                  <Input id="address" defaultValue="123 Rue de la Gastronomie, 75001 Paris" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input id="phone" defaultValue="01 23 45 67 89" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="hours">Horaires d'ouverture</Label>
                <Textarea
                  id="hours"
                  placeholder="Détaillez vos horaires d'ouverture..."
                  defaultValue="Lundi-Samedi: 12h-14h30, 19h-22h30&#10;Dimanche: 12h-22h&#10;Fermé le mardi"
                />
              </div>

              <Button>Sauvegarder les Informations</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="faq" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Questions Fréquentes (FAQ)
              </CardTitle>
              <CardDescription>Configurez les réponses aux questions les plus courantes</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="font-medium">{faq.question}</div>
                      <div className="text-sm text-muted-foreground">{faq.answer}</div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              <Button className="w-full bg-transparent" variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Ajouter une FAQ
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="auto-replies" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5" />
                Réponses Automatiques
              </CardTitle>
              <CardDescription>Configurez les paramètres des réponses automatiques par plateforme</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Activer les réponses automatiques</h4>
                    <p className="text-sm text-muted-foreground">L'IA répondra automatiquement aux questions simples</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <Separator />

                <div className="space-y-4">
                  <h4 className="font-medium">Paramètres par plateforme</h4>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Facebook</div>
                        <div className="text-sm text-muted-foreground">Messages et commentaires</div>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Instagram</div>
                        <div className="text-sm text-muted-foreground">Messages directs et commentaires</div>
                      </div>
                      <Switch defaultChecked />
                    </div>

                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <div className="font-medium">Twitter</div>
                        <div className="text-sm text-muted-foreground">Mentions et messages directs</div>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <Label htmlFor="response-tone">Ton des réponses</Label>
                  <Textarea
                    id="response-tone"
                    placeholder="Décrivez le ton souhaité pour les réponses automatiques..."
                    defaultValue="Professionnel et chaleureux, avec une pointe d'élégance française. Toujours poli et serviable."
                  />
                </div>
              </div>

              <Button>Sauvegarder la Configuration</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5" />
                Gestion des Avis
              </CardTitle>
              <CardDescription>Configurez les réponses automatiques aux avis Google My Business</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Réponses automatiques aux avis positifs</h4>
                    <p className="text-sm text-muted-foreground">Répondre automatiquement aux avis 4-5 étoiles</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="positive-review-template">Modèle de réponse positive</Label>
                  <Textarea
                    id="positive-review-template"
                    placeholder="Modèle de réponse pour les avis positifs..."
                    defaultValue="Merci beaucoup pour votre avis ! Nous sommes ravis que vous ayez apprécié votre expérience chez nous. Au plaisir de vous revoir bientôt !"
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Notification pour avis négatifs</h4>
                    <p className="text-sm text-muted-foreground">Recevoir une notification pour les avis 1-3 étoiles</p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="negative-review-template">Modèle de réponse négative (optionnel)</Label>
                  <Textarea
                    id="negative-review-template"
                    placeholder="Modèle de réponse pour les avis négatifs..."
                    defaultValue="Nous sommes désolés que votre expérience n'ait pas été à la hauteur de vos attentes. Nous aimerions en discuter avec vous. Pouvez-vous nous contacter directement ?"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Réponse automatique aux avis négatifs</h4>
                    <p className="text-sm text-muted-foreground">Utiliser le modèle ci-dessus automatiquement</p>
                  </div>
                  <Switch />
                </div>
              </div>

              <Button>Sauvegarder la Configuration</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
