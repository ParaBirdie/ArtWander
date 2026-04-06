import { type NextRequest } from 'next/server'
import { getMuseums } from '@/lib/services/museum.service'
import type { ArtType, AudienceType } from '@prisma/client'

const MAX_PAGE_SIZE = 100

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)

  const params = {
    city: searchParams.get('city') ?? undefined,
    country: searchParams.get('country') ?? undefined,
    artTypes: searchParams.getAll('artType') as ArtType[],
    audience: searchParams.getAll('audience') as AudienceType[],
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
    minRating: searchParams.get('minRating') ? Number(searchParams.get('minRating')) : undefined,
    isOpenToday: searchParams.get('isOpenToday') === 'true' ? true : undefined,
    search: searchParams.get('search') ?? undefined,
    page: Math.max(1, searchParams.get('page') ? Number(searchParams.get('page')) : 1),
    pageSize: Math.min(
      MAX_PAGE_SIZE,
      Math.max(1, searchParams.get('pageSize') ? Number(searchParams.get('pageSize')) : 20),
    ),
  }

  const result = await getMuseums(params)

  return Response.json({
    data: result.data,
    total: result.total,
    page: params.page,
    pageSize: params.pageSize,
    hasMore: params.page * params.pageSize < result.total,
  })
}
