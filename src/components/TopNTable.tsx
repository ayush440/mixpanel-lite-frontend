import React from 'react'
import { Download } from 'lucide-react'

interface TopNItem {
  label: string
  count: number
  percentage: number
}

interface TopNTableProps {
  data: TopNItem[]
  isLoading: boolean
  onExport: () => void
  breakdownName: string
}

const TopNTable: React.FC<TopNTableProps> = ({
  data,
  isLoading,
  onExport,
  breakdownName
}) => {
  return (
    <div className="bg-[#1A1A1A] rounded-xl border border-[#3A3A3A] overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-[#3A3A3A] flex justify-between items-center bg-[#161616]">
        <div>
          <h2 className="text-lg font-bold text-white">
            Top {breakdownName}s
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Distribution of events by {breakdownName.toLowerCase()}
          </p>
        </div>

        <button
          onClick={onExport}
          className="flex items-center gap-2 px-4 py-2 text-sm font-semibold
          text-white bg-[#121212] border border-[#3A3A3A]
          hover:bg-[#1F1F1F] rounded-lg transition"
        >
          <Download size={16} className="text-[#7C6BF2]" />
          Export CSV
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#161616]">
              <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                {breakdownName}
              </th>
              <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-right">
                Count
              </th>
              <th className="px-6 py-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider text-right">
                Percentage
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#3A3A3A]">
            {isLoading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  <td className="px-6 py-4">
                    <div className="h-4 bg-[#2A2A2A] rounded w-24"></div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="h-4 bg-[#2A2A2A] rounded w-16 ml-auto"></div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="h-4 bg-[#2A2A2A] rounded w-24 ml-auto"></div>
                  </td>
                </tr>
              ))
            ) : data.length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  className="px-6 py-12 text-center text-gray-400 italic"
                >
                  No data available for the selected filters
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr
                  key={item.label}
                  className="hover:bg-[#202020] transition group"
                >
                  <td className="px-6 py-4 font-semibold text-white">
                    {item.label}
                  </td>
                  <td className="px-6 py-4 text-right text-gray-400 group-hover:text-white transition">
                    {item.count.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <span className="text-white text-sm font-medium w-12">
                        {item.percentage}%
                      </span>
                      <div className="w-24 bg-[#121212] rounded-full h-1.5 overflow-hidden border border-[#3A3A3A]">
                        <div
                          className="bg-[#7C6BF2] h-full rounded-full transition-all duration-500 ease-out"
                          style={{ width: `${item.percentage}%` }}
                        />
                      </div>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TopNTable