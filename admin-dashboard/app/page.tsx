"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  Users,
  MessageSquare,
  Bot,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Clock,
  Plus,
  Eye,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react"
import { useAuth } from "@/hooks/use-auth"
import LoginForm from "@/components/login-form"
import AuthProvider from "@/components/auth-provider"
import LogoutConfirmation from "@/components/logout-confirmation"

function AdminDashboardContent() {
  const { user, logout } = useAuth()
  const [selectedNav, setSelectedNav] = useState("dashboard")
  const [showLogoutConfirmation, setShowLogoutConfirmation] = useState(false)

  const handleLogout = () => {
    setShowLogoutConfirmation(true)
  }

  const confirmLogout = () => {
    logout()
    setShowLogoutConfirmation(false)
  }

  const navigationItems = [
    { id: "dashboard", label: "Tableau de Bord", icon: BarChart3 },
    { id: "companies", label: "Gestion Entreprises", icon: Building2 },
    { id: "users", label: "Utilisateurs", icon: Users },
    { id: "messages", label: "Messages Globaux", icon: MessageSquare },
    { id: "analytics", label: "Analyses", icon: TrendingUp },
    { id: "settings", label: "Paramètres Système", icon: Settings },
  ]

  const metrics = [
    {
      title: "Entreprises Actives",
      value: "24",
      description: "Entreprises utilisant la plateforme",
      change: "+12%",
      icon: Building2,
      trend: "up",
    },
    {
      title: "Utilisateurs Totaux",
      value: "156",
      description: "Utilisateurs enregistrés",
      change: "+8%",
      icon: Users,
      trend: "up",
    },
    {
      title: "Messages Traités",
      value: "2,847",
      description: "Messages traités ce mois",
      change: "+23%",
      icon: MessageSquare,
      trend: "up",
    },
    {
      title: "Taux de Réponse IA",
      value: "87%",
      description: "Réponses automatiques réussies",
      change: "+5%",
      icon: Bot,
      trend: "up",
    },
  ]

  const recentActivities = [
    {
      company: "Restaurant Le Gourmet",
      action: "Nouvelle connexion Instagram",
      time: "Il y a 2h",
      status: "success",
      icon: CheckCircle,
    },
    {
      company: "Boutique Mode & Style",
      action: "Configuration FAQ mise à jour",
      time: "Il y a 4h",
      status: "success",
      icon: CheckCircle,
    },
    {
      company: "Garage Auto Plus",
      action: "Erreur connexion Facebook",
      time: "Il y a 6h",
      status: "error",
      icon: AlertCircle,
    },
    {
      company: "Salon Beauté Divine",
      action: "Nouveau compte créé",
      time: "Il y a 1j",
      status: "success",
      icon: CheckCircle,
    },
  ]

  const quickActions = [
    {
      title: "Gérer les Entreprises",
      description: "Voir et gérer toutes les entreprises",
      icon: Building2,
    },
    {
      title: "Ajouter une Nouvelle Entreprise",
      description: "Créer un nouveau compte entreprise",
      icon: Plus,
    },
    {
      title: "Voir les Messages en Attente",
      description: "Consulter les messages nécessitant une attention",
      icon: Eye,
    },
    {
      title: "Rapports Détaillés",
      description: "Accéder aux analyses complètes",
      icon: BarChart3,
    },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <Settings className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-gray-900">Admin Panel</span>
          </div>

          <div className="space-y-1">
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">Administration</div>
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedNav(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors ${
                    selectedNav === item.id
                      ? "bg-blue-50 text-blue-700 border-r-2 border-blue-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* User Profile Section */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="p-3 bg-gray-50 rounded-lg border">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-gray-900">{user?.name}</div>
                <div className="text-xs text-gray-500">{user?.email}</div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 text-red-600 hover:bg-red-50 hover:text-red-700"
            >
              <LogOut className="w-4 h-4" />
              Se déconnecter
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <BarChart3 className="w-4 h-4" />
                  Administration
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Tableau de Bord Administrateur</h1>
                <p className="text-gray-600">Vue d'ensemble de la plateforme et gestion des entreprises</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  Connecté en tant que {user?.name}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 bg-transparent"
                >
                  <LogOut className="w-4 h-4" />
                  Se déconnecter
                </Button>
              </div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {metrics.map((metric, index) => {
              const Icon = metric.icon
              return (
                <Card key={index} className="relative overflow-hidden">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-600">{metric.title}</CardTitle>
                    <Icon className="w-4 h-4 text-gray-400" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</div>
                    <p className="text-xs text-gray-500 mb-2">{metric.description}</p>
                    <Badge variant="secondary" className="text-green-700 bg-green-50">
                      {metric.change}
                    </Badge>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Activities and Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Activités Récentes</CardTitle>
                <CardDescription>Dernières actions des entreprises sur la plateforme</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentActivities.map((activity, index) => {
                  const Icon = activity.icon
                  return (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50">
                      <div
                        className={`p-1 rounded-full ${activity.status === "success" ? "bg-green-100" : "bg-red-100"}`}
                      >
                        <Icon
                          className={`w-4 h-4 ${activity.status === "success" ? "text-green-600" : "text-red-600"}`}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 text-sm">{activity.company}</div>
                        <div className="text-sm text-gray-600">{activity.action}</div>
                      </div>
                      <div className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {activity.time}
                      </div>
                    </div>
                  )
                })}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Actions Rapides</CardTitle>
                <CardDescription>Raccourcis vers les fonctions d'administration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickActions.map((action, index) => {
                  const Icon = action.icon
                  return (
                    <Button key={index} variant="ghost" className="w-full justify-start h-auto p-4 text-left">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded-lg">
                          <Icon className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900 text-sm">{action.title}</div>
                          <div className="text-xs text-gray-500">{action.description}</div>
                        </div>
                      </div>
                    </Button>
                  )
                })}
              </CardContent>
            </Card>
          </div>
        </div>
        <LogoutConfirmation
          open={showLogoutConfirmation}
          onOpenChange={setShowLogoutConfirmation}
          onConfirm={confirmLogout}
        />
      </div>
    </div>
  )
}

function AdminApp() {
  const { user, login, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <LoginForm onLogin={login} />
  }

  return <AdminDashboardContent />
}

export default function AdminDashboard() {
  return (
    <AuthProvider>
      <AdminApp />
    </AuthProvider>
  )
}
