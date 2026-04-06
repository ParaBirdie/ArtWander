import { type NextRequest } from 'next/server'
import { findReviewsByMuseum } from '@/lib/db/reviews'
import { getCurrentUserId } from '@/lib/auth'
import { createReview } from '@/lib/db/reviews'

const MAX_PAGE_SIZE = 100
const MAX_CONTENT_LENGTH = 5000
const ALLOWED_IMAGE_HOSTNAMES = ['images.unsplash.com', 'storage.googleapis.com']

function isAllowedImageUrl(url: unknown): boolean {
  if (typeof url !== 'string') return false
  try {
    const parsed = new URL(url)
    return (parsed.protocol === 'https:') && ALLOWED_IMAGE_HOSTNAMES.includes(parsed.hostname)
  } catch {
    return false
  }
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const { searchParams } = new URL(request.url)
  const page = Math.max(1, Number(searchParams.get('page') ?? 1))
  const pageSize = Math.min(MAX_PAGE_SIZE, Math.max(1, Number(searchParams.get('pageSize') ?? 10)))

  const result = await findReviewsByMuseum(id, page, pageSize)

  return Response.json({
    data: result.data,
    total: result.total,
    page,
    pageSize,
    hasMore: page * pageSize < result.total,
  })
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const userId = await getCurrentUserId()
  if (!userId) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id: museumId } = await params
  const body = await request.json()

  if (!body.rating || !body.content || !body.visitedAt) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 })
  }

  if (body.rating < 1 || body.rating > 5) {
    return Response.json({ error: 'Rating must be between 1 and 5' }, { status: 400 })
  }

  if (typeof body.content !== 'string' || body.content.length > MAX_CONTENT_LENGTH) {
    return Response.json(
      { error: `Review content must be a string of at most ${MAX_CONTENT_LENGTH} characters` },
      { status: 400 },
    )
  }

  // Validate visitedAt is a parseable date
  const visitedAt = new Date(body.visitedAt)
  if (isNaN(visitedAt.getTime())) {
    return Response.json({ error: 'Invalid visitedAt date' }, { status: 400 })
  }

  // Validate image URLs against allowlist
  const images: string[] = []
  if (body.images !== undefined) {
    if (!Array.isArray(body.images) || body.images.length > 10) {
      return Response.json({ error: 'images must be an array of at most 10 URLs' }, { status: 400 })
    }
    for (const img of body.images) {
      if (!isAllowedImageUrl(img)) {
        return Response.json(
          { error: 'One or more image URLs are from disallowed hosts' },
          { status: 400 },
        )
      }
      images.push(img)
    }
  }

  const review = await createReview(userId, {
    museumId,
    rating: Number(body.rating),
    content: body.content,
    images,
    visitedAt: body.visitedAt,
  })

  return Response.json(review, { status: 201 })
}
