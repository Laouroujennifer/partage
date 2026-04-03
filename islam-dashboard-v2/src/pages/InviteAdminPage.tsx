import { useState } from 'react'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../supabaseClient'
import { Mail, Send, Loader2, ShieldCheck } from 'lucide-react'
import { Navigate } from 'react-router-dom'

export function InviteAdminPage() {
  const { user } = useAuth()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  if (user?.role !== 'super-admin') {
    return <Navigate to="/dashboard" replace />
  }

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const { data, error: fnError } = await supabase.functions.invoke('invite-admin', {
        body: { email, role: 'admin' }
      })

      if (fnError) throw new Error(fnError.message)
      if (data?.error) throw new Error(data.error)

      setSuccess(`✅ Invitation envoyée à ${email} ! La personne recevra un email pour créer son mot de passe.`)
      setEmail('')
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'invitation")
    } finally {
      setLoading(false)
    }
  }

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-black text-[#2D1B4E] mb-8 uppercase tracking-tighter">
        Inviter un Administrateur
      </h1>

      <div className="max-w-xl">
        <div className="bg-white p-8 rounded-[40px] shadow-2xl border border-gray-50 mb-6">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#3A044C] flex items-center justify-center shadow-lg shadow-purple-200">
              <ShieldCheck size={26} className="text-[#C9A961]" />
            </div>
            <div>
              <p className="font-black text-[#2D1B4E] text-lg uppercase tracking-tight">Invitation sécurisée</p>
              <p className="text-xs text-gray-400 font-bold">La personne recevra un email avec un lien pour créer son mot de passe</p>
            </div>
          </div>

          {success && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-2xl text-green-700 text-sm font-bold">
              {success}
            </div>
          )}

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-500 text-sm font-bold">
              {error}
            </div>
          )}

          <form onSubmit={handleInvite} className="space-y-5">
            <div className="relative">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="email"
                required
                placeholder="Email de la personne à inviter"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-14 pr-6 py-5 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-[#C9A961]/20 border border-transparent focus:border-[#C9A961]/50 transition-all font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#C9A961] text-[#2D1B4E] font-black py-5 rounded-2xl hover:brightness-110 shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95 text-sm disabled:opacity-50 uppercase tracking-widest"
            >
              {loading ? (
                <><Loader2 className="animate-spin" size={18} /> ENVOI EN COURS...</>
              ) : (
                <><Send size={18} /> ENVOYER L'INVITATION</>
              )}
            </button>
          </form>
        </div>

        <div className="bg-[#2D1B4E]/5 p-6 rounded-3xl border border-[#2D1B4E]/10">
          <p className="text-xs font-black text-[#2D1B4E] uppercase tracking-widest mb-3">Comment ça marche ?</p>
          <div className="space-y-2">
            {[
              "Vous saisissez l'email de la personne",
              "Elle reçoit un email avec un lien sécurisé",
              "Elle clique et crée son mot de passe",
              "Son compte est créé directement en tant qu'admin"
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[#C9A961] text-[#2D1B4E] text-xs font-black flex items-center justify-center shrink-0">{i + 1}</span>
                <p className="text-sm text-gray-600 font-medium">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}