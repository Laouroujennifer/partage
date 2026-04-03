import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { Button } from '../components/ui/Button'
import { 
  Trash2, Video, Heart, BarChart3, Search, Plus, MessageCircle
} from 'lucide-react'
import { supabase } from '../supabaseClient'

interface Article {
  id: string;
  created_at: string;
  category: string;
  description: string;
  media_url: string;
  author_name: string;
  views: number;    
  likes: number;    
  comment_count: number;
  status: string;
}

export function ArticlesPage() {
  const navigate = useNavigate()
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  // --- 1. FONCTION DE CHARGEMENT INITIAL ---
  const fetchArticles = async () => {
    try {
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setArticles(data || [])
    } catch (err) {
      console.error("Erreur chargement:", err)
    } finally {
      setLoading(false)
    }
  }

  // --- 2. LOGIQUE TEMPS RÉEL (REALTIME) ---
  useEffect(() => {
    fetchArticles()

    // 🚀 ÉCOUTE LES CHANGEMENTS EN DIRECT (Vues, Likes, Commentaires sur mobile)
    const channel = supabase
      .channel('articles_dashboard') // Nom du canal
      .on(
        'postgres_changes', 
        { event: '*', table: 'articles' }, 
        (payload) => {
          if (payload.eventType === 'UPDATE') {
            // Si une vidéo reçoit un like ou une vue sur mobile, on met à jour la ligne
            setArticles((current) => 
              current.map(art => art.id === payload.new.id ? { ...art, ...payload.new } : art)
            )
          } else if (payload.eventType === 'INSERT') {
            // Si un imam publie une nouvelle vidéo
            setArticles((current) => [payload.new as Article, ...current])
          } else if (payload.eventType === 'DELETE') {
            // Si une vidéo est supprimée
            setArticles((current) => current.filter(art => art.id !== payload.old.id))
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  // --- 3. SUPPRESSION ---
  const handleDelete = async (id: string) => {
    if (window.confirm("🚨 ATTENTION : Voulez-vous vraiment supprimer ce contenu ?")) {
      const { error } = await supabase.from('articles').delete().eq('id', id);
      if (error) {
        alert("Erreur lors de la suppression")
      }
      // La mise à jour de l'UI se fera automatiquement via le Realtime
    }
  }

  const filteredData = articles.filter(art => 
    (art.description?.toLowerCase() || '').includes(searchTerm.toLowerCase()) || 
    (art.author_name?.toLowerCase() || '').includes(searchTerm.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-[#2D1B4E] tracking-tight">Studio Monitor</h1>
          <p className="text-gray-400 text-sm font-medium">Surveillez l'engagement en direct sur l'application Islam Pilier.</p>
        </div>
        <Button 
          onClick={() => navigate('/articles/add')} 
          className="bg-[#3A044C] text-[#FDBE00] hover:bg-[#4d0a63] px-6 py-6 rounded-2xl font-bold shadow-xl flex gap-2 transition-transform active:scale-95"
        >
          <Plus size={20} /> PUBLIER UN RAPPEL
        </Button>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input 
          type="text"
          placeholder="Chercher un Imam ou un mot-clé..."
          className="w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#FDBE00]/20 focus:border-[#FDBE00] shadow-sm transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="overflow-hidden rounded-[30px] border border-gray-100 bg-white shadow-2xl">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left border-collapse">
            <thead className="bg-[#F4E8DA]">
              <tr className="text-[#2D1B4E] text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-6">Contenu</th>
                <th className="px-8 py-6">Auteur & Détails</th>
                <th className="px-8 py-6 text-center">Engagement Live</th>
                <th className="px-8 py-6 text-center">Statut</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan={5} className="py-20 text-center text-gray-400 font-bold animate-pulse">Synchronisation des données...</td></tr>
              ) : filteredData.length === 0 ? (
                <tr><td colSpan={5} className="py-20 text-center text-gray-400">Aucun contenu trouvé.</td></tr>
              ) : filteredData.map((item) => (
                <tr key={item.id} className="group hover:bg-gray-50/50 transition-all">
                  <td className="px-8 py-4">
                    <div className="w-14 h-14 rounded-xl bg-[#2D1B4E] overflow-hidden relative border border-gray-100 shadow-inner">
                      {item.category === 'video' ? (
                        <div className="w-full h-full flex items-center justify-center text-[#FDBE00]"><Video size={20}/></div>
                      ) : (
                        <img src={item.media_url} className="w-full h-full object-cover" alt="preview" />
                      )}
                    </div>
                  </td>
                  
                  <td className="px-8 py-4">
                    <div className="font-bold text-[#2D1B4E] text-sm line-clamp-1 mb-1">{item.description}</div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 bg-purple-50 text-[#3A044C] text-[9px] font-black rounded-md uppercase">{item.author_name}</span>
                      <span className="text-[10px] text-gray-300 font-bold">{new Date(item.created_at).toLocaleDateString()}</span>
                    </div>
                  </td>

                  <td className="px-8 py-4">
                    <div className="flex items-center justify-center gap-5">
                      <div className="flex flex-col items-center">
                        <BarChart3 size={14} className="text-blue-500 mb-1 opacity-70"/>
                        <span className="text-[11px] font-black text-gray-700">{item.views?.toLocaleString() || 0}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <Heart size={14} className="text-red-500 mb-1 opacity-70"/>
                        <span className="text-[11px] font-black text-gray-700">{item.likes?.toLocaleString() || 0}</span>
                      </div>
                      <div className="flex flex-col items-center">
                        <MessageCircle size={14} className="text-indigo-500 mb-1 opacity-70"/>
                        <span className="text-[11px] font-black text-gray-700">{item.comment_count?.toLocaleString() || 0}</span>
                      </div>
                    </div>
                  </td>

                  <td className="px-8 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter ${
                      item.status === 'publié' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>

                  <td className="px-8 py-4 text-right">
                    <button 
                      onClick={() => handleDelete(item.id)} 
                      className="p-3 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all active:scale-90"
                      title="Supprimer définitivement"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  )
}