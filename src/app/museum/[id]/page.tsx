import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, Heart, Share2, Star, MapPin, Clock, ExternalLink, Users } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ExhibitionCard } from '@/components/museum/exhibition-card'
import { MOCK_MUSEUMS, MOCK_EXHIBITIONS } from '@/lib/mock-data'
import { formatPrice } from '@/lib/utils'

interface PageProps {
  params: Promise<{ id: string }>
}

export default async function MuseumDetailPage({ params }: PageProps) {
  const { id } = await params
  const museum = MOCK_MUSEUMS.find((m) => m.id === id)

  if (!museum) notFound()

  const exhibitions = MOCK_EXHIBITIONS.filter((e) => e.museumId === id)

  return (
    <div className="min-h-full bg-parchment">
      {/* Hero image */}
      <div className="relative w-full h-[280px]">
        <Image
          src={museum.coverImage}
          alt={museum.name}
          fill
          className="object-cover"
          priority
          sizes="390px"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent" />

        {/* Nav buttons overlay */}
        <div className="absolute top-14 left-5 right-5 flex items-center justify-between">
          <Link
            href="/"
            className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center active:scale-95 transition-transform"
          >
            <ChevronLeft size={20} className="text-white" />
          </Link>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center active:scale-95 transition-transform">
              <Heart size={18} className="text-white" />
            </button>
            <button className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center active:scale-95 transition-transform">
              <Share2 size={18} className="text-white" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="bg-parchment -mt-4 rounded-t-xl relative z-10 px-5 pt-6">
        {/* Museum name */}
        <h1 className="text-title-1 font-bold text-ink-black font-serif leading-tight mb-2">
          {museum.name}
        </h1>

        {/* Location */}
        <div className="flex items-center gap-1.5 mb-3">
          <MapPin size={13} className="text-stone-600 flex-shrink-0" />
          <p className="text-body-sm text-stone-600">{museum.address}</p>
        </div>

        {/* Rating + price */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-1">
            <Star size={15} className="fill-gold-muted text-gold-muted" />
            <span className="text-body font-semibold text-ink-black">{museum.rating}</span>
            <span className="text-body-sm text-stone-600">({museum.reviewCount} 条评价)</span>
          </div>
          <span className="text-body-sm text-stone-600">{formatPrice(museum.price)}</span>
        </div>

        {/* CTA buttons */}
        <div className="flex gap-2 mb-5">
          <Button variant="primary" size="md" className="flex-1">
            <MapPin size={16} className="mr-1.5" />
            导航前往
          </Button>
          <Link href="/squad" className="flex-1">
            <Button variant="accent" size="md" className="w-full">
              <Users size={16} className="mr-1.5" />
              发起组队
            </Button>
          </Link>
          {museum.officialUrl && (
            <Button variant="secondary" size="md">
              <ExternalLink size={16} />
            </Button>
          )}
        </div>

        {/* Open hours */}
        <div className="flex items-center gap-2 py-3 border-t border-b border-stone-300/50 mb-5">
          <Clock size={14} className="text-stone-600" />
          <span className="text-body-sm text-stone-600">开放时间：{museum.openHours}</span>
          {museum.isOpenToday && (
            <Badge variant="status-open" label="" className="ml-auto" />
          )}
        </div>

        {/* Art type tags */}
        <div className="flex gap-2 flex-wrap mb-5">
          {museum.artTypes.map((type) => (
            <Badge key={type} label={type} variant="art-type" />
          ))}
          {museum.audience.map((a) => (
            <Badge key={a} label={a} variant="audience" />
          ))}
        </div>

        {/* Exhibitions */}
        {exhibitions.length > 0 && (
          <section className="mb-6">
            <h2 className="text-title-3 font-medium text-ink-black mb-3">当前展览</h2>
            <div className="flex flex-col gap-3">
              {exhibitions.map((ex) => (
                <ExhibitionCard key={ex.id} exhibition={ex} />
              ))}
            </div>
          </section>
        )}

        {/* Reviews placeholder */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-title-3 font-medium text-ink-black">用户评价</h2>
            <button className="text-caption text-stone-600">查看全部</button>
          </div>
          <div className="bg-white rounded-lg p-4 shadow-subtle">
            <p className="text-body-sm text-stone-600 text-center py-4">
              暂无评价，成为第一个点评者
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
