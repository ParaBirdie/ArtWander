'use server'

import { revalidateTag } from 'next/cache'
import { requireUserId } from '@/lib/auth'
import { createReview } from '@/lib/db/reviews'
import type { CreateReviewBody } from '@/types/api'

export async function createReviewAction(body: CreateReviewBody) {
  const userId = await requireUserId()
  const review = await createReview(userId, body)
  revalidateTag(`museum-${body.museumId}`)
  revalidateTag('museums')
  return review
}
