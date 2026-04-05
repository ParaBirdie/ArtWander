import Image from 'next/image'
import Link from 'next/link'
import { Settings, Heart, History, Users, ChevronRight, MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { MOCK_MUSEUMS } from '@/lib/mock-data'

const MOCK_USER = {
  id: 'me',
  name: '艺术探索者',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&q=80',
  bio: '热爱当代艺术和摄影展览',
  interests: ['当代艺术', '摄影', '装置艺术'] as const,
  visitCount: 12,
}

const VISITED = MOCK_MUSEUMS.slice(0, 3)
const SAVED = MOCK_MUSEUMS.slice(1, 4)

export default function ProfilePage() {
  return (
    <div className="min-h-full bg-parchment">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-14 pb-4">
        <h1 className="text-display font-bold text-ink-black font-serif">我的</h1>
        <button className="w-10 h-10 rounded-full bg-white shadow-subtle flex items-center justify-center active:scale-95 transition-transform">
          <Settings size={18} className="text-ink-dark" />
        </button>
      </div>

      {/* User card */}
      <div className="mx-5 bg-white rounded-xl shadow-card p-5 mb-6">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
            <Image
              src={MOCK_USER.avatar}
              alt={MOCK_USER.name}
              fill
              className="object-cover"
              sizes="64px"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-title-3 font-semibold text-ink-black">{MOCK_USER.name}</h2>
            <p className="text-body-sm text-stone-600 mt-0.5">{MOCK_USER.bio}</p>
            <div className="flex items-center gap-1 mt-1.5">
              <MapPin size={12} className="text-stone-300" />
              <span className="text-caption text-stone-600">已参观 {MOCK_USER.visitCount} 个艺术馆</span>
            </div>
          </div>
        </div>

        {/* Interest tags */}
        <div className="flex gap-2 mt-4 flex-wrap">
          {MOCK_USER.interests.map((interest) => (
            <Badge key={interest} label={interest} variant="art-type" />
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div className="mx-5 bg-white rounded-xl shadow-card overflow-hidden mb-6">
        {[
          { icon: History, label: '参观历史', href: '/profile/history', count: `${MOCK_USER.visitCount} 个` },
          { icon: Heart, label: '我的收藏', href: '/profile/saved', count: `${SAVED.length} 个` },
          { icon: Users, label: '我的组队', href: '/squad', count: '1 个进行中' },
        ].map(({ icon: Icon, label, href, count }, i) => (
          <Link
            key={href}
            href={href}
            className={`flex items-center px-5 py-4 active:bg-stone-300/10 transition-colors ${
              i > 0 ? 'border-t border-stone-300/50' : ''
            }`}
          >
            <Icon size={18} className="text-stone-600 mr-3" />
            <span className="text-body text-ink-black flex-1">{label}</span>
            <span className="text-body-sm text-stone-600 mr-2">{count}</span>
            <ChevronRight size={16} className="text-stone-300" />
          </Link>
        ))}
      </div>

      {/* Recent visits */}
      <section className="px-5">
        <h2 className="text-title-3 font-medium text-ink-black mb-3">最近参观</h2>
        <div className="flex gap-3 overflow-x-auto hide-scrollbar">
          {VISITED.map((museum) => (
            <div key={museum.id} className="w-40 flex-shrink-0">
              <div className="relative w-40 h-[100px] rounded-lg overflow-hidden mb-2">
                <Image
                  src={museum.coverImage}
                  alt={museum.name}
                  fill
                  className="object-cover"
                  sizes="160px"
                />
                <div className="absolute bottom-2 right-2 bg-black/50 rounded-full px-2 py-0.5">
                  <span className="text-micro text-white">已打卡</span>
                </div>
              </div>
              <p className="text-caption font-medium text-ink-black truncate">{museum.name}</p>
              <p className="text-micro text-stone-600">{museum.city}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
