
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'
const data = [
  {
    name: 'Jan',
    value: 1000,
  },
  {
    name: 'Fév',
    value: 2300,
  },
  {
    name: 'Mar',
    value: 1500,
  },
  {
    name: 'Avr',
    value: 500,
  },
  {
    name: 'Mai',
    value: 2075,
  },
  {
    name: 'Juin',
    value: 1000,
  },
  {
    name: 'Juillet',
    value: 300,
  },
  {
    name: 'Août',
    value: 1500,
  },
  {
    name: 'Sep',
    value: 900,
  },
  {
    name: 'Octobre',
    value: 2500,
  },
  {
    name: 'Nov',
    value: 1200,
  },
]
export function VisitorChart() {
  return (
    <div className="h-75 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 0,
            left: 0,
            bottom: 0,
          }}
        >
          <XAxis
            dataKey="name"
            axisLine={false}
            tickLine={false}
            tick={{
              fill: '#9CA3AF',
              fontSize: 12,
            }}
            dy={10}
          />
          <Tooltip
            cursor={{
              fill: 'transparent',
            }}
            contentStyle={{
              backgroundColor: '#2D1B4E',
              borderRadius: '8px',
              border: 'none',
              color: 'white',
            }}
            itemStyle={{
              color: 'white',
            }}
          />
          <Bar dataKey="value" radius={[4, 4, 4, 4]} barSize={20}>
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.name === 'Mai' ? '#2D1B4E' : '#7C7192'}
                fillOpacity={entry.name === 'Mai' ? 1 : 0.7}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
