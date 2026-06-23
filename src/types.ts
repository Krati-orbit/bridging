export type Page = 'home' | 'search' | 'compare' | 'detail' | 'admin' | 'trending' | 'resources' | 'profile' | 'login' | 'landing'
export type InstituteStatus = 'Active' | 'Pending' | 'Paused' | 'Declined'

export interface Institute {
  id: string | number
  name: string
  location: string
  area: string
  rating: number
  reviews: number
  fee: string
  subjects: string[]
  badge?: string
  badgeColor?: string
  successRate: number
  students: number
  yearsAvg: number
  emoji: string
  gradient: string
  imageUrl?: string
  overview: string
  programs: Array<{ name: string; desc: string; duration: string; badge?: string; btnColor: 'teal' | 'outline' }>
  faculty: Array<{ name: string; role: string; exp: string; initials: string }>
  status: InstituteStatus
}
