'use client'

import { cn } from '@/lib/utils'
import type { FilterType } from '@/types'

const FILTERS: FilterType[] = ['全部', '当代艺术', '古典艺术', '摄影', '装置艺术', '免费', '今日开放', '即将结束']

interface FilterBarProps {
  active: FilterType
  onChange: (filter: FilterType) => void
}

export function FilterBar({ active, onChange }: FilterBarProps) {
  return (
    <div className="flex gap-2 overflow-x-auto hide-scrollbar px-5 py-3">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          onClick={() => onChange(filter)}
          className={cn(
            'h-9 px-[10px] rounded-full text-caption font-medium whitespace-nowrap transition-all duration-150 flex-shrink-0',
            active === filter
              ? 'bg-ink-black text-white'
              : 'bg-white border border-stone-300 text-ink-dark hover:border-ink-dark',
          )}
        >
          {filter}
        </button>
      ))}
    </div>
  )
}
