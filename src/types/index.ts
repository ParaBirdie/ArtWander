export type ArtType =
  | '当代艺术'
  | '古典艺术'
  | '摄影'
  | '装置艺术'
  | '设计'
  | '雕塑'
  | '印象派'
  | '东方艺术'

export type AudienceType = '亲子' | '情侣' | '独行' | '学生' | '艺术爱好者'

export interface Museum {
  id: string
  name: string
  city: string
  country: string
  address: string
  coverImage: string
  images: string[]
  artTypes: ArtType[]
  audience: AudienceType[]
  rating: number
  reviewCount: number
  price: number
  openHours: string
  isOpenToday: boolean
  distanceMeters?: number
  currentExhibitionCount: number
  officialUrl?: string
}

export interface Exhibition {
  id: string
  museumId: string
  museumName: string
  name: string
  curator?: string
  artists: string[]
  coverImage: string
  startDate: string
  endDate: string
  artTypes: ArtType[]
  description: string
  isEndingSoon: boolean
}

export interface User {
  id: string
  name: string
  avatar: string
  bio?: string
  interests: ArtType[]
  visitCount: number
}

export interface Squad {
  id: string
  museum: Pick<Museum, 'id' | 'name' | 'city' | 'coverImage'>
  visitDate: string
  visitTime: string
  maxMembers: number
  currentMembers: number
  members: Pick<User, 'id' | 'name' | 'avatar'>[]
  description?: string
  createdBy: Pick<User, 'id' | 'name' | 'avatar'>
  isJoined: boolean
}

export interface Review {
  id: string
  museumId: string
  user: Pick<User, 'id' | 'name' | 'avatar'>
  rating: number
  content: string
  images: string[]
  visitedAt: string
}

export type FilterType =
  | '全部'
  | '当代艺术'
  | '古典艺术'
  | '摄影'
  | '装置艺术'
  | '免费'
  | '今日开放'
  | '即将结束'
