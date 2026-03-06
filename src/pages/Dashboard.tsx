import { useEffect, useState, useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Filters from '../components/Filters'
import AnalyticsChart from '../components/AnalyticsChart'
import TopNTable from '../components/TopNTable'
import { FilterParams } from '../types'
import { PROJECTS, EVENT_TYPES, BREAKDOWN_FIELDS } from '../fixtures'
import { format, subDays } from 'date-fns'
import {
  BarChart3,
  Users,
  BookOpen,
  PlayCircle,
  FlaskConical,
  Flag,
  LogOut,
  Search,
  Home,
  ChevronDown
} from 'lucide-react'

const API_BASE_URL = 'http://localhost:5000/api/analytics';

const Dashboard = () => {
  const { logout } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()

  const [timeSeriesData, setTimeSeriesData] = useState<any[]>([])
  const [topNData, setTopNData] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const filters: FilterParams = useMemo(() => ({
    projectId: searchParams.get('projectId') || PROJECTS[0].id,
    from: searchParams.get('from') || format(subDays(new Date(), 7), 'yyyy-MM-dd'),
    to: searchParams.get('to') || format(new Date(), 'yyyy-MM-dd'),
    event: searchParams.get('event') || EVENT_TYPES[0],
    breakdown: searchParams.get('breakdown') || BREAKDOWN_FIELDS[0].id,
  }), [searchParams])

  const fetchData = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const queryParams = new URLSearchParams({
        projectId: filters.projectId,
        event: filters.event,
        from: filters.from,
        to: filters.to,
        breakdown: filters.breakdown
      }).toString();

      const [chartRes, breakdownRes] = await Promise.all([
        fetch(`${API_BASE_URL}/chart?${queryParams}`),
        fetch(`${API_BASE_URL}/breakdown?${queryParams}`)
      ]);

      if (!chartRes.ok || !breakdownRes.ok) {
        throw new Error('Failed to fetch analytics data');
      }

      const chartData = await chartRes.json();
      const breakdownData = await breakdownRes.json();

      // Transform backend data to match component expectations
      setTimeSeriesData(chartData.map((d: any) => ({
        date: d.date,
        value: d.count
      })));

      setTopNData(breakdownData.map((d: any) => ({
        label: d[filters.breakdown] || 'Unknown',
        count: d.count,
        percentage: d.percentage
      })));

    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false)
    }
  }, [filters])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleFilterChange = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams)
    newParams.set(key, value)
    setSearchParams(newParams)
  }

  const handleExport = async () => {
    try {
      const queryParams = new URLSearchParams({
        projectId: filters.projectId,
        event: filters.event,
        from: filters.from,
        to: filters.to
      }).toString();

      const response = await fetch(`${API_BASE_URL}/export?${queryParams}`);
      if (!response.ok) throw new Error('Export failed');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `analytics_export_${filters.event}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      a.remove();
    } catch (err) {
      console.error(err);
      alert('Failed to export data');
    }
  }

  const breakdownName = BREAKDOWN_FIELDS.find(f => f.id === filters.breakdown)?.name || 'Item'
  const currentProjectName = PROJECTS.find(p => p.id === filters.projectId)?.name || 'Project'

  const NavItem = ({ icon: Icon, label, active = false, badge = '' }: any) => (
    <div
      className={`flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition
      ${active
        ? 'bg-[#2A2A2A] text-white'
        : 'text-gray-400 hover:bg-[#232323] hover:text-white'
      }`}
    >
      <div className="flex items-center gap-3">
        <Icon size={18} />
        <span className="text-sm font-medium">{label}</span>
      </div>
      {badge && (
        <span className="text-[10px] px-1.5 py-0.5 rounded border border-[#3A3A3A] text-gray-400 uppercase font-bold">
          {badge}
        </span>
      )}
    </div>
  )

  return (
    <div className="flex min-h-screen bg-[#121212] text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-[#191919] border-r border-[#3A3A3A] flex flex-col hidden lg:flex">
        <div className="p-4 border-b border-[#3A3A3A]">
          <div className="flex items-center justify-between bg-[#1F1F1F] p-2 rounded-lg border border-[#3A3A3A] cursor-pointer">
            <div className="flex flex-col">
              <span className="text-xs font-bold truncate w-32">{currentProjectName}</span>
              <span className="text-[10px] text-gray-400">All Project Data</span>
            </div>
            <ChevronDown size={14} className="text-gray-400" />
          </div>
        </div>

        <div className="p-4 space-y-1 flex-1 overflow-y-auto">
          <NavItem icon={Search} label="Search" badge="Ctrl + K" />
          <NavItem icon={Home} label="Home" />

          <div className="pt-4 pb-2">
            <div className="flex items-center justify-between px-3 mb-2">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                Data
              </span>
              <ChevronDown size={12} className="text-gray-400" />
            </div>
            <NavItem icon={BarChart3} label="Events" active />
            <NavItem icon={Users} label="Users" />
            <NavItem icon={BookOpen} label="Lexicon" />
          </div>

          <div className="pt-2 pb-2">
            <NavItem icon={PlayCircle} label="Session Replay" />
            <NavItem icon={FlaskConical} label="Experiments" badge="New" />
            <NavItem icon={Flag} label="Feature Flags" badge="New" />
          </div>
        </div>

        <div className="p-4 border-t border-[#3A3A3A]">
          <button
            onClick={logout}
            className="flex items-center gap-3 w-full px-3 py-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition"
          >
            <LogOut size={18} />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-[#3A3A3A] flex items-center justify-between px-8 bg-[#161616]">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-400">{currentProjectName}</span>
            <span className="text-gray-500">/</span>
            <span className="font-semibold">Events Dashboard</span>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-6xl mx-auto space-y-8">
            <Filters {...filters} onChange={handleFilterChange} />

            <div className="bg-[#1A1A1A] p-8 rounded-xl border border-[#3A3A3A]">
              <AnalyticsChart data={timeSeriesData} isLoading={isLoading} error={error} />
            </div>

            <TopNTable
              data={topNData}
              isLoading={isLoading}
              onExport={handleExport}
              breakdownName={breakdownName}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
