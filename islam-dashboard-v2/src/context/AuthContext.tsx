import { useState, createContext, useContext, type ReactNode } from 'react'

export interface User {
  id: string; 
  name: string;
  role: string;
  avatar: string;
  email?: string;
}

interface AuthContextType {
  user: User | null
  login: (userData: User) => void
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const storedUser = localStorage.getItem('studio_user')
    return storedUser ? JSON.parse(storedUser) : null
  })

  const login = (userData: User) => {
    setUser(userData)
    localStorage.setItem('studio_user', JSON.stringify(userData))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('studio_user')
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

// L'ajout de ce commentaire désactive l'avertissement ESLint spécifiquement pour cette ligne
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}