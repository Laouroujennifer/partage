import { Bell, Search } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { supabase } from '../../supabaseClient'

const PAGE_TITLES: Record<string, string> = {
  '/dashboard':              'Tableau de bord',
  '/recommendations':        'Recommandations',
  '/dua':                    'Dua',
  '/names-of-allah':         "Noms d'Allah",
  '/pillars':                "Piliers de l'Islam",
  '/zakat':                  'Zakat',
  '/articles':               'Articles',
  '/team':                   'Gestion des accès',
  '/invite-admin':           'Inviter un Administrateur',
  '/configuration/careme':   'Configuration Carême',
}

export function Header() {
  const { user } = useAuth()
  const location = useLocation()
  const [realName, setRealName] = useState<string | null>(null)

  // Récupère le vrai nom depuis profiles (mis à jour après invitation)
  useEffect(() => {
    if (!user?.id) return
    supabase
      .from('profiles')
      .select('full_name')
      .eq('id', user.id)
      .single()
      .then(({ data }) => {
        if (data?.full_name) setRealName(data.full_name)
      })
  }, [user?.id])

  const displayName = realName || user?.name || 'Administrateur'

  const getPageTitle = () => {
    // Correspondance exacte d'abord
    if (PAGE_TITLES[location.pathname]) return PAGE_TITLES[location.pathname]
    // Correspondances partielles pour les routes dynamiques
    if (location.pathname.startsWith('/recommendations')) return 'Recommandations'
    if (location.pathname.startsWith('/zakat'))           return 'Zakat'
    if (location.pathname.startsWith('/articles'))        return 'Articles'
    if (location.pathname.startsWith('/names-of-allah'))  return "Noms d'Allah"
    if (location.pathname.startsWith('/hadits'))          return 'Hadits'
    if (location.pathname.startsWith('/configuration'))   return 'Configuration'
    return 'Tableau de bord'
  }

  return (
    <header className="sticky top-0 z-40 flex h-20 w-full items-center justify-between bg-white px-8 shadow-sm border-b border-gray-100">

      {/* TITRE PAGE */}
      <div>
        <h1 className="text-xl font-black text-[#2D1B4E] uppercase tracking-tight leading-none">
          {getPageTitle()}
        </h1>
        <p className="text-[11px] text-gray-400 font-medium mt-0.5">
          Islam Pilier Studio
        </p>
      </div>

      <div className="flex items-center gap-4">

        {/* BARRE DE RECHERCHE */}
        <div className="hidden md:block">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="h-10 rounded-2xl bg-gray-50 border border-gray-100 pl-11 pr-5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C9A961]/20 focus:border-[#C9A961]/40 w-56 transition-all font-medium placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* NOTIFICATIONS */}
        <button className="relative rounded-2xl bg-gray-50 border border-gray-100 p-2.5 text-gray-500 hover:bg-gray-100 transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-black text-white shadow-sm">
            2
          </span>
        </button>

        {/* PROFIL */}
        <div className="flex items-center gap-3 border-l border-gray-100 pl-5">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-[#2D1B4E] leading-tight">{displayName}</p>
            <p className="text-[10px] text-[#C9A961] font-black uppercase tracking-widest">
              {user?.role ?? 'admin'}
            </p>
          </div>
          <div className="relative">
            <img
              src={`https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=C9A961&color=2D1B4E&bold=true`}
              alt={displayName}
              className="h-10 w-10 rounded-2xl object-cover border-2 border-[#C9A961]/20 shadow-sm"
            />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-green-500 border-2 border-white shadow-sm" />
          </div>
        </div>
      </div>
    </header>
  )
}