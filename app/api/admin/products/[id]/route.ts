import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'
import { productSchema, toProductData, uploadedPhotoIds } from '@/lib/product'

export const dynamic = 'force-dynamic'

type Context = { params: Promise<{ id: string }> }

function photosOf(product: { image: string | null; images: string[] }): string[] {
  return product.image ? [product.image, ...product.images] : product.images
}

export async function PUT(request: NextRequest, { params }: Context) {
  const user = await getCurrentUser()
  if (user?.role !== 'admin') {
    return NextResponse.json({ error: 'Geen toegang' }, { status: 401 })
  }

  const parsed = productSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Controleer de ingevulde gegevens' }, { status: 400 })
  }

  try {
    const { id } = await params
    const current = await prisma.product.findUnique({ where: { id } })
    if (!current) {
      return NextResponse.json({ error: 'Product niet gevonden' }, { status: 404 })
    }

    const removed = photosOf(current).filter((photo) => !parsed.data.photos.includes(photo))
    const [product] = await prisma.$transaction([
      // Het adres van de pagina (slug) blijft gelijk, zodat links blijven werken
      prisma.product.update({ where: { id }, data: toProductData(parsed.data) }),
      prisma.productPhoto.deleteMany({ where: { id: { in: uploadedPhotoIds(removed) } } }),
    ])
    return NextResponse.json(product)
  } catch (error) {
    console.error('Update product error:', error)
    return NextResponse.json(
      { error: 'Er ging iets mis bij het bijwerken van het product' },
      { status: 500 }
    )
  }
}

export async function DELETE(_request: NextRequest, { params }: Context) {
  const user = await getCurrentUser()
  if (user?.role !== 'admin') {
    return NextResponse.json({ error: 'Geen toegang' }, { status: 401 })
  }

  try {
    const { id } = await params
    const product = await prisma.product.findUnique({
      where: { id },
      include: { _count: { select: { orderItems: true } } },
    })
    if (!product) {
      return NextResponse.json({ error: 'Product niet gevonden' }, { status: 404 })
    }
    if (product._count.orderItems > 0) {
      return NextResponse.json(
        { error: 'Dit product hoort bij een bestelling en kan niet worden verwijderd' },
        { status: 409 }
      )
    }

    await prisma.$transaction([
      prisma.product.delete({ where: { id } }),
      prisma.productPhoto.deleteMany({ where: { id: { in: uploadedPhotoIds(photosOf(product)) } } }),
    ])
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete product error:', error)
    return NextResponse.json(
      { error: 'Er ging iets mis bij het verwijderen van het product' },
      { status: 500 }
    )
  }
}
