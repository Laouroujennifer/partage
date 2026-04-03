import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card } from '../components/ui/Card';
import { ArrowLeft, Coins, RefreshCw, Loader2, AlertCircle, Info } from 'lucide-react';
import { supabase } from '../lib/supabase';

export function ZakatConfigPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [goldLoading, setGoldLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  
  // Données initiales (On initialise à 0 pour éviter l'écran blanc)
  const [goldData, setGoldData] = useState({ price: 0, nisab: 0 });
  const [formData, setFormData] = useState({
    name: 'Zakat al-Maal 2026',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  // --- RÉCUPÉRATION ET CONVERSION DU PRIX ---
  const fetchGoldPrice = async () => {
    setGoldLoading(true);
    setApiError(null);
    try {
      // 1. Appel en USD (Le plus fiable)
      const response = await fetch('https://www.goldapi.io/api/XAU/USD', {
        headers: {
          'x-access-token': 'goldapi-551vi19mm0u6no5-io',
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) throw new Error(`Erreur API: ${response.status}`);

      const data = await response.json();
      
      // 2. Calcul du prix du gramme en USD
      const priceUSD = data.price_gram_24k || (data.price / 31.1035);

      if (priceUSD) {
        // 3. Conversion manuelle en FCFA (Taux fixe 610)
        const exchangeRate =655.957; 
        const priceXOF = priceUSD * exchangeRate;
        const nisabXOF = priceXOF * 85;

        setGoldData({ 
          price: Math.round(priceXOF), 
          nisab: Math.round(nisabXOF) 
        });
        
        // 4. Mise à jour de la description
        setFormData(prev => ({
          ...prev,
          description: `Mise à jour du ${new Date().toLocaleDateString()} : Prix de l'or calculé à ${Math.round(priceXOF).toLocaleString()} FCFA/g (basé sur ${priceUSD.toFixed(2)}$). Le Nisab est de ${Math.round(nisabXOF).toLocaleString()} FCFA.`
        }));
      }
    } catch (error: any) {
      console.error("Erreur GoldAPI:", error);
      setApiError("Impossible de joindre l'API. Vérifiez votre connexion.");
    } finally {
      setGoldLoading(false);
    }
  };

  useEffect(() => {
    fetchGoldPrice();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await supabase
        .from('zakat_config')
        .update({
          gold_price_per_gram: goldData.price,
          nisab_threshold: goldData.nisab,
          last_updated: new Date().toISOString()
        })
        .eq('id', 1);

      if (error) throw error;
      alert("✅ Configuration mise à jour !");
      navigate('/zakat');
    } catch (error: any) {
      alert("Erreur Supabase : " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto p-4">
        <button onClick={() => navigate(-1)} className="mb-6 flex items-center gap-2 text-[#C9A961] hover:underline font-bold">
          <ArrowLeft size={20} />
          <span>RETOUR</span>
        </button>

        <Card className="p-8 border-t-4 border-t-[#C9A961]">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-12 w-12 rounded-xl bg-[#2D1B4E] flex items-center justify-center text-[#C9A961]">
              <Coins size={28} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#2D1B4E]">Calculateur de Zakat</h1>
              <p className="text-sm text-gray-500">Mise à jour du Nisab pour l'application mobile</p>
            </div>
          </div>

          {apiError && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center gap-3 text-red-700">
              <AlertCircle size={20} />
              <p className="text-sm font-medium">{apiError}</p>
            </div>
          )}

          {/* --- WIDGET DES PRIX --- */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="p-6 bg-[#2D1B4E] rounded-2xl text-white shadow-xl relative overflow-hidden">
              <p className="text-xs text-[#C9A961] uppercase font-black tracking-widest mb-1">Seuil Nisab (85g)</p>
              <p className="text-4xl font-black">
                {goldLoading ? '...' : (goldData.nisab || 0).toLocaleString()} <span className="text-sm font-normal">XOF</span>
              </p>
              <div className="absolute -right-6 -bottom-6 opacity-10">
                <Coins size={120} />
              </div>
            </div>

            <div className="p-6 bg-white rounded-2xl border-2 border-slate-100 flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold mb-1">1g Or (24k)</p>
                <p className="text-2xl font-black text-[#2D1B4E]">
                  {goldLoading ? '...' : (goldData.price || 0).toLocaleString()} <span className="text-sm font-normal text-gray-400">FCFA</span>
                </p>
              </div>
              <button 
                onClick={fetchGoldPrice} 
                className="p-3 bg-slate-50 rounded-full hover:bg-amber-100 transition-colors"
                disabled={goldLoading}
              >
                <RefreshCw className={`h-6 w-6 text-[#C9A961] ${goldLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Nom de l'opération"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <Input
              label="Message aux utilisateurs (Description)"
              multiline
              rows={5}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
            />

            <div className="bg-blue-50 p-4 rounded-xl flex gap-3 items-start border border-blue-100 mb-6">
              <Info className="text-blue-500 shrink-0" size={20} />
              <p className="text-xs text-blue-700 leading-relaxed">
                <strong>Note technique :</strong> Le prix est récupéré en USD via GoldAPI puis converti en FCFA (Taux: 1$=610F). Cliquez sur "Mettre à jour" pour synchroniser ces montants avec les téléphones des fidèles.
              </p>
            </div>

            <Button 
              type="submit" 
              disabled={loading || goldLoading} 
              className="w-full h-14 bg-[#2D1B4E] hover:bg-[#1a102e] text-white text-lg font-bold rounded-xl"
            >
              {loading ? <Loader2 className="animate-spin mr-2" /> : null}
              METTRE À JOUR L'APPLICATION MOBILE
            </Button>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
}