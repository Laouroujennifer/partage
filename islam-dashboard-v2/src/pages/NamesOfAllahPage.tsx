
import { useNavigate } from 'react-router-dom'
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { Table} from '../components/ui/Table'
import { Button } from '../components/ui/Button'
import { Filter } from 'lucide-react'
import type { Column } from '../components/ui/Table'
interface NameOfAllah {
  id: number
  publicationDate: string
  caremeDay: number
  name: string
  invocation: string
}
const mockData: NameOfAllah[] = [
  {
    id: 1,
    publicationDate: '20/07/2024',
    caremeDay: 5,
    name: 'Le Superbe - (Al-Mutakabbir) المتكبر',
    invocation: 'Ô Allah, Tu es Al-Mutakabbir...',
  },
  {
    id: 2,
    publicationDate: '18/07/2024',
    caremeDay: 3,
    name: 'Le Créateur - (Al-Khaliq) الخالق',
    invocation: 'Ô Allah, Tu es Al-Khaliq...',
  },
  {
    id: 3,
    publicationDate: '15/07/2024',
    caremeDay: 1,
    name: 'Le Producteur - (Al-Bari) البارئ',
    invocation: 'Ô Allah, Tu es Al-Bari...',
  },
]
export function NamesOfAllahPage() {
  const navigate = useNavigate()
  const columns: Column<NameOfAllah>[] = [
    {
      header: 'Date de publication',
      accessorKey: 'publicationDate',
      width: 'w-32',
    },
    {
      header: 'Jour de carême',
      accessorKey: 'caremeDay',
      cell: (item) => (
        <span className="inline-flex items-center rounded-full bg-[#2D1B4E] px-3 py-1 text-xs font-medium text-white">
          Jour {item.caremeDay}
        </span>
      ),
      width: 'w-32',
    },
    {
      header: "Nom d'Allah",
      accessorKey: 'name',
      width: 'w-64',
    },
    {
      header: 'Invocation',
      accessorKey: 'invocation',
      cell: (item) => (
        <div className="max-w-md truncate">{item.invocation}</div>
      ),
    },
  ]
  return (
    <DashboardLayout>
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-full bg-gray-200 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="User"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#2D1B4E]">
              Bonjour, Emma Taylor
            </h2>
            <p className="text-gray-500">
              Vérifiez vos activités dans ce tableau de bord.
            </p>
          </div>
        </div>
        <Button
          onClick={() => navigate('/names-of-allah/add')}
          className="bg-[#2D1B4E] hover:bg-[#3D1F5C] px-8 py-6 text-lg"
        >
          Ajouter un nom
        </Button>
      </div>

      <div className="mb-6 flex gap-4">
        <Button variant="outline" className="pl-10 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2">
            <svg
              className="w-4 h-4 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </span>
          Date
        </Button>
        <Button variant="outline" leftIcon={<Filter className="h-4 w-4" />}>
          Filters
        </Button>
      </div>

      <Table
        data={mockData}
        columns={columns}
        onEdit={(item) => navigate(`/names-of-allah/edit/${item.id}`)}
        onDelete={() => {}}
        onView={(item) => navigate(`/names-of-allah/${item.id}`)}
      />
    </DashboardLayout>
  )
}
