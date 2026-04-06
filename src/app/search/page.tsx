'use client'

import { useState, useEffect, useRef } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { MuseumCard } from '@/components/museum/museum-card'
import { Badge } from '@/components/ui/badge'
import type { MuseumSummary } from '@/types/api'

const POPULAR_TYPES = ['当代艺术', '古典艺术', '摄影', '装置艺术', '设计', '印象派']
const POPULAR_CITIES = ['上海', '北京', '纽约', '巴黎', '伦敦', '东京']

export default function SearchPage() {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<MuseumSummary[]>([])
  const [loading, setLoading] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    if (query.length === 0) {
      setResults([])
      return
    }

    if (debounceRef.current) clearTimeout(debounceRef.current)

    debounceRef.current = setTimeout(async () => {
      if (abortRef.current) abortRef.current.abort()
      abortRef.current = new AbortController()

      setLoading(true)
      try {
        const res = await fetch(
          `/api/museums?search=${encodeURIComponent(query)}&pageSize=20`,
          { signal: abortRef.current.signal },
        )
        const json = await res.json()
        setResults(json.data ?? [])
      } catch (err) {
        if ((err as Error).name !== 'AbortError') setResults([])
      } finally {
        setLoading(false)
      }
    }, 300)

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query])

  return (
    <div className="min-h-full bg-parchment">
      {/* Search header */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4">
        <button
          onClick={() => router.back()}
          className="w-9 h-9 rounded-full flex items-center justify-center active:scale-95 transition-transform flex-shrink-0"
        >
          <ArrowLeft size={22} className="text-ink-dark" />
        </button>
        <Input
          isSearch
          autoFocus
          placeholder="搜索艺术馆、展览、城市..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery('')}
          className="flex-1"
        />
      </div>

      {query.length === 0 ? (
        /* Discovery state */
        <div className="px-5">
          <h2 className="text-title-3 font-medium text-ink-black mb-3">艺术类型</h2>
          <div className="flex gap-2 flex-wrap mb-8">
            {POPULAR_TYPES.map((type) => (
              <button key={type} onClick={() => setQuery(type)}>
                <Badge label={type} variant="art-type" className="cursor-pointer hover:opacity-80 transition-opacity" />
              </button>
            ))}
          </div>

          <h2 className="text-title-3 font-medium text-ink-black mb-3">热门城市</h2>
          <div className="flex gap-3 flex-wrap">
            {POPULAR_CITIES.map((city) => (
              <button
                key={city}
                onClick={() => setQuery(city)}
                className="h-9 px-4 rounded-full border border-stone-300 bg-white text-caption text-ink-dark hover:border-ink-dark transition-colors active:scale-95"
              >
                {city}
              </button>
            ))}
          </div>
        </div>
      ) : loading ? (
        <div className="flex justify-center py-20">
          <p className="text-body-sm text-stone-400">搜索中…</p>
        </div>
      ) : results.length === 0 ? (
        /* Empty state */
        <div className="flex flex-col items-center justify-center py-20 text-center px-8">
          <p className="text-title-3 text-stone-300 mb-2">没有找到相关艺术馆</p>
          <p className="text-body-sm text-stone-300">换个关键词试试</p>
        </div>
      ) : (
        /* Results */
        <div className="px-5">
          <p className="text-caption text-stone-600 mb-4">找到 {results.length} 个结果</p>
          <div className="flex flex-col gap-4">
            {results.map((museum) => (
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
