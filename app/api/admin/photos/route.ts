import { NextRequest, NextResponse } from 'next/server'
import sharp from 'sharp'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'

export const dynamic = 'force-dynamic'

const MAX_BYTES = 20 * 1024 * 1024

export async function POST(request: NextRequest) {
  const user = await getCurrentUser()
  if (user?.role !== 'admin') {
    return NextResponse.json({ error: 'Geen toegang' }, { status: 401 })
  }

  const formData = await request.formData().catch(() => null)
  const file = formData?.get('photo')
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Geen foto ontvangen' }, { status: 400 })
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: 'De foto is te groot (maximaal 20 MB)' }, { status: 413 })
  }

  let data: Buffer
  try {
    // rotate() zet de foto rechtop. De metadata, zoals de locatie, gaat niet mee.
    data = await sharp(Buffer.from(await file.arrayBuffer()))
      .rotate()
      .resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#ffffff' })
      .jpeg({ quality: 82 })
      .toBuffer()
  } catch {
    return NextResponse.json({ error: 'Dit bestand is geen bruikbare foto. Gebruik JPG of PNG.' }, { status: 400 })
  }

  try {
    const photo = await prisma.productPhoto.create({ data: { data }, select: { id: true } })
    return NextResponse.json({ path: `/api/photos/${photo.id}` })
  } catch (error) {
    console.error('Photo upload error:', error)
    return NextResponse.json({ error: 'De foto is niet opgeslagen' }, { status: 500 })
  }
}
