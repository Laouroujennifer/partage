import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card } from '../components/ui/Card';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';

export function AddRecommendationPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    day_number: '',
    title: '',
    description: '',
    reference: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase
        .from('recommendations')
        .insert([{
          day_number: parseInt(formData.day_number),
          title: formData.title,
          description: formData.description,
          reference: formData.reference
        }]);

      if (error) throw error;
      alert("Enregistré avec succès !");
      navigate('/recommendations');
    } catch (err) {
      // Correction de l'erreur 'any' : on vérifie que c'est une instance d'Error
      const errorMessage = err instanceof Error ? err.message : "Une erreur est survenue";
      alert("Erreur: " + errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate('/recommendations')} className="mb-6 flex items-center text-[#C9A961] font-bold">
          <ArrowLeft size={20} className="mr-2"/> RETOUR
        </button>

        <Card className="p-8">
          <h1 className="text-2xl font-bold text-[#2D1B4E] mb-6">Nouvelle Recommandation</h1>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
               <div className="md:col-span-1">
                <label className="block text-sm font-bold mb-2">Jour (1-30)</label>
                <input type="number" required className="w-full p-3 border rounded-xl"
                  value={formData.day_number} onChange={(e)=>setFormData({...formData, day_number: e.target.value})}/>
              </div>
              <div className="md:col-span-3">
                <label className="block text-sm font-bold mb-2">Titre</label>
                <input type="text" required className="w-full p-3 border rounded-xl"
                  value={formData.title} onChange={(e)=>setFormData({...formData, title: e.target.value})}/>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Description / Contenu</label>
              <textarea required className="w-full p-3 border rounded-xl min-h-32"
                value={formData.description} onChange={(e)=>setFormData({...formData, description: e.target.value})}/>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Référence / Mot de fin</label>
              <input type="text" className="w-full p-3 border rounded-xl"
                value={formData.reference} onChange={(e)=>setFormData({...formData, reference: e.target.value})}/>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-[#2D1B4E] text-white py-4 rounded-xl font-bold flex justify-center gap-2">
              {loading ? <Loader2 className="animate-spin"/> : <Save/>} ENREGISTRER
            </button>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
}