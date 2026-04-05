import type { ArtType, AudienceType, SquadStatus } from '@prisma/client'

// ─────────────────────────────────────────────
// Common
// ─────────────────────────────────────────────

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

export interface ApiError {
  error: string
  code?: string
}

// ─────────────────────────────────────────────
// Museum
// ─────────────────────────────────────────────

export interface MuseumListParams {
  city?: string
  country?: string
  artTypes?: ArtType[]
  audience?: AudienceType[]
  maxPrice?: number
  minRating?: number
  isOpenToday?: boolean
  search?: string
  page?: number
  pageSize?: number
  lat?: number
  lng?: number
}

export interface MuseumSummary {
  id: string
  name: string
  city: string
  country: string
  coverImage: string
  artTypes: ArtType[]
  audience: AudienceType[]
  rating: number
  reviewCount: number
  price: number
  isOpenToday: boolean
  distanceMeters?: number
  currentExhibitionCount: number
}

export interface MuseumDetail extends MuseumSummary {
  address: string
  latitude: number | null
  longitude: number | null
  images: string[]
  openHours: string
  officialUrl: string | null
  description: string | null
  isVerified: boolean
}

// ─────────────────────────────────────────────
// Exhibition
// ─────────────────────────────────────────────

export interface ExhibitionSummary {
  id: string
  museumId: string
  museumName: string
  name: string
  curator: string | null
  artists: string[]
  coverImage: string
  startDate: string
  endDate: string
  artTypes: ArtType[]
  description: string
  isEndingSoon: boolean
}

// ─────────────────────────────────────────────
// Squad
// ─────────────────────────────────────────────

export interface SquadListParams {
  museumId?: string
  city?: string
  dateFrom?: string
  dateTo?: string
  status?: SquadStatus
  page?: number
  pageSize?: number
}

export interface SquadSummary {
  id: string
  museum: {
    id: string
    name: string
    city: string
    coverImage: string
  }
  visitDate: string
  maxMembers: number
  currentMembers: number
  members: Array<{ id: string; name: string; avatar: string | null }>
  description: string | null
  createdBy: { id: string; name: string; avatar: string | null }
  isJoined: boolean
  status: SquadStatus
}

export interface CreateSquadBody {
  museumId: string
  visitDate: string
  maxMembers: number
  description?: string
  isPublic?: boolean
}

// ─────────────────────────────────────────────
// Review
// ─────────────────────────────────────────────

export interface CreateReviewBody {
  museumId: string
  rating: number
  content: string
  images?: string[]
  visitedAt: string
}

// ─────────────────────────────────────────────
// User
// ─────────────────────────────────────────────

export interface UpdateUserBody {
  name?: string
  bio?: string
  interests?: ArtType[]
  cityPreference?: string
}
