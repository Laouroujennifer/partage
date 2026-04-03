
import { DashboardLayout } from '../components/layout/DashboardLayout'
import { StatCard } from '../components/ui/StatCard'
import { Card } from '../components/ui/Card'
import { VisitorChart } from '../components/charts/VisitorChart'
import { ReadingRateChart } from '../components/charts/ReadingRateChart'
import { FileText, Building2, CheckSquare, Coins } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
export function DashboardPage() {
  const { user } = useAuth()
  return (
    <DashboardLayout>
      {/* Welcome Section */}
      <div className="mb-8 flex items-center gap-4">
        <img
          src={user?.avatar}
          alt={user?.name}
          className="h-16 w-16 rounded-full object-cover"
        />
        <div>
          <h2 className="text-2xl font-bold text-[#2D1B4E]">
            Bonjour, {user?.name}
          </h2>
          <p className="text-gray-500">
            Vérifiez vos activités dans ce tableau de bord.
          </p>
        </div>
      </div>

      {/* Stats Grid - Larger cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard
          title="Articles"
          value="22"
          change="10,80%"
          icon={FileText}
          trend="up"
        />
        <StatCard
          title="Piliers"
          value="10"
          change="05,80%"
          icon={Building2}
          trend="up"
        />
        <StatCard
          title="Tâches"
          value="15"
          change="10,80%"
          icon={CheckSquare}
          trend="up"
        />
        <StatCard
          title="Zakat"
          value="07"
          change="10,80%"
          icon={Coins}
          trend="up"
        />
      </div>

      {/* Charts Section - New Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 mb-8">
        {/* Main Chart - Takes 2 columns */}
        <Card className="lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#2D1B4E]">Visiteurs</h3>
              <p className="text-sm text-gray-500">Généralités globales</p>
            </div>
            <select className="rounded-md border-gray-300 text-sm focus:border-[#2D1B4E] focus:ring-[#2D1B4E]">
              <option>Mensuel</option>
              <option>Hebdomadaire</option>
            </select>
          </div>

          <div className="relative">
            <div className="absolute left-[40%] top-0 z-10 rounded-lg bg-[#2D1B4E] p-3 text-center text-white shadow-lg transform -translate-x-1/2 -translate-y-1/2">
              <p className="text-xs opacity-80">Piliers de l&apos;Islam</p>
              <p className="text-xl font-bold">2075</p>
              <p className="text-xs opacity-80">05 mars 2025</p>
            </div>
            <VisitorChart />
          </div>
        </Card>

        {/* Side Column - Stacked */}
        <div className="space-y-6">
          {/* Reading Rate Chart */}
          <Card>
            <h3 className="mb-6 text-lg font-bold text-[#2D1B4E]">
              Taux de lecture
            </h3>
            <div className="flex items-center justify-center py-4">
              <ReadingRateChart />
            </div>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#FF8080]"></span>
                  <span className="text-sm text-gray-600">Articles</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-[#2D1B4E]"></span>
                  <span className="text-sm text-gray-600">Dua</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Recommendations Card */}
          <Card>
            <h3 className="mb-4 text-lg font-bold text-[#2D1B4E]">
              Recommandations
            </h3>
            <div className="flex justify-between mb-6 text-center">
              {['03 Lun', '04 Mar', '05 Mer', '06 Jeu', '07 Ven'].map(
                (day, i) => (
                  <div
                    key={i}
                    className={`flex flex-col items-center p-2 rounded-lg ${i === 2 ? 'bg-[#2D1B4E] text-white shadow-lg' : 'text-gray-500'}`}
                  >
                    <span className="text-xs font-medium">
                      {day.split(' ')[0]}
                    </span>
                    <span className="text-[10px]">{day.split(' ')[1]}</span>
                    <div className="flex gap-0.5 mt-1">
                      <div
                        className={`w-1 h-1 rounded-full ${i === 2 ? 'bg-white' : 'bg-red-400'}`}
                      ></div>
                      <div
                        className={`w-1 h-1 rounded-full ${i === 2 ? 'bg-white' : 'bg-green-400'}`}
                      ></div>
                    </div>
                  </div>
                ),
              )}
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-red-50 border-l-4 border-red-400">
                <h4 className="font-bold text-[#2D1B4E] text-sm">Le pardon</h4>
                <p className="text-xs text-gray-600 mt-1">
                  Aujourd&apos;hui apprenez à pardonner vos frères et soeurs...
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#2D1B4E]/10 border-l-4 border-[#2D1B4E]">
                <h4 className="font-bold text-[#2D1B4E] text-sm">
                  La patience
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  La patience est une lumière qui guide...
                </p>
              </div>
              <div className="p-4 rounded-lg bg-orange-50 border-l-4 border-orange-400">
                <h4 className="font-bold text-[#2D1B4E] text-sm">
                  La gratitude
                </h4>
                <p className="text-xs text-gray-600 mt-1">
                  Soyons reconnaissants envers Allah...
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
