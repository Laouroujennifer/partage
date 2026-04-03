import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { supabase } from '../supabaseClient'
import { Button } from '../components/ui/Button'
import { Trash2, Settings, Loader2, Mail, Banknote } from 'lucide-react'

// Interface correspondant à la table zakat_records sur Supabase
interface ZakatRecord {
  id: string
  user_name: string
  user_email: string
  total_capital: number
  zakat_amount: number
  status: string
  created_at: string
}

export function ZakatPage() {
  const navigate = useNavigate()
  const [records, setRecords] = useState<ZakatRecord[]>([])
  const [loading, setLoading] = useState(true)

  // 1. Charger les données depuis Supabase
  const fetchRecords = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('zakat_records')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setRecords(data || [])
    } catch (err) {
      console.error("Erreur chargement Zakat:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRecords()
  }, [])

  // 2. Supprimer un enregistrement
  const handleDelete = async (id: string) => {
    if (window.confirm("Supprimer cet enregistrement ?")) {
      await supabase.from('zakat_records').delete().eq('id', id)
      setRecords(records.filter(r => r.id !== id))
    }
  }

  return (
    <DashboardLayout>
      {/* HEADER SECTION */}
      <div className="mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#2D1B4E] uppercase tracking-tight">Suivi de la Zakat</h1>
          <p className="text-gray-500 font-medium text-sm">Consultez les intentions de versement des fidèles.</p>
        </div>
        <div className="flex gap-3">
          <Button
            onClick={() => navigate('/zakat/config')}
            className="bg-[#3A044C] hover:bg-[#250236] text-white flex gap-2 rounded-xl"
          >
            <Settings size={18} /> Configurer le Nisab
          </Button>
        </div>
      </div>

      {/* STATS RAPIDES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-[25px] shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-2xl"><Banknote /></div>
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase">Total Estimé</p>
            <p className="text-xl font-black text-[#2D1B4E]">
              {records.reduce((acc, curr) => acc + curr.zakat_amount, 0).toLocaleString()} FCFA
            </p>
          </div>
        </div>
      </div>

      {/* TABLEAU DES ENREGISTREMENTS */}
      <div className="overflow-hidden rounded-[30px] border border-gray-100 bg-white shadow-2xl">
        <table className="min-w-full text-left">
          <thead className="bg-[#F4E8DA]">
            <tr className="text-[#3A044C] text-[10px] font-black uppercase tracking-widest">
              <th className="px-8 py-6">Fidèle</th>
              <th className="px-8 py-6">Capital Déclaré</th>
              <th className="px-8 py-6">Zakat à verser</th>
              <th className="px-8 py-6">Date</th>
              <th className="px-8 py-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading ? (
              <tr>
                <td colSpan={5} className="py-20 text-center">
                  <Loader2 className="animate-spin mx-auto text-[#C9A961]" size={40} />
                </td>
              </tr>
            ) : records.map((item) => (
              <tr key={item.id} className="group hover:bg-gray-50/50 transition-all">
                <td className="px-8 py-5">
                  <div className="font-bold text-[#2D1B4E]">{item.user_name}</div>
                  <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold uppercase">
                    <Mail size={10} /> {item.user_email}
                  </div>
                </td>
                <td className="px-8 py-5 font-medium text-gray-600">
                  {item.total_capital.toLocaleString()} FCFA
                </td>
                <td className="px-8 py-5">
                  <span className="bg-green-50 text-green-700 px-4 py-2 rounded-xl font-black text-sm border border-green-100">
                    {item.zakat_amount.toLocaleString()} FCFA
                  </span>
                </td>
                <td className="px-8 py-5 text-gray-400 text-xs font-bold">
                  {new Date(item.created_at).toLocaleDateString()}
                </td>
                <td className="px-8 py-5 text-right">
                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
            {!loading && records.length === 0 && (
              <tr>
                <td colSpan={5} className="py-20 text-center text-gray-400 italic">Aucun calcul enregistré pour le moment.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}