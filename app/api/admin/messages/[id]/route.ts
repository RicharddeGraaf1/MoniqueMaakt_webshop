import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'

export const dynamic = 'force-dynamic'

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser()
  if (user?.role !== 'admin') {
    return NextResponse.json({ error: 'Geen toegang' }, { status: 401 })
  }

  try {
    const { id } = await params
    await prisma.contactMessage.deleteMany({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Delete message error:', error)
    return NextResponse.json({ error: 'Het bericht is niet verwijderd' }, { status: 500 })
  }
}
