import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Search, Plus, MoreHorizontal, Edit, Trash2, Eye, Settings } from "lucide-react"
import { Label } from "@/components/ui/label"

export default function CompaniesManagement() {
  const companies = [
    {
      id: 1,
      name: "Restaurant Le Gourmet",
      email: "contact@legourmet.fr",
      plan: "Premium",
      status: "Actif",
      connectedPlatforms: 5,
      lastActivity: "Il y a 2h",
      messagesThisMonth: 234,
    },
    {
      id: 2,
      name: "Boutique Mode & Style",
      email: "info@modestyle.fr",
      plan: "Standard",
      status: "Actif",
      connectedPlatforms: 3,
      lastActivity: "Il y a 1j",
      messagesThisMonth: 156,
    },
    {
      id: 3,
      name: "Garage Auto Plus",
      email: "service@autoplus.fr",
      plan: "Basic",
      status: "Suspendu",
      connectedPlatforms: 2,
      lastActivity: "Il y a 5j",
      messagesThisMonth: 89,
    },
    {
      id: 4,
      name: "Salon Beauté Divine",
      email: "contact@beautedivine.fr",
      plan: "Premium",
      status: "Actif",
      connectedPlatforms: 4,
      lastActivity: "Il y a 3h",
      messagesThisMonth: 312,
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Actif":
        return <Badge className="bg-green-100 text-green-800">Actif</Badge>
      case "Suspendu":
        return <Badge className="bg-red-100 text-red-800">Suspendu</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getPlanBadge = (plan: string) => {
    switch (plan) {
      case "Premium":
        return <Badge className="bg-purple-100 text-purple-800">Premium</Badge>
      case "Standard":
        return <Badge className="bg-blue-100 text-blue-800">Standard</Badge>
      case "Basic":
        return <Badge className="bg-gray-100 text-gray-800">Basic</Badge>
      default:
        return <Badge variant="secondary">{plan}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Gestion des Entreprises</h2>
          <p className="text-muted-foreground">Gérez les comptes entreprises et leurs droits d'accès</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Ajouter une Entreprise
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Entreprises Enregistrées</CardTitle>
          <CardDescription>Liste de toutes les entreprises utilisant la plateforme</CardDescription>
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Rechercher une entreprise..." className="pl-8" />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Entreprise</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead>Plateformes</TableHead>
                <TableHead>Messages/Mois</TableHead>
                <TableHead>Dernière Activité</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {companies.map((company) => (
                <TableRow key={company.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{company.name}</div>
                      <div className="text-sm text-muted-foreground">{company.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>{getPlanBadge(company.plan)}</TableCell>
                  <TableCell>{getStatusBadge(company.status)}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{company.connectedPlatforms} connectées</Badge>
                  </TableCell>
                  <TableCell>{company.messagesThisMonth}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{company.lastActivity}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          Voir les Détails
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          Modifier
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Settings className="mr-2 h-4 w-4" />
                          Gérer les Droits
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Gestion des Droits d'Accès</CardTitle>
          <CardDescription>Contrôlez les fonctionnalités accessibles à chaque entreprise</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Plans Disponibles</Label>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 border rounded">
                    <span className="text-sm">Basic</span>
                    <Badge variant="secondary">2 plateformes</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded">
                    <span className="text-sm">Standard</span>
                    <Badge className="bg-blue-100 text-blue-800">5 plateformes</Badge>
                  </div>
                  <div className="flex items-center justify-between p-2 border rounded">
                    <span className="text-sm">Premium</span>
                    <Badge className="bg-purple-100 text-purple-800">Illimité</Badge>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Fonctionnalités par Plan</Label>
                <div className="text-sm space-y-1">
                  <div>
                    <strong>Basic:</strong> Messages, 2 plateformes
                  </div>
                  <div>
                    <strong>Standard:</strong> + IA, Publication, 5 plateformes
                  </div>
                  <div>
                    <strong>Premium:</strong> + Analytics avancées, Support prioritaire
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Actions Rapides</Label>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Suspendre Toutes Inactives
                  </Button>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Exporter Liste Entreprises
                  </Button>
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Rapport d'Utilisation
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
