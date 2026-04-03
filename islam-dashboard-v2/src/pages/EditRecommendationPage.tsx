import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card } from '../components/ui/Card';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';

export function EditRecommendationPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  
  const [formData, setFormData] = useState({
    day_number: '',
    title: '',
    description: '',
    reference: '',
  });

  useEffect(() => {
    const fetchCurrentData = async () => {
      try {
        const { data, error } = await supabase
          .from('recommendations')
          .select('*')
          .eq('id', id)
          .single();

        if (error) throw error;
        if (data) {
          setFormData({
            day_number: data.day_number.toString(),
            title: data.title,
            description: data.description,
            reference: data.reference || '',
          });
        }
      } catch (err) {
        console.error(err);
        alert("Erreur lors de la récupération des données");
      } finally {
        setLoading(false);
      }
    };

    fetchCurrentData();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);

    try {
      const { error } = await supabase
        .from('recommendations')
        .update({
          day_number: parseInt(formData.day_number),
          title: formData.title,
          description: formData.description,
          reference: formData.reference
        })
        .eq('id', id);

      if (error) throw error;
      alert("Modification enregistrée !");
      navigate('/recommendations');
    } catch (err) {
      // CORRECTION DE L'ERREUR ESLINT 'ANY'
      const errorMessage = err instanceof Error ? err.message : "Une erreur est survenue";
      alert("Erreur: " + errorMessage);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center p-20">
          <Loader2 className="animate-spin text-[#C9A961]" size={50}/>
          <p className="mt-4 text-gray-500 font-bold">Chargement des données...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate('/recommendations')} className="mb-6 flex items-center text-[#C9A961] font-bold hover:translate-x-[-5px] transition-transform">
          <ArrowLeft size={20} className="mr-2"/> RETOUR À LA LISTE
        </button>

        <Card className="p-10 border-t-4 border-t-[#C9A961] shadow-2xl">
          <h1 className="text-2xl font-black text-[#2D1B4E] mb-8 uppercase tracking-tight">Modifier la Recommandation</h1>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
               <div className="md:col-span-1">
                <label className="block text-xs font-black text-[#3A044C] uppercase mb-2">Jour du cycle</label>
                <input type="number" required className="w-full p-4 bg-gray-50 border rounded-2xl outline-none focus:border-[#C9A961] font-bold text-center"
                  value={formData.day_number} onChange={(e)=>setFormData({...formData, day_number: e.target.value})}/>
              </div>
              <div className="md:col-span-3">
                <label className="block text-xs font-black text-[#3A044C] uppercase mb-2">Titre du rappel</label>
                <input type="text" required placeholder="Ex: La patience dans l'épreuve" className="w-full p-4 bg-gray-50 border rounded-2xl outline-none focus:border-[#C9A961] font-medium"
                  value={formData.title} onChange={(e)=>setFormData({...formData, title: e.target.value})}/>
              </div>
            </div>

            <div>
              <label className="block text-xs font-black text-[#3A044C] uppercase mb-2">Message détaillé</label>
              <textarea required placeholder="Écrivez le conseil ici..." className="w-full p-4 bg-gray-50 border rounded-2xl outline-none focus:border-[#C9A961] min-h-40 font-medium"
                value={formData.description} onChange={(e)=>setFormData({...formData, description: e.target.value})}/>
            </div>

            <div>
              <label className="block text-xs font-black text-[#3A044C] uppercase mb-2">Référence / Conclusion</label>
              <input type="text" placeholder="Ex: Hadith rapporté par Muslim" className="w-full p-4 bg-gray-50 border rounded-2xl outline-none focus:border-[#C9A961] font-medium"
                value={formData.reference} onChange={(e)=>setFormData({...formData, reference: e.target.value})}/>
            </div>

            <button type="submit" disabled={updating} className="w-full bg-[#3A044C] text-white py-5 rounded-2xl font-black shadow-xl flex justify-center items-center gap-3 hover:bg-[#2D1B4E] transition-all active:scale-[0.98] disabled:opacity-50">
              {updating ? <Loader2 className="animate-spin"/> : <Save size={20}/>} 
              METTRE À JOUR SUR L'APPLICATION
            </button>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
}