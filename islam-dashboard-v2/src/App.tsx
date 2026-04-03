import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'

import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { RecommendationsPage } from './pages/RecommendationsPage'
import { AddRecommendationPage } from './pages/AddRecommendationPage'
import { EditRecommendationPage } from './pages/EditRecommendationPage'
import { InviteAdminPage } from './pages/InviteAdminPage'
import { TeamPage } from './pages/TeamPage'
import { ZakatConfigPage } from './pages/ZakatConfigPage'
import { NamesOfAllahPage } from './pages/NamesOfAllahPage'
import { AddNameOfAllahPage } from './pages/AddNameOfAllahPage'
import { EditHaditPage } from './pages/EditHaditPage'
import { ZakatPage } from './pages/ZakatPage'
import { AddZakatPage } from './pages/AddZakatPage'
import { ArticlesPage } from './pages/ArticlesPage'
import { AddArticlePage } from './pages/AddArticlePage'
import { UpdatePasswordPage } from './pages/UpdatePasswordPage'
import { CaremeConfigPage } from './pages/CaremeConfigPage'
import { AddCaremePage } from './pages/AddCaremePage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Publique */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/update-password" element={<UpdatePasswordPage />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Dashboard */}
          <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />

          {/* Recommandations */}
          <Route path="/recommendations" element={<ProtectedRoute><RecommendationsPage /></ProtectedRoute>} />
          <Route path="/recommendations/add" element={<ProtectedRoute><AddRecommendationPage /></ProtectedRoute>} />
          <Route path="/recommendations/edit/:id" element={<ProtectedRoute><EditRecommendationPage /></ProtectedRoute>} />

          {/* Zakat */}
          <Route path="/zakat" element={<ProtectedRoute><ZakatPage /></ProtectedRoute>} />
          <Route path="/zakat/add" element={<ProtectedRoute><AddZakatPage /></ProtectedRoute>} />
          <Route path="/zakat/config" element={<ProtectedRoute><ZakatConfigPage /></ProtectedRoute>} />

          {/* Noms d'Allah */}
          <Route path="/names-of-allah" element={<ProtectedRoute><NamesOfAllahPage /></ProtectedRoute>} />
          <Route path="/names-of-allah/add" element={<ProtectedRoute><AddNameOfAllahPage /></ProtectedRoute>} />

          {/* Hadits */}
          <Route path="/hadits/edit/:id" element={<ProtectedRoute><EditHaditPage /></ProtectedRoute>} />

          {/* Articles */}
          <Route path="/articles" element={<ProtectedRoute><ArticlesPage /></ProtectedRoute>} />
          <Route path="/articles/add" element={<ProtectedRoute><AddArticlePage /></ProtectedRoute>} />

          {/* Configuration */}
          <Route path="/configuration/careme" element={<ProtectedRoute><CaremeConfigPage /></ProtectedRoute>} />
          <Route path="/configuration/careme/add" element={<ProtectedRoute><AddCaremePage /></ProtectedRoute>} />

          {/* Gestion des accès */}
          <Route path="/team" element={<ProtectedRoute><TeamPage /></ProtectedRoute>} />

          {/* Inviter admin — super-admin seulement (géré dans la page) */}
          <Route path="/invite-admin" element={<ProtectedRoute><InviteAdminPage /></ProtectedRoute>} />

          {/* 404 */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}