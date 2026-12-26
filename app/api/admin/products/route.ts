import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'
import { productSchema, slugify, toProductData } from '@/lib/product'

export const dynamic = 'force-dynamic'

async function freeSlug(name: string): Promise<string> {
  const base = slugify(name)
  let slug = base
  for (let i = 2; await prisma.product.findUnique({ where: { slug } }); i++) {
    slug = `${base}-${i}`
  }
  return slug
}

export async function POST(request: NextRequest) {
  const user = await getCurrentUser()
  if (user?.role !== 'admin') {
    return NextResponse.json({ error: 'Geen toegang' }, { status: 401 })
  }

  const parsed = productSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Controleer de ingevulde gegevens' }, { status: 400 })
  }

  try {
    const product = await prisma.product.create({
      data: { ...toProductData(parsed.data), slug: await freeSlug(parsed.data.name) },
    })
    return NextResponse.json(product)
  } catch (error) {
    console.error('Create product error:', error)
    return NextResponse.json(
      { error: 'Er ging iets mis bij het aanmaken van het product' },
      { status: 500 }
    )
  }
}
