import React from 'react'
import { PROJECTS, EVENT_TYPES, BREAKDOWN_FIELDS } from '../fixtures'

interface FiltersProps {
  projectId: string
  from: string
  to: string
  event: string
  breakdown: string
  onChange: (key: string, value: string) => void
}

const Filters: React.FC<FiltersProps> = ({
  projectId,
  from,
  to,
  event,
  breakdown,
  onChange,
}) => {
  return (
    <div className="flex flex-wrap items-end gap-4 mb-8 bg-[#1A1A1A] p-6 rounded-xl border border-[#3A3A3A]">
      {/* Project */}
      <div className="flex flex-col min-w-[180px]">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
          Project
        </label>
        <select
          value={projectId}
          onChange={(e) => onChange('projectId', e.target.value)}
          className="bg-[#121212] border border-[#3A3A3A] text-white text-sm p-2.5 rounded-lg
          outline-none focus:ring-2 focus:ring-[#7C6BF2] transition"
        >
          {PROJECTS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {/* Date Range */}
      <div className="flex flex-col">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
          Date Range
        </label>
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={from}
            onChange={(e) => onChange('from', e.target.value)}
            className="bg-[#121212] border border-[#3A3A3A] text-white text-sm p-2.5 rounded-lg
            outline-none focus:ring-2 focus:ring-[#7C6BF2] transition"
          />
          <span className="text-gray-500">→</span>
          <input
            type="date"
            value={to}
            onChange={(e) => onChange('to', e.target.value)}
            className="bg-[#121212] border border-[#3A3A3A] text-white text-sm p-2.5 rounded-lg
            outline-none focus:ring-2 focus:ring-[#7C6BF2] transition"
          />
        </div>
      </div>

      {/* Event */}
      <div className="flex flex-col min-w-[150px]">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
          Event
        </label>
        <select
          value={event}
          onChange={(e) => onChange('event', e.target.value)}
          className="bg-[#121212] border border-[#3A3A3A] text-white text-sm p-2.5 rounded-lg
          outline-none focus:ring-2 focus:ring-[#7C6BF2] transition"
        >
          {EVENT_TYPES.map((et) => (
            <option key={et} value={et}>
              {et
                .split('_')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ')}
            </option>
          ))}
        </select>
      </div>

      {/* Breakdown */}
      <div className="flex flex-col min-w-[150px]">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">
          Breakdown
        </label>
        <select
          value={breakdown}
          onChange={(e) => onChange('breakdown', e.target.value)}
          className="bg-[#121212] border border-[#3A3A3A] text-white text-sm p-2.5 rounded-lg
          outline-none focus:ring-2 focus:ring-[#7C6BF2] transition"
        >
          {BREAKDOWN_FIELDS.map((bf) => (
            <option key={bf.id} value={bf.id}>
              {bf.name}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default Filters