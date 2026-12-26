import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import { BESTELLEN_AAN } from '@/lib/shop'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact | Monique Maakt',
}

export default async function ContactPage(props: {
  searchParams: Promise<{ product?: string | string[] }>
}) {
  const searchParams = await props.searchParams
  const slug = typeof searchParams.product === 'string' ? searchParams.product : undefined
  const product = slug
    ? await prisma.product.findUnique({ where: { slug }, select: { name: true } })
    : null

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-serif font-bold text-stone-800 mb-4 tracking-tight">
        Stuur Monique een bericht
      </h1>
      <p className="text-stone-600 mb-8 text-lg">
        Heb je een vraag over een van de producten? Laat het hieronder weten.
        {!BESTELLEN_AAN && ' De producten zijn nog niet te koop.'}
      </p>
      <ContactForm productName={product?.name} />
    </div>
  )
}
