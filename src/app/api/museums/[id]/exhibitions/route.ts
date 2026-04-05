import { type NextRequest } from 'next/server'
import { getMuseumExhibitions } from '@/lib/services/museum.service'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params
  const exhibitions = await getMuseumExhibitions(id)
  return Response.json(exhibitions)
}
