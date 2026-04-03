import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { 
  LogIn as LoginIcon, 
  ShieldCheck as ShieldIcon, 
  Mail as MailIcon, 
  Lock as LockIcon, 
  Loader2 as LoaderIcon 
} from 'lucide-react'
import { supabase } from '../supabaseClient' 

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // --- FONCTION DE CONNEXION ---
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (authError) throw new Error(authError.message)

      const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role, full_name')
        .eq('id', authData.user.id)
        .single()

      if (profileError || !profile) throw new Error("Profil introuvable")

      if (profile.role === 'admin' || profile.role === 'super-admin') {
        login({
          id: authData.user.id,
          name: profile.full_name,
          role: profile.role,
          email: authData.user?.email || '',
          avatar: `https://ui-avatars.com/api/?name=${profile.full_name}&background=C9A961&color=2D1B4E`
        })
        navigate('/dashboard')
      } else {
        await supabase.auth.signOut()
        setError("Accès refusé : Réservé aux administrateurs.")
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Erreur de connexion";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // --- FONCTION MOT DE PASSE OUBLIÉ ---
  const handleForgotPassword = async () => {
    if (!email) {
      setError("Veuillez saisir votre email pour réinitialiser le mot de passe.");
      return;
    }
    
    setLoading(true);
    const { error: resetError } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/update-password`,
    });

    if (resetError) {
      setError(resetError.message);
    } else {
      alert("📧 Un lien de réinitialisation a été envoyé à votre adresse email !");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1a1033] p-4 font-sans">
      <div className="bg-[#2D1B4E] p-10 rounded-[40px] shadow-2xl w-full max-w-md border border-white/5">
        
        <div className="flex flex-col items-center mb-10">
          <div className="bg-[#C9A961] p-4 rounded-3xl mb-4 shadow-lg">
            <ShieldIcon size={32} className="text-[#2D1B4E]" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-widest uppercase text-center">
            Islam Pilier <br/> <span className="text-[#C9A961] text-sm">Studio Admin</span>
          </h1>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-500 text-xs text-center font-bold">
            {error}
          </div>
        )}

        <form onSubmit={handleSignIn} className="space-y-5">
          <div className="relative">
            <MailIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20" size={18} />
            <input
              type="email"
              required
              placeholder="Email Administrateur"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-14 pr-5 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-[#C9A961] transition-all text-white text-sm"
            />
          </div>

          <div className="relative">
            <LockIcon className="absolute left-5 top-1/2 -translate-y-1/2 text-white/20" size={18} />
            <input
              type="password"
              required
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-14 pr-5 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-[#C9A961] transition-all text-white text-sm"
            />
          </div>

          <div className="flex justify-end -mt-2">
            <button 
              type="button" 
              onClick={handleForgotPassword}
              className="text-[10px] font-black text-[#C9A961] uppercase tracking-widest hover:underline"
            >
              Mot de passe oublié ?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C9A961] text-[#2D1B4E] font-black py-5 rounded-2xl hover:brightness-110 shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95 text-sm disabled:opacity-50"
          >
            {loading ? (
              <> <LoaderIcon className="animate-spin" /> ACTION EN COURS... </>
            ) : (
              <> ENTRER DANS LE STUDIO <LoginIcon size={20} /> </>
            )}
          </button>
        </form>
      </div>
    </div>
  )
}