import { type NextRequest } from 'next/server'
import { getMuseumDetail } from '@/lib/services/museum.service'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const museum = await getMuseumDetail(id)

  if (!museum) {
    return Response.json({ error: 'Museum not found' }, { status: 404 })
  }

  return Response.json(museum)
}
