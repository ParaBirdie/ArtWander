import { cookies } from 'next/headers'

/**
 * Minimal auth helper. Replace with NextAuth / custom JWT in production.
 * Returns null if not authenticated.
 */
export async function getCurrentUserId(): Promise<string | null> {
  const cookieStore = await cookies()
  return cookieStore.get('userId')?.value ?? null
}

export async function requireUserId(): Promise<string> {
  const userId = await getCurrentUserId()
  if (!userId) throw new Error('UNAUTHORIZED')
  return userId
}
