'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Search } from 'lucide-react'
import { MuseumCard } from '@/components/museum/museum-card'
import { FilterBar } from '@/components/ui/filter-bar'
import { MOCK_MUSEUMS } from '@/lib/mock-data'
import type { FilterType } from '@/types'
import { useRouter } from 'next/navigation'

const FEATURED = MOCK_MUSEUMS.slice(0, 2)
const NEARBY = MOCK_MUSEUMS.filter((m) => m.distanceMeters !== undefined)
const ALL = MOCK_MUSEUMS

export default function DiscoveryPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('全部')
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const router = useRouter()

  const filtered = useMemo(() => {
    if (activeFilter === '全部') return ALL
    if (activeFilter === '免费') return ALL.filter((m) => m.price === 0)
    if (activeFilter === '今日开放') return ALL.filter((m) => m.isOpenToday)
    return ALL.filter((m) => m.artTypes.includes(activeFilter as never))
  }, [activeFilter])

  return (
    <div className="min-h-full bg-parchment">
      {/* Nav header */}
      <div className="flex items-end justify-between px-5 pt-14 pb-3">
        <h1 className="text-display font-bold text-ink-black font-serif">ArtWander</h1>
        <Link
          href="/search"
          className="w-10 h-10 rounded-full bg-white shadow-subtle flex items-center justify-center active:scale-95 transition-transform"
        >
          <Search size={18} className="text-ink-dark" />
        </Link>
      </div>

      {/* Filter bar */}
      <div className="sticky top-0 z-10 bg-parchment/95 backdrop-blur-sm">
        <FilterBar active={activeFilter} onChange={setActiveFilter} />
      </div>

      {/* Featured banner */}
      {activeFilter === '全部' && (
        <div className="px-5 mb-8">
          <div className="relative w-full h-[220px] rounded-xl overflow-hidden">
            <Image
              src={FEATURED[featuredIndex].coverImage}
              alt={FEATURED[featuredIndex].name}
              fill
              className="object-cover transition-all duration-500"
              priority
              sizes="350px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-micro text-white/70 uppercase tracking-wider mb-1">今日特辑</p>
              <h2 className="text-title-3 font-semibold text-white font-serif">
                {FEATURED[featuredIndex].name}
              </h2>
              <p className="text-caption text-white/80 mt-1">
                {FEATURED[featuredIndex].city} · {FEATURED[featuredIndex].currentExhibitionCount} 个展览进行中
              </p>
            </div>
            {/* Dots */}
            <div className="absolute top-3 right-3 flex gap-1">
              {FEATURED.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setFeaturedIndex(i)}
                  className={`w-1.5 h-1.5 rounded-full transition-all ${
                    i === featuredIndex ? 'bg-white w-4' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Nearby section */}
      {activeFilter === '全部' && NEARBY.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center justify-between px-5 mb-3">
            <h2 className="text-title-3 font-medium text-ink-black">附近热门</h2>
            <Link href="/nearby" className="text-caption text-stone-600 hover:text-ink-dark">
              查看地图
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar px-5">
            {NEARBY.map((museum) => (
              <MuseumCard
                key={museum.id}
                museum={museum}
                variant="small"
                onPress={(id) => router.push(`/museum/${id}`)}
              />
            ))}
          </div>
        </section>
      )}

      {/* Main list */}
      <section className="px-5 pb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-title-3 font-medium text-ink-black">
            {activeFilter === '全部' ? '为你推荐' : activeFilter}
          </h2>
          <span className="text-caption text-stone-600">{filtered.length} 个结果</span>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <p className="text-title-3 text-stone-300 mb-2">暂无结果</p>
            <p className="text-body-sm text-stone-300">换个筛选条件试试</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filtered.map((museum) => (
              <MuseumCard
                key={museum.id}
                museum={museum}
                variant="large"
                onPress={(id) => router.push(`/museum/${id}`)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
