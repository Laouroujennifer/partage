import { useEffect, useState } from 'react';
import { DashboardLayout } from '../components/layout/DashboardLayout';
import { supabase } from '../supabaseClient';
import { User, Shield, Search, Loader2 } from 'lucide-react';

interface Profile {
  id: string;
  full_name: string | null;
  phone: string | null;
  role: string | null;
  is_imam: boolean | null;
}

export function TeamPage() {
  const [users, setUsers] = useState<Profile[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Utilisation d'un useEffect unique pour gérer la récupération des données
  useEffect(() => {
    let ignore = false; // Pour éviter les mises à jour sur un composant démonté

    async function startFetching() {
      setLoading(true);
      const { data } = await supabase
        .from('profiles')
        .select('id, full_name, phone, role, is_imam')
        .ilike('full_name', `%${search}%`)
        .order('full_name');
      
      if (!ignore && data) {
        setUsers(data as Profile[]);
        setLoading(false);
      }
    }

    startFetching();

    return () => {
      ignore = true; // Nettoyage
    };
  }, [search]); // On ne dépend que de 'search'

  const toggleAdmin = async (userId: string, currentRole: string | null) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    const { error } = await supabase
      .from('profiles')
      .update({ role: newRole })
      .eq('id', userId);
    
    if (!error) {
      // Rafraîchissement manuel après action
      const { data } = await supabase
        .from('profiles')
        .select('id, full_name, phone, role, is_imam')
        .ilike('full_name', `%${search}%`)
        .order('full_name');
      if (data) setUsers(data as Profile[]);
    }
  };

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-black text-[#2D1B4E] mb-8 uppercase tracking-tighter">
        Gestion des accès
      </h1>
      
      <div className="bg-white p-8 rounded-[40px] shadow-2xl border border-gray-50">
        <div className="relative mb-8">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={22} />
          <input 
            type="text" 
            placeholder="Rechercher un membre par nom..." 
            className="w-full pl-14 pr-6 py-5 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-[#C9A961]/20 border border-transparent focus:border-[#C9A961]/50 transition-all font-medium"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="space-y-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="animate-spin text-[#C9A961] mb-4" size={45} />
              <p className="text-gray-400 font-bold text-sm uppercase tracking-widest">Chargement des profils...</p>
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed">
              <p className="text-gray-400 font-bold uppercase text-xs">Aucun membre trouvé pour "{search}"</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {users.map(u => (
                <div key={u.id} className="flex items-center justify-between py-5 group transition-all">
                  <div className="flex items-center gap-5">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${u.role === 'admin' ? 'bg-[#3A044C] text-[#C9A961] shadow-lg shadow-purple-200' : 'bg-gray-100 text-gray-400'}`}>
                      {u.role === 'admin' ? <Shield size={22}/> : <User size={22}/>}
                    </div>
                    <div>
                      <p className="font-black text-[#2D1B4E] text-lg uppercase tracking-tight">{u.full_name || 'Membre Anonyme'}</p>
                      <p className="text-xs text-gray-400 font-bold">{u.phone || 'Aucun numéro'} {u.is_imam && "• 🕌 IMAM"}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => toggleAdmin(u.id, u.role)}
                    className={`px-6 py-3 rounded-xl text-[11px] font-black uppercase tracking-widest transition-all active:scale-90 ${
                      u.role === 'admin' 
                        ? 'bg-red-50 text-red-500 hover:bg-red-500 hover:text-white shadow-sm' 
                        : 'bg-[#C9A961]/10 text-[#C9A961] hover:bg-[#C9A961] hover:text-white'
                    }`}
                  >
                    {u.role === 'admin' ? 'Retirer Admin' : 'Donner Accès'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}