import { cn } from '@/lib/utils'
import { HTMLAttributes } from 'react'

type BadgeVariant = 'art-type' | 'status-open' | 'status-ending' | 'audience' | 'count'

const artTypeColors: Record<string, string> = {
  '当代艺术': 'bg-dusk/15 text-dusk',
  '古典艺术': 'bg-gold-muted/15 text-[#8A6E30]',
  '摄影': 'bg-stone-300/40 text-stone-600',
  '装置艺术': 'bg-sage/15 text-[#4A6E4B]',
  '设计': 'bg-dusk/15 text-dusk',
  '雕塑': 'bg-clay/15 text-[#7A5040]',
  '印象派': 'bg-gold-muted/15 text-[#8A6E30]',
  '东方艺术': 'bg-sage/15 text-[#4A6E4B]',
}

interface BadgeProps extends HTMLAttributes<'span'> {
  variant?: BadgeVariant
  label: string
}

export function Badge({ variant = 'art-type', label, className }: BadgeProps) {
  const base = 'inline-flex items-center h-[26px] px-[10px] rounded-full text-caption font-medium whitespace-nowrap'

  if (variant === 'art-type') {
    const colorClass = artTypeColors[label] ?? 'bg-stone-300/40 text-stone-600'
    return (
      <span className={cn(base, colorClass, className)}>
        {label}
      </span>
    )
  }

  if (variant === 'status-open') {
    return (
      <span className={cn(base, 'border border-success text-success', className)}>
        今日开放
      </span>
    )
  }

  if (variant === 'status-ending') {
    return (
      <span className={cn(base, 'border border-warning text-warning', className)}>
        即将结束
      </span>
    )
  }

  if (variant === 'audience') {
    return (
      <span className={cn(base, 'border border-stone-300 text-stone-600', className)}>
        {label}
      </span>
    )
  }

  if (variant === 'count') {
    return (
      <span className={cn(base, 'text-stone-600', className)}>
        {label}
      </span>
    )
  }

  return null
}
