import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { contactSchema } from '@/lib/contact'
import { sendContactNotification } from '@/lib/mail'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  const parsed = contactSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: 'Controleer de ingevulde gegevens' }, { status: 400 })
  }

  const { website, ...data } = parsed.data
  if (website) {
    // Een spambot krijgt hetzelfde antwoord, maar het bericht wordt niet bewaard
    return NextResponse.json({ success: true })
  }

  try {
    await prisma.contactMessage.create({ data })
    // Niet op wachten: het bericht is al bewaard, ook als de melding mislukt
    sendContactNotification(data).catch((error) => console.error('Contact mail error:', error))
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact error:', error)
    return NextResponse.json({ error: 'Je bericht is niet verstuurd' }, { status: 500 })
  }
}
