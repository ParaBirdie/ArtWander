import { cookies } from 'next/headers'
import { createHmac, timingSafeEqual } from 'crypto'

/**
 * Auth helper using HMAC-signed userId cookies.
 *
 * Cookie format:  <userId>.<hmac-sha256-hex>
 * The HMAC prevents clients from forging or tampering with the user ID.
 *
 * Set AUTH_SECRET in your environment (min 32 chars, cryptographically random).
 * In production, replace with NextAuth or a proper session library.
 */

function getSecret(): string {
  const secret = process.env.AUTH_SECRET
  if (!secret || secret.length < 32) {
    throw new Error('AUTH_SECRET env var is missing or too short (need ≥ 32 chars)')
  }
  return secret
}

function sign(userId: string): string {
  return createHmac('sha256', getSecret()).update(userId).digest('hex')
}

function verify(raw: string): string | null {
  const lastDot = raw.lastIndexOf('.')
  if (lastDot === -1) return null

  const userId = raw.slice(0, lastDot)
  const provided = raw.slice(lastDot + 1)

  if (!userId) return null

  const expected = sign(userId)

  // Constant-time comparison to prevent timing attacks
  try {
    const a = Buffer.from(provided, 'hex')
    const b = Buffer.from(expected, 'hex')
    if (a.length !== b.length) return null
    if (!timingSafeEqual(a, b)) return null
  } catch {
    return null
  }

  return userId
}

/** Returns the verified userId from the signed cookie, or null. */
export async function getCurrentUserId(): Promise<string | null> {
  const cookieStore = await cookies()
  const raw = cookieStore.get('session')?.value
  if (!raw) return null
  return verify(raw)
}

export async function requireUserId(): Promise<string> {
  const userId = await getCurrentUserId()
  if (!userId) throw new Error('UNAUTHORIZED')
  return userId
}

/** Creates a signed cookie value to set on login. */
export function createSessionCookie(userId: string): string {
  return `${userId}.${sign(userId)}`
}
