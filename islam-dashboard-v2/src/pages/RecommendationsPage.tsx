import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Button } from '../components/ui/Button';
import { Trash2, Pencil, Plus, Loader2, Calendar } from 'lucide-react';

interface Recommendation {
  id: string;
  day_number: number;
  title: string;
  description: string;
  reference: string;
}

export function RecommendationsPage() {
  const navigate = useNavigate();
  const [data, setData] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);

  // Utilisation de useCallback pour éviter les rendus inutiles
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const { data: recs, error } = await supabase
        .from('recommendations')
        .select('*')
        .order('day_number', { ascending: true });
      
      if (error) throw error;
      if (recs) setData(recs);
    } catch (error) {
      console.error("Erreur de chargement:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDelete = async (id: string) => {
    if (window.confirm("Supprimer cette recommandation ?")) {
      try {
        const { error } = await supabase.from('recommendations').delete().eq('id', id);
        if (error) throw error;
        setData((prev) => prev.filter(item => item.id !== id));
      } catch {
        alert("Impossible de supprimer la recommandation");
      }
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-black text-[#2D1B4E] tracking-tight">Recommandations</h1>
          <p className="text-gray-400 font-medium">Gestion du contenu quotidien pour l'application mobile.</p>
        </div>
        <Button 
          onClick={() => navigate('/recommendations/add')} 
          className="bg-[#3A044C] text-[#FDBE00] px-8 py-7 rounded-2xl font-black shadow-xl flex gap-2 active:scale-95 transition-all"
        >
          <Plus size={24} /> NOUVELLE RECOMMANDATION
        </Button>
      </div>

      <div className="bg-white rounded-[35px] shadow-2xl overflow-hidden border border-gray-100">
        {loading ? (
          <div className="flex flex-col items-center justify-center p-32">
            <Loader2 className="animate-spin text-[#C9A961]" size={45} />
            <p className="mt-4 text-gray-400 font-bold uppercase text-xs tracking-widest">Chargement en cours...</p>
          </div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F4E8DA] text-[#3A044C] text-[11px] font-black uppercase tracking-[2px]">
                <th className="p-6 text-center">Jour</th>
                <th className="p-6">Titre & Message</th>
                <th className="p-6">Mot de fin / Réf</th>
                <th className="p-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/80 transition-all group">
                  <td className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#3A044C] text-[#FDBE00] font-black shadow-md">
                      {item.day_number}
                    </div>
                  </td>
                  <td className="p-6 max-w-md">
                    <div className="font-bold text-[#2D1B4E] text-lg mb-1">{item.title}</div>
                    <div className="text-gray-500 text-sm line-clamp-2 leading-relaxed">{item.description}</div>
                  </td>
                  <td className="p-6">
                    <div className="flex items-center gap-2 text-[#C9A961] font-bold text-xs uppercase italic">
                      <Calendar size={14}/> {item.reference || "Aucune référence"}
                    </div>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex justify-end gap-3">
                      <button 
                        onClick={() => navigate(`/recommendations/edit/${item.id}`)}
                        className="bg-blue-50 text-blue-600 p-3 rounded-xl hover:bg-blue-100 transition-colors"
                      >
                        <Pencil size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)} 
                        className="bg-red-50 text-red-500 p-3 rounded-xl hover:bg-red-100 transition-colors"
                      >
                        <Trash2 size={18}/>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-24 text-center text-gray-300 uppercase font-black tracking-widest">
                    La liste est vide
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </DashboardLayout>
  );
}