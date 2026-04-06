'use client'

import { useState, useMemo } from 'react'
import { Plus } from 'lucide-react'
import { SquadCard } from '@/components/squad/squad-card'
import { MOCK_SQUADS } from '@/lib/mock-data'
import type { Squad } from '@/types'
import { CreateSquadSheet } from '@/components/squad/create-squad-sheet'

const DATE_FILTERS = ['全部', '本周', '下周', '本月']

export default function SquadPage() {
  const [squads, setSquads] = useState<Squad[]>(MOCK_SQUADS)
  const [dateFilter, setDateFilter] = useState('全部')
  const [showCreate, setShowCreate] = useState(false)

  const filteredSquads = useMemo(() => {
    if (dateFilter === '全部') return squads

    const now = new Date()
    const dayOfWeek = now.getDay() // 0 = Sunday
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())

    // Start of current week (Monday)
    const daysToMonday = (dayOfWeek + 6) % 7
    const startOfWeek = new Date(startOfToday)
    startOfWeek.setDate(startOfToday.getDate() - daysToMonday)

    if (dateFilter === '本周') {
      const endOfWeek = new Date(startOfWeek)
      endOfWeek.setDate(startOfWeek.getDate() + 7)
      return squads.filter((s) => {
        const d = new Date(s.visitDate)
        return d >= startOfWeek && d < endOfWeek
      })
    }

    if (dateFilter === '下周') {
      const startOfNextWeek = new Date(startOfWeek)
      startOfNextWeek.setDate(startOfWeek.getDate() + 7)
      const endOfNextWeek = new Date(startOfNextWeek)
      endOfNextWeek.setDate(startOfNextWeek.getDate() + 7)
      return squads.filter((s) => {
        const d = new Date(s.visitDate)
        return d >= startOfNextWeek && d < endOfNextWeek
      })
    }

    if (dateFilter === '本月') {
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)
      const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1)
      return squads.filter((s) => {
        const d = new Date(s.visitDate)
        return d >= startOfMonth && d < startOfNextMonth
      })
    }

    return squads
  }, [squads, dateFilter])

  function handleJoin(id: string) {
    setSquads((prev) =>
      prev.map((s) =>
        s.id === id
          ? { ...s, isJoined: true, currentMembers: s.currentMembers + 1 }
          : s,
      ),
    )
  }

  return (
    <div className="min-h-full bg-parchment">
      {/* Header */}
      <div className="flex items-end justify-between px-5 pt-14 pb-4">
        <h1 className="text-display font-bold text-ink-black font-serif">组队广场</h1>
        <button
          onClick={() => setShowCreate(true)}
          className="w-10 h-10 rounded-full bg-clay flex items-center justify-center shadow-card active:scale-95 transition-transform"
        >
          <Plus size={20} className="text-white" />
        </button>
      </div>

      {/* Date filter */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar px-5 pb-4">
        {DATE_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setDateFilter(f)}
            className={`h-9 px-4 rounded-full text-caption font-medium whitespace-nowrap transition-all duration-150 flex-shrink-0 ${
              dateFilter === f
                ? 'bg-ink-black text-white'
                : 'bg-white border border-stone-300 text-ink-dark'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Squad list */}
      <div className="px-5 flex flex-col gap-3">
        {filteredSquads.map((squad) => (
          <SquadCard key={squad.id} squad={squad} onJoin={handleJoin} />
        ))}

        {filteredSquads.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-title-3 text-stone-300 mb-2">暂无组队活动</p>
            <p className="text-body-sm text-stone-300">点击右上角发起第一个组队</p>
          </div>
        )}
      </div>

      {/* Create squad sheet */}
      {showCreate && <CreateSquadSheet onClose={() => setShowCreate(false)} />}
    </div>
  )
}
