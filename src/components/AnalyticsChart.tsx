import React from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

interface ChartData {
  date: string
  value: number
}

interface AnalyticsChartProps {
  data: ChartData[]
  isLoading: boolean
  error: string | null
}

const AnalyticsChart: React.FC<AnalyticsChartProps> = ({
  data,
  isLoading,
  error,
}) => {
  if (isLoading) {
    return (
      <div className="h-80 flex items-center justify-center bg-[#1A1A1A] rounded-xl border border-[#3A3A3A] animate-pulse">
        <p className="text-gray-400 text-sm">Loading chart data...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="h-80 flex items-center justify-center bg-[#1A1A1A] rounded-xl border border-[#3A3A3A]">
        <div className="text-center">
          <p className="text-red-400 font-medium">{error}</p>
          <p className="text-red-400/60 text-sm mt-1">
            Please try refreshing the data.
          </p>
        </div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="h-80 flex items-center justify-center bg-[#1A1A1A] rounded-xl border border-[#3A3A3A] border-dashed">
        <p className="text-gray-400 text-sm">
          No data available for the selected period
        </p>
      </div>
    )
  }

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7C6BF2" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#7C6BF2" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#3A3A3A"
          />

          <XAxis
            dataKey="date"
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            axisLine={false}
            tickLine={false}
            dy={10}
            tickFormatter={(str) => {
              const date = new Date(str)
              return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })
            }}
          />

          <YAxis
            tick={{ fontSize: 11, fill: '#94A3B8' }}
            axisLine={false}
            tickLine={false}
            dx={-10}
          />

          <Tooltip
            contentStyle={{
              backgroundColor: '#1A1A1A',
              borderRadius: '12px',
              border: '1px solid #3A3A3A',
              boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.5)',
            }}
            itemStyle={{ color: '#FFFFFF' }}
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke="#7C6BF2"
            strokeWidth={3}
            fill="url(#colorValue)"
            animationDuration={1000}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default AnalyticsChart