import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { Card } from '../components/ui/Card';
import { ArrowLeft, Video, Loader2 } from 'lucide-react'; // 'Input' retiré car non utilisé
import { useAuth } from '../context/AuthContext';

export function AddArticlePage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !description) return alert("Veuillez remplir la description et choisir une vidéo");

    setUploading(true);
    try {
      // 1. Upload de la vidéo vers Supabase Storage
      const fileName = `${Date.now()}_admin_video_${file.name}`;
      
      // Correction : On ne garde que 'error' (uploadError) pour éviter l'erreur 'uploadData is never used'
      const { error: uploadError } = await supabase.storage
        .from('media-content')
        .upload(`uploads/${fileName}`, file);

      if (uploadError) throw uploadError;

      // 2. Récupérer l'URL publique
      const { data: publicUrlData } = supabase.storage
        .from('media-content')
        .getPublicUrl(`uploads/${fileName}`);
      
      const mediaUrl = publicUrlData.publicUrl;

      // 3. Enregistrer dans la table 'articles'
      const { error: dbError } = await supabase
        .from('articles')
        .insert([{
          description: description,
          category: 'video', 
          author_name: user?.name || 'Administrateur',
          status: 'publié',
          media_url: mediaUrl,
          views: 0,
          likes: 0,
          comment_count: 0
        }]);

      if (dbError) throw dbError;

      alert("Vidéo publiée avec succès !");
      navigate('/articles');
    } catch (error) { // Correction : 'any' retiré
      const err = error as Error; // Typage propre pour TypeScript
      alert("Erreur : " + err.message);
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate('/articles')} className="mb-6 flex items-center text-[#C9A961] font-bold">
          <ArrowLeft size={20} className="mr-2"/> RETOUR
        </button>
        
        <Card className="p-10 rounded-[40px]">
          <h1 className="text-2xl font-black text-[#2D1B4E] mb-10 uppercase">Publier un Rappel Vidéo</h1>
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Champ Description */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-[#2D1B4E] uppercase">Légende / Description du rappel</label>
              <textarea 
                // Correction Tailwind : min-h-[150px] remplacé par min-h-40 (160px)
                className="p-4 bg-gray-50 border rounded-2xl outline-none font-medium min-h-40 focus:border-[#C9A961] transition-all"
                placeholder="Écrivez le message de la vidéo ici..."
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            {/* Zone d'upload vidéo */}
            <div className="grid grid-cols-1">
              <label className={`cursor-pointer p-12 border-2 border-dashed rounded-[30px] flex flex-col items-center gap-4 transition-all ${file ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                <div className={`p-4 rounded-full ${file ? 'bg-green-500 text-white' : 'bg-[#3A044C]/10 text-[#3A044C]'}`}>
                  <Video size={32} />
                </div>
                <div className="text-center">
                  <span className="block text-sm font-black text-[#2D1B4E]">
                    {file ? file.name : "CLIQUEZ POUR AJOUTER LA VIDÉO"}
                  </span>
                  <span className="text-xs text-gray-400 font-bold uppercase">Format MP4 recommandé</span>
                </div>
                <input 
                  type="file" 
                  accept="video/*" 
                  className="hidden" 
                  onChange={(e) => setFile(e.target.files?.[0] || null)} 
                />
              </label>
            </div>

            <button 
              type="submit" 
              disabled={uploading}
              className="w-full bg-[#3A044C] text-white font-black py-5 rounded-2xl shadow-xl hover:bg-[#2D1B4E] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {uploading ? (
                <> <Loader2 className="animate-spin" /> ENVOI EN COURS... </>
              ) : (
                "ENREGISTRER ET PUBLIER SUR L'ACCUEIL"
              )}
            </button>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
}