import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts'
import { EMPLOYEE_GROWTH_DATA } from '@/app/data/hr-constants'

export function Overview() {
  return (
    <ResponsiveContainer width='100%' height={350}>
      <BarChart data={[...EMPLOYEE_GROWTH_DATA]}>
        <XAxis
          dataKey='name'
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke='#888888'
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <Bar
          dataKey='employees'
          fill='currentColor'
          radius={[4, 4, 0, 0]}
          className='fill-primary'
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
