'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Sparkles, Map, Users, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const TABS = [
  { href: '/', label: '发现', icon: Sparkles },
  { href: '/nearby', label: '附近', icon: Map },
  { href: '/squad', label: '组队', icon: Users, accent: true },
  { href: '/profile', label: '我的', icon: User },
]

export function TabBar() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-mobile h-[83px] tab-bar-blur bg-parchment/80 border-t border-stone-300/50 z-50">
      <div className="flex h-[49px] items-stretch">
        {TABS.map(({ href, label, icon: Icon, accent }) => {
          const isActive = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className="flex-1 flex flex-col items-center justify-center gap-1 transition-opacity active:opacity-60"
            >
              <Icon
                size={24}
                className={cn(
                  'transition-colors',
                  isActive
                    ? accent
                      ? 'text-clay'
                      : 'text-ink-black'
                    : 'text-stone-300',
                )}
                strokeWidth={isActive ? 2 : 1.5}
              />
              <span
                className={cn(
                  'text-micro transition-colors',
                  isActive
                    ? accent
                      ? 'text-clay font-semibold'
                      : 'text-ink-black font-semibold'
                    : 'text-stone-300',
                )}
              >
                {label}
              </span>
            </Link>
          )
        })}
      </div>
      {/* Home indicator spacer */}
      <div className="h-[34px]" />
    </nav>
  )
}
