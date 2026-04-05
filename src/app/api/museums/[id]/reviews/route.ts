import { type NextRequest } from 'next/server'
import { findReviewsByMuseum } from '@/lib/db/reviews'
import { getCurrentUserId } from '@/lib/auth'
import { createReview } from '@/lib/db/reviews'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const { searchParams } = new URL(request.url)
  const page = Number(searchParams.get('page') ?? 1)
  const pageSize = Number(searchParams.get('pageSize') ?? 10)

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

  const review = await createReview(userId, {
    museumId,
    rating: Number(body.rating),
    content: body.content,
    images: body.images,
    visitedAt: body.visitedAt,
  })

  return Response.json(review, { status: 201 })
}
