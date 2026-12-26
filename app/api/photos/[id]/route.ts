import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const photo = await prisma.productPhoto.findUnique({ where: { id } })
  if (!photo) {
    return NextResponse.json({ error: 'Foto niet gevonden' }, { status: 404 })
  }

  return new NextResponse(new Uint8Array(photo.data), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  })
}
