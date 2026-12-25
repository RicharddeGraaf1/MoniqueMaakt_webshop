import { NextResponse } from 'next/server'
import { BESTELLEN_AAN } from '@/lib/shop'

// Zonder bestellen kan er ook buiten de pagina's om geen betaling worden gestart.
// De Mollie-webhook valt hier buiten: die is er voor betalingen die al gestart waren.
export function middleware() {
  if (BESTELLEN_AAN) return NextResponse.next()

  return NextResponse.json(
    { error: 'Online bestellen is op dit moment niet mogelijk' },
    { status: 403 }
  )
}

export const config = { matcher: '/api/checkout' }
