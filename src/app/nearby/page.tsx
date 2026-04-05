'use client'

import { useState } from 'react'
import { MapPin, List } from 'lucide-react'
import { MuseumCard } from '@/components/museum/museum-card'
import { MOCK_MUSEUMS } from '@/lib/mock-data'
import { useRouter } from 'next/navigation'

type ViewMode = 'map' | 'list'

const NEARBY = MOCK_MUSEUMS.filter((m) => m.distanceMeters !== undefined).sort(
  (a, b) => (a.distanceMeters ?? 0) - (b.distanceMeters ?? 0),
)

export default function NearbyPage() {
  const [mode, setMode] = useState<ViewMode>('list')
  const router = useRouter()

  return (
    <div className="min-h-full bg-parchment">
      {/* Header */}
      <div className="flex items-end justify-between px-5 pt-14 pb-4">
        <h1 className="text-display font-bold text-ink-black font-serif">附近</h1>
        <div className="flex rounded-lg overflow-hidden border border-stone-300 bg-white">
          <button
            onClick={() => setMode('list')}
            className={`px-3 py-2 flex items-center gap-1.5 transition-colors ${
              mode === 'list' ? 'bg-ink-black text-white' : 'text-stone-600'
            }`}
          >
            <List size={16} />
            <span className="text-caption">列表</span>
          </button>
          <button
            onClick={() => setMode('map')}
            className={`px-3 py-2 flex items-center gap-1.5 transition-colors ${
              mode === 'map' ? 'bg-ink-black text-white' : 'text-stone-600'
            }`}
          >
            <MapPin size={16} />
            <span className="text-caption">地图</span>
          </button>
        </div>
      </div>

      {mode === 'map' ? (
        /* Map placeholder */
        <div className="mx-5 h-[400px] rounded-xl bg-stone-300/30 flex flex-col items-center justify-center gap-3">
          <MapPin size={40} className="text-stone-300" />
          <p className="text-body text-stone-600">地图视图</p>
          <p className="text-body-sm text-stone-300 text-center px-8">
            此处集成 Apple Maps / MapKit，展示附近艺术馆标注
          </p>
        </div>
      ) : (
        /* List view */
        <div className="px-5">
          <p className="text-caption text-stone-600 mb-4">
            当前城市 · {NEARBY.length} 个艺术馆
          </p>
          <div className="flex flex-col gap-4">
            {NEARBY.map((museum) => (
              <MuseumCard
                key={museum.id}
                museum={museum}
                variant="large"
                onPress={(id) => router.push(`/museum/${id}`)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
