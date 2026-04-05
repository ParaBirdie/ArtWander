import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-parchment px-8 text-center">
      <h1 className="text-display font-bold text-stone-300 font-serif mb-3">404</h1>
      <p className="text-title-3 text-ink-black mb-2">页面不存在</p>
      <p className="text-body-sm text-stone-600 mb-8">你要找的内容可能已移除或暂时不可访问</p>
      <Link href="/">
        <Button variant="primary" size="md">返回首页</Button>
      </Link>
    </div>
  )
}
