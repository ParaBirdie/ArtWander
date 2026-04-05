import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { formatDateRange } from '@/lib/utils'
import type { Exhibition } from '@/types'

interface ExhibitionCardProps {
  exhibition: Exhibition
}

export function ExhibitionCard({ exhibition }: ExhibitionCardProps) {
  return (
    <div className="flex gap-3 bg-white rounded-lg overflow-hidden shadow-subtle p-3">
      {/* Thumbnail */}
      <div className="relative w-[90px] h-[60px] flex-shrink-0 rounded-md overflow-hidden">
        <Image
          src={exhibition.coverImage}
          alt={exhibition.name}
          fill
          className="object-cover"
          sizes="90px"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="text-body font-medium text-ink-black truncate">{exhibition.name}</h4>
        {exhibition.curator && (
          <p className="text-caption text-stone-600 mt-0.5 truncate">{exhibition.curator}</p>
        )}
        <p className="text-caption text-stone-600 mt-0.5">
          {formatDateRange(exhibition.startDate, exhibition.endDate)}
        </p>
        <div className="flex gap-1.5 mt-1.5 flex-wrap">
          {exhibition.isEndingSoon && <Badge variant="status-ending" label="" />}
          {exhibition.artTypes.slice(0, 1).map((type) => (
            <Badge key={type} label={type} variant="art-type" />
          ))}
        </div>
      </div>
    </div>
  )
}
