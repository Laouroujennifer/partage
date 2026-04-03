
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
const data = [
  {
    name: 'Articles',
    value: 82.3,
  },
  {
    name: 'Dua',
    value: 17.7,
  },
]
const COLORS = ['#FF8080', '#2D1B4E'] // Reddish pink and Deep Purple
export function ReadingRateChart() {
  return (
    <div className="h-50px w-full relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={0}
            dataKey="value"
            startAngle={90}
            endAngle={-270}
          >
            {data.map((_, index) => (
  <Cell
    key={`cell-${index}`}
    fill={COLORS[index % COLORS.length]}
  />
))}

          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex items-center justify-center flex-col">
        <span className="text-2xl font-bold text-[#2D1B4E]">82,3%</span>
      </div>
    </div>
  )
}
