'use client'

import Image from 'next/image'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { formatSquadDate } from '@/lib/utils'
import type { Squad } from '@/types'

interface SquadCardProps {
  squad: Squad
  onJoin?: (id: string) => void
}

export function SquadCard({ squad, onJoin }: SquadCardProps) {
  const [joined, setJoined] = useState(squad.isJoined)
  const isFull = squad.currentMembers >= squad.maxMembers
  const remaining = squad.maxMembers - squad.currentMembers

  function handleJoin() {
    if (isFull || joined) return
    setJoined(true)
    onJoin?.(squad.id)
  }

  return (
    <div className="bg-white rounded-lg shadow-card p-4">
      {/* Museum info row */}
      <div className="flex items-center gap-3 mb-3">
        <div className="relative w-14 h-14 rounded-md overflow-hidden flex-shrink-0">
          <Image
            src={squad.museum.coverImage}
            alt={squad.museum.name}
            fill
            className="object-cover"
            sizes="56px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-body font-medium text-ink-black truncate">{squad.museum.name}</p>
          <p className="text-caption text-stone-600 mt-0.5">{squad.museum.city}</p>
          <p className="text-caption text-ink-dark font-medium mt-0.5">
            {formatSquadDate(squad.visitDate)} {squad.visitTime}
          </p>
        </div>
      </div>

      {/* Description */}
      {squad.description && (
        <p className="text-body-sm text-stone-600 mb-3 line-clamp-2">
          &ldquo;{squad.description}&rdquo;
        </p>
      )}

      {/* Members + CTA */}
      <div className="flex items-center justify-between">
        {/* Avatars */}
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {squad.members.slice(0, 3).map((member) => (
              <div
                key={member.id}
                className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-white"
              >
                <Image
                  src={member.avatar}
                  alt={member.name}
                  fill
                  className="object-cover"
                  sizes="32px"
                />
              </div>
            ))}
            {squad.currentMembers > 3 && (
              <div className="w-8 h-8 rounded-full border-2 border-white bg-stone-300/50 flex items-center justify-center">
                <span className="text-micro text-stone-600">+{squad.currentMembers - 3}</span>
              </div>
            )}
          </div>
          <span className="text-caption text-stone-600">
            {isFull ? '名额已满' : `还差 ${remaining} 人`}
          </span>
        </div>

        {/* Join button */}
        <Button
          variant={joined ? 'secondary' : 'accent'}
          size="sm"
          disabled={isFull && !joined}
          onClick={handleJoin}
          className={cn(isFull && !joined && 'opacity-40')}
        >
          {joined ? '已加入' : isFull ? '名额已满' : '申请加入'}
        </Button>
      </div>
    </div>
  )
}
