import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import { useNavigate } from 'react-router-dom'
import { Lock, User, Loader2, ShieldCheck } from 'lucide-react'

export function UpdatePasswordPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isInvite, setIsInvite] = useState(false)
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    // Supabase injecte la session automatiquement via le lien magique
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUserId(session.user.id)
        // Détecter si c'est une invitation (pas encore de mot de passe défini)
        const isNewUser = session.user.created_at === session.user.last_sign_in_at
        setIsInvite(isNewUser)
      }
    })
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      // 1. Mettre à jour le mot de passe
      const { error: pwError } = await supabase.auth.updateUser({ password })
      if (pwError) throw new Error(pwError.message)

      // 2. Mettre à jour le nom dans profiles si fourni
      if (fullName.trim() && userId) {
        const { error: profileError } = await supabase
          .from('profiles')
          .update({ full_name: fullName.trim() })
          .eq('id', userId)
        if (profileError) throw new Error(profileError.message)
      }

      navigate('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a1033] p-4 font-sans">
      <div className="bg-[#2D1B4E] p-10 rounded-[40px] shadow-2xl w-full max-w-md border border-white/5">

        <div className="flex flex-col items-center mb-10">
          <div className="bg-[#C9A961] p-4 rounded-3xl mb-4 shadow-lg">
            <ShieldCheck size={32} className="text-[#2D1B4E]" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-widest uppercase text-center">
            {isInvite ? 'Bienvenue !' : 'Nouveau mot de passe'}
            <br />
            <span className="text-[#C9A961] text-sm">
              {isInvite ? 'Finalisez votre compte' : 'Islam Pilier Studio'}
            </span>
          </h1>
          {isInvite && (
            <p className="text-white/40 text-xs text-center mt-3 font-medium">
              Définissez votre nom et votre mot de passe pour accéder au dashboard
            </p>
          )}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-500 text-xs text-center font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Champ nom — affiché seulement pour les nouvelles invitations */}
          {isInvite && (
            <div className="relative">
              <User className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              <input
                type="text"
                required
                placeholder="Votre nom complet"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full pl-14 pr-5 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-[#C9A961] transition-all text-white text-sm"
              />
            </div>
          )}

          <div className="relative">
            <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20" size={18} />
            <input
              type="password"
              required
              minLength={6}
              placeholder={isInvite ? "Créer votre mot de passe" : "Nouveau mot de passe"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-14 pr-5 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-[#C9A961] transition-all text-white text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C9A961] text-[#2D1B4E] font-black py-5 rounded-2xl hover:brightness-110 shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95 text-sm disabled:opacity-50 uppercase tracking-widest"
          >
            {loading ? (
              <><Loader2 className="animate-spin" size={18} /> EN COURS...</>
            ) : (
              isInvite ? '✅ ACCÉDER AU DASHBOARD' : '🔒 METTRE À JOUR'
            )}
          </button>
        </form>
      </div>
    </div>
  )
}