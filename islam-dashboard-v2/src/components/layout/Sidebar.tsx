import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Compass, HandCoins, Newspaper,
  Settings, ChevronDown, LogOut,
  MoonStar, UserPlus, Users, Shield
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'

export function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [isConfigOpen, setIsConfigOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const navigation = [
    { name: 'Tableau de bord',   href: '/dashboard',      icon: LayoutDashboard, roles: ['admin', 'super-admin'] },
    { name: 'Recommandations',   href: '/recommendations', icon: Compass,         roles: ['admin', 'super-admin'] },
    { name: 'Zakat',             href: '/zakat',           icon: HandCoins,       roles: ['admin', 'super-admin'] },
    { name: 'Articles',          href: '/articles',        icon: Newspaper,       roles: ['admin', 'super-admin'] },
    { name: 'Gestion des accès', href: '/team',            icon: Users,           roles: ['admin', 'super-admin'] },
  ]

  const visibleNav = navigation.filter(item => item.roles.includes(user?.role ?? ''))

  return (
    <div className="fixed inset-y-0 left-0 z-50 w-64 bg-[#2D1B4E] text-white shadow-xl flex flex-col font-sans">

      {/* LOGO */}
      <div className="flex h-24 items-center justify-center px-6 border-b border-white/5">
        <img
          src="https://cdn.magicpatterns.com/uploads/iSMBaW6hh1BbsqyGwwXB2S/OBJECTS.png"
          alt="Logo"
          className="h-14 w-14 object-contain"
        />
      </div>

      {/* USER BADGE */}
      <div className="mx-4 mt-4 mb-2 p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
        <img
          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user?.name ?? 'A')}&background=C9A961&color=2D1B4E`}
          alt={user?.name ?? ''}
          className="h-9 w-9 rounded-xl object-cover shrink-0"
        />
        <div className="overflow-hidden">
          <p className="text-xs font-black text-white truncate uppercase tracking-tight leading-tight">
            {user?.name ?? 'Administrateur'}
          </p>
          <div className="flex items-center gap-1 mt-0.5">
            <Shield size={9} className="text-[#C9A961]" />
            <p className="text-[10px] text-[#C9A961] font-bold uppercase tracking-widest">
              {user?.role ?? 'admin'}
            </p>
          </div>
        </div>
      </div>

      {/* NAV */}
      <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">

        {/* Label section */}
        <p className="px-3 pb-2 text-[9px] font-black text-white/25 uppercase tracking-[0.2em]">
          Navigation
        </p>

        {visibleNav.map((item) => {
          const isActive = location.pathname === item.href
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={`group relative flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive ? 'text-[#2D1B4E]' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-xl bg-[#C9A961]"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon
                className={`mr-3 h-4 w-4 shrink-0 relative z-10 transition-colors ${
                  isActive ? 'text-[#2D1B4E]' : 'text-gray-500 group-hover:text-white'
                }`}
              />
              <span className="relative z-10 text-xs font-black uppercase tracking-wide">
                {item.name}
              </span>
            </NavLink>
          )
        })}

        {/* CONFIGURATION */}
        {['admin', 'super-admin'].includes(user?.role ?? '') && (
          <div className="pt-2">
            <p className="px-3 pb-2 text-[9px] font-black text-white/25 uppercase tracking-[0.2em]">
              Configuration
            </p>
            <button
              onClick={() => setIsConfigOpen(!isConfigOpen)}
              className="group relative flex w-full items-center rounded-xl px-3 py-2.5 text-xs font-black uppercase tracking-wide text-gray-400 hover:bg-white/5 hover:text-white transition-colors"
            >
              <Settings className="mr-3 h-4 w-4 shrink-0 text-gray-500 group-hover:text-white" />
              <span className="flex-1 text-left">Paramètres</span>
              <motion.div
                animate={{ rotate: isConfigOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="h-3 w-3" />
              </motion.div>
            </button>

            <AnimatePresence>
              {isConfigOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <NavLink
                    to="/configuration/careme"
                    className={({ isActive }) =>
                      `flex items-center rounded-xl px-3 py-2.5 pl-10 text-xs font-bold uppercase tracking-wide transition-colors ${
                        isActive ? 'text-[#C9A961]' : 'text-gray-500 hover:text-white'
                      }`
                    }
                  >
                    <MoonStar className="mr-2 h-3.5 w-3.5 text-[#C9A961]" />
                    Définition du carême
                  </NavLink>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* INVITER — super-admin uniquement */}
        {user?.role === 'super-admin' && (
          <div className="pt-2">
            <p className="px-3 pb-2 text-[9px] font-black text-white/25 uppercase tracking-[0.2em]">
              Administration
            </p>
            <NavLink
              to="/invite-admin"
              className={`group relative flex items-center rounded-xl px-3 py-2.5 text-xs font-black uppercase tracking-wide transition-colors ${
                location.pathname === '/invite-admin'
                  ? 'text-[#2D1B4E]'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {location.pathname === '/invite-admin' && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-xl bg-[#C9A961]"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <UserPlus
                className={`mr-3 h-4 w-4 shrink-0 relative z-10 ${
                  location.pathname === '/invite-admin'
                    ? 'text-[#2D1B4E]'
                    : 'text-gray-500 group-hover:text-white'
                }`}
              />
              <span className="relative z-10">Inviter un admin</span>
            </NavLink>
          </div>
        )}
      </nav>

      {/* DÉCONNEXION */}
      <div className="p-3 border-t border-white/5">
        <button
          onClick={handleLogout}
          className="group flex w-full items-center rounded-xl px-3 py-2.5 text-xs font-black uppercase tracking-wide text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-colors"
        >
          <LogOut className="mr-3 h-4 w-4 shrink-0 text-gray-500 group-hover:text-red-400 transition-colors" />
          <span>Se déconnecter</span>
        </button>
      </div>
    </div>
  )
}