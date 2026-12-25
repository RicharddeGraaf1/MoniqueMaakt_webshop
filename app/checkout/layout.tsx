import { redirect } from 'next/navigation'
import { BESTELLEN_AAN } from '@/lib/shop'

// Anders wordt de doorverwijzing vooraf gebouwd en mist die een Location-header
export const dynamic = 'force-dynamic'

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  if (!BESTELLEN_AAN) {
    redirect('/products')
  }

  return children
}
