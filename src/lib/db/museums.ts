import { prisma } from './client'
import type { ArtType, AudienceType } from '@prisma/client'
import type { MuseumListParams, MuseumSummary, MuseumDetail } from '@/types/api'

const MUSEUM_SUMMARY_SELECT = {
  id: true,
  name: true,
  city: true,
  country: true,
  coverImage: true,
  artTypes: true,
  audience: true,
  rating: true,
  reviewCount: true,
  price: true,
  isOpenToday: true,
  _count: { select: { exhibitions: true } },
} as const

export async function findMuseums(params: MuseumListParams): Promise<{
  data: MuseumSummary[]
  total: number
}> {
  const {
    city,
    country,
    artTypes,
    audience,
    maxPrice,
    minRating,
    isOpenToday,
    search,
    page = 1,
    pageSize = 20,
  } = params

  const where = {
    ...(city && { city }),
    ...(country && { country }),
    ...(artTypes?.length && { artTypes: { hasSome: artTypes } }),
    ...(audience?.length && { audience: { hasSome: audience } }),
    ...(maxPrice !== undefined && { price: { lte: maxPrice } }),
    ...(minRating !== undefined && { rating: { gte: minRating } }),
    ...(isOpenToday !== undefined && { isOpenToday }),
    ...(search && {
      OR: [
        { name: { contains: search, mode: 'insensitive' as const } },
        { city: { contains: search, mode: 'insensitive' as const } },
        { address: { contains: search, mode: 'insensitive' as const } },
      ],
    }),
  }

  const [museums, total] = await Promise.all([
    prisma.museum.findMany({
      where,
      select: MUSEUM_SUMMARY_SELECT,
      orderBy: { rating: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.museum.count({ where }),
  ])

  return {
    data: museums.map((m) => ({
      id: m.id,
      name: m.name,
      city: m.city,
      country: m.country,
      coverImage: m.coverImage,
      artTypes: m.artTypes,
      audience: m.audience,
      rating: m.rating,
      reviewCount: m.reviewCount,
      price: m.price,
      isOpenToday: m.isOpenToday,
      currentExhibitionCount: m._count.exhibitions,
    })),
    total,
  }
}

export async function findMuseumById(id: string): Promise<MuseumDetail | null> {
  const museum = await prisma.museum.findUnique({
    where: { id },
    include: {
      _count: { select: { exhibitions: true } },
    },
  })

  if (!museum) return null

  return {
    id: museum.id,
    name: museum.name,
    city: museum.city,
    country: museum.country,
    address: museum.address,
    latitude: museum.latitude,
    longitude: museum.longitude,
    coverImage: museum.coverImage,
    images: museum.images,
    artTypes: museum.artTypes,
    audience: museum.audience,
    rating: museum.rating,
    reviewCount: museum.reviewCount,
    price: museum.price,
    isOpenToday: museum.isOpenToday,
    openHours: museum.openHours,
    officialUrl: museum.officialUrl,
    description: museum.description,
    isVerified: museum.isVerified,
    currentExhibitionCount: museum._count.exhibitions,
  }
}

export async function updateMuseumRating(museumId: string): Promise<void> {
  const result = await prisma.review.aggregate({
    where: { museumId },
    _avg: { rating: true },
    _count: { rating: true },
  })

  await prisma.museum.update({
    where: { id: museumId },
    data: {
      rating: result._avg.rating ?? 0,
      reviewCount: result._count.rating,
    },
  })
}
