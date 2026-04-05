import { cacheLife, cacheTag } from 'next/cache'
import { findMuseums, findMuseumById } from '@/lib/db/museums'
import { findExhibitionsByMuseum, findEndingSoonExhibitions } from '@/lib/db/exhibitions'
import type { MuseumListParams } from '@/types/api'

/**
 * Cached museum list — revalidates hourly.
 * Cache key is automatically derived from params.
 */
export async function getMuseums(params: MuseumListParams) {
  'use cache'
  cacheLife('hours')
  cacheTag('museums')

  return findMuseums(params)
}

/**
 * Cached museum detail — revalidates hourly.
 */
export async function getMuseumDetail(id: string) {
  'use cache'
  cacheLife('hours')
  cacheTag('museums', `museum-${id}`)

  return findMuseumById(id)
}

/**
 * Cached exhibitions for a museum — revalidates daily.
 */
export async function getMuseumExhibitions(museumId: string) {
  'use cache'
  cacheLife('days')
  cacheTag(`exhibitions-${museumId}`)

  return findExhibitionsByMuseum(museumId)
}

/**
 * Cached "ending soon" exhibitions — revalidates hourly.
 */
export async function getEndingSoonExhibitions(limit?: number) {
  'use cache'
  cacheLife('hours')
  cacheTag('exhibitions-ending-soon')

  return findEndingSoonExhibitions(limit)
}
