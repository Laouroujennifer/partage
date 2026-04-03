import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import type { Column } from '../components/ui/Table'
import { Button } from '../components/ui/Button'
import { Filter, Play, StopCircle, Pencil, Trash2 } from 'lucide-react'

interface Careme {
  id: number
  startDate: string
  endDate: string
  status: 'En cours' | 'Terminé' | 'À venir'
}

const mockData: Careme[] = [
  {
    id: 1,
    startDate: '01/03/2024',
    endDate: '30/03/2024',
    status: 'Terminé',
  },
  {
    id: 2,
    startDate: '01/04/2024',
    endDate: '30/04/2024',
    status: 'En cours',
  },
  {
    id: 3,
    startDate: '01/05/2024',
    endDate: '31/05/2024',
    status: 'À venir',
  },
]

export function CaremeConfigPage() {
  const navigate = useNavigate()

  const handleStart = (id: number) => {
    console.log('Démarrer le carême:', id)
    // Logique API ici plus tard
  }

  const handleClose = (id: number) => {
    console.log('Clôturer le carême:', id)
    // Logique API ici plus tard
  }

  const columns: Column<Careme>[] = [
    {
      header: 'Date début',
      accessorKey: 'startDate',
      width: 'w-32',
    },
    {
      header: 'Date fin',
      accessorKey: 'endDate',
      width: 'w-32',
    },
    {
      header: 'Statut',
      accessorKey: 'status',
      cell: (item: Careme) => {
        const colors = {
          'En cours': 'bg-green-100 text-green-800 border-green-200',
          'Terminé': 'bg-gray-100 text-gray-800 border-gray-200',
          'À venir': 'bg-blue-100 text-blue-800 border-blue-200',
        }
        return (
          <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold border ${colors[item.status]}`}>
            {item.status}
          </span>
        )
      },
      width: 'w-32',
    },
  ]

  return (
    <DashboardLayout>
      {/* HEADER SECTION */}
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="User"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#2D1B4E]">Bonjour, Emma Taylor</h2>
            <p className="text-gray-500">Gérez les périodes de carême (Ramadan)</p>
          </div>
        </div>
        <Button
          onClick={() => navigate('/configuration/careme/add')}
          className="bg-[#2D1B4E] hover:bg-[#3D1F5C] px-8 py-6 text-lg font-bold rounded-xl shadow-lg transition-all active:scale-95"
        >
          + Nouveau carême
        </Button>
      </div>

      {/* FILTERS */}
      <div className="mb-6 flex gap-4">
        <Button variant="outline" className="pl-10 relative bg-white">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs font-bold">📅</span>
          Date
        </Button>
        <Button variant="outline" leftIcon={<Filter className="h-4 w-4" />} className="bg-white">
          Filters
        </Button>
      </div>

      {/* TABLE */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-[#D4AF7A]">
            <tr>
              {columns.map((column, index) => (
                <th key={index} className="px-6 py-4 text-left text-xs font-black uppercase tracking-wider text-[#2D1B4E]">
                  {column.header}
                </th>
              ))}
              <th className="px-6 py-4 text-center text-xs font-black uppercase text-[#2D1B4E]">Contrôle</th>
              <th className="px-6 py-4 text-right text-xs font-black uppercase text-[#2D1B4E]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {mockData.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                {columns.map((column, colIndex) => (
                  <td key={colIndex} className="px-6 py-4 text-sm text-gray-700 font-medium">
                    {column.cell ? column.cell(item) : String(item[column.accessorKey as keyof Careme])}
                  </td>
                ))}
                
                {/* COLONNE DÉMARRAGE / CLÔTURE */}
                <td className="px-6 py-4 text-center">
                  {item.status === 'À venir' && (
                    <button
                      onClick={() => handleStart(item.id)}
                      className="inline-flex items-center gap-2 bg-green-500 text-white px-4 py-1.5 rounded-lg hover:bg-green-600 transition-all text-xs font-bold shadow-sm"
                    >
                      <Play className="h-3 w-3 fill-current" /> Démarrer
                    </button>
                  )}
                  {item.status === 'En cours' && (
                    <button
                      onClick={() => handleClose(item.id)}
                      className="inline-flex items-center gap-2 bg-red-500 text-white px-4 py-1.5 rounded-lg hover:bg-red-600 transition-all text-xs font-bold shadow-sm"
                    >
                      <StopCircle className="h-3 w-3 fill-current" /> Clôturer
                    </button>
                  )}
                  {item.status === 'Terminé' && <span className="text-gray-400 text-xs italic">Aucune action</span>}
                </td>

                {/* COLONNE MODIFIER / SUPPRIMER */}
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-3">
                    <button className="text-[#C9A961] hover:text-[#2D1B4E] transition-colors p-1" title="Modifier">
                      <Pencil className="h-5 w-5" />
                    </button>
                    <button className="text-red-300 hover:text-red-600 transition-colors p-1" title="Supprimer">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  )
}