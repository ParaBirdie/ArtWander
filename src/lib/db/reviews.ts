import { prisma } from './client'
import { updateMuseumRating } from './museums'
import type { CreateReviewBody } from '@/types/api'

export interface ReviewItem {
  id: string
  museumId: string
  user: { id: string; name: string; avatar: string | null }
  rating: number
  content: string
  images: string[]
  visitedAt: string
  createdAt: string
}

export async function findReviewsByMuseum(
  museumId: string,
  page = 1,
  pageSize = 10,
): Promise<{ data: ReviewItem[]; total: number }> {
  const [reviews, total] = await Promise.all([
    prisma.review.findMany({
      where: { museumId },
      include: { user: { select: { id: true, name: true, avatar: true } } },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.review.count({ where: { museumId } }),
  ])

  return {
    data: reviews.map((r) => ({
      id: r.id,
      museumId: r.museumId,
      user: r.user,
      rating: r.rating,
      content: r.content,
      images: r.images,
      visitedAt: r.visitedAt.toISOString(),
      createdAt: r.createdAt.toISOString(),
    })),
    total,
  }
}

export async function createReview(
  userId: string,
  body: CreateReviewBody,
): Promise<ReviewItem> {
  const review = await prisma.review.create({
    data: {
      museumId: body.museumId,
      userId,
      rating: body.rating,
      content: body.content,
      images: body.images ?? [],
      visitedAt: new Date(body.visitedAt),
    },
    include: { user: { select: { id: true, name: true, avatar: true } } },
  })

  // Recompute museum rating after new review
  await updateMuseumRating(body.museumId)

  return {
    id: review.id,
    museumId: review.museumId,
    user: review.user,
    rating: review.rating,
    content: review.content,
    images: review.images,
    visitedAt: review.visitedAt.toISOString(),
    createdAt: review.createdAt.toISOString(),
  }
}
