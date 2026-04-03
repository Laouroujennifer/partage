
import { Card } from './Card'
import { BoxIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  change: string
  icon: typeof BoxIcon   // <-- utiliser typeof ici
  trend?: 'up' | 'down'
}

export function StatCard({
  title,
  value,
  change,
  icon: Icon,
  trend = 'up',
}: StatCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded-lg bg-[#2D1B4E] text-white">
              <Icon className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium text-gray-500">{title}</p>
          </div>
          <div className="mt-2">
            <p className="text-3xl font-bold text-[#2D1B4E]">{value}</p>
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center text-sm">
        <span
          className={`font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}
        >
          {trend === 'up' ? '+' : '-'}
          {change}
        </span>
        <span className="ml-2 text-gray-400">vs le mois dernier</span>
      </div>
    </Card>
  )
}
