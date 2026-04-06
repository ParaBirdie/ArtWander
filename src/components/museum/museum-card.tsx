'use client'

import Image from 'next/image'
import { Heart, Star } from 'lucide-react'
import { useState, useCallback, memo } from 'react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { formatPrice, formatDistance } from '@/lib/utils'
import type { Museum } from '@/types'

interface MuseumCardProps {
  museum: Museum
  variant?: 'large' | 'small'
  onPress?: (id: string) => void
}

export const MuseumCard = memo(function MuseumCard({ museum, variant = 'large', onPress }: MuseumCardProps) {
  const [saved, setSaved] = useState(false)
  const [pressed, setPressed] = useState(false)

  const handlePressStart = useCallback(() => setPressed(true), [])
  const handlePressEnd = useCallback(() => setPressed(false), [])
  const handleClick = useCallback(() => onPress?.(museum.id), [onPress, museum.id])
  const handleSave = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    setSaved((v) => !v)
  }, [])

  if (variant === 'small') {
    return (
      <div
        className={cn(
          'w-40 flex-shrink-0 cursor-pointer transition-transform duration-100',
          pressed && 'scale-[0.98]',
        )}
        onMouseDown={handlePressStart}
        onMouseUp={handlePressEnd}
        onMouseLeave={handlePressEnd}
        onClick={handleClick}
      >
        <div className="relative w-40 h-[120px] rounded-lg overflow-hidden mb-2">
          <Image
            src={museum.coverImage}
            alt={museum.name}
            fill
            className="object-cover"
            sizes="160px"
          />
        </div>
        <p className="text-caption font-medium text-ink-black truncate">{museum.name}</p>
        <p className="text-micro text-stone-600 mt-0.5">{museum.city}</p>
        <div className="flex items-center gap-1 mt-1">
          <Star size={10} className="fill-gold-muted text-gold-muted" />
          <span className="text-micro text-stone-600">{museum.rating}</span>
        </div>
      </div>
    )
  }

  return (
    <div
      className={cn(
        'bg-white rounded-lg overflow-hidden shadow-card cursor-pointer transition-transform duration-100',
        pressed && 'scale-[0.98]',
      )}
      onMouseDown={handlePressStart}
      onMouseUp={handlePressEnd}
      onMouseLeave={handlePressEnd}
      onClick={handleClick}
    >
      {/* Cover image */}
      <div className="relative w-full h-[195px]">
        <Image
          src={museum.coverImage}
          alt={museum.name}
          fill
          className="object-cover"
          sizes="350px"
          loading="lazy"
        />
        {/* Bottom gradient for city label */}
        <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/20 to-transparent" />
        {museum.isOpenToday && (
          <span className="absolute top-3 left-3 h-[22px] px-2 rounded-full bg-white/90 text-micro font-medium text-success">
            今日开放
          </span>
        )}
      </div>

      {/* Card body */}
      <div className="p-4">
        {/* Type tags + city */}
        <div className="flex items-center gap-1.5 mb-2 flex-wrap">
          {museum.artTypes.slice(0, 2).map((type) => (
            <Badge key={type} label={type} variant="art-type" />
          ))}
          <span className="text-caption text-stone-600 ml-auto">{museum.city}</span>
        </div>

        {/* Museum name */}
        <h3 className="text-title-2 font-semibold text-ink-black font-serif leading-tight mb-1">
          {museum.name}
        </h3>

        {/* Current exhibition count */}
        <p className="text-body-sm text-stone-600 mb-3">
          {museum.currentExhibitionCount} 个展览进行中
        </p>

        {/* Meta row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <Star size={13} className="fill-gold-muted text-gold-muted" />
              <span className="text-caption text-ink-dark font-medium">{museum.rating}</span>
              <span className="text-micro text-stone-600">({museum.reviewCount})</span>
            </div>
            <span className="text-caption text-stone-600">{formatPrice(museum.price)}</span>
            {museum.distanceMeters !== undefined && (
              <span className="text-caption text-stone-600">
                {formatDistance(museum.distanceMeters)}
              </span>
            )}
          </div>

          {/* Save button */}
          <button
            onClick={handleSave}
            className="p-1 -mr-1 transition-transform active:scale-90"
            aria-label={saved ? '取消收藏' : '收藏'}
          >
            <Heart
              size={20}
              className={cn(
                'transition-all duration-200',
                saved ? 'fill-error text-error' : 'text-stone-300',
              )}
            />
          </button>
        </div>
      </div>
    </div>
  )
})
