import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Over | Monique Maakt',
}

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl sm:text-5xl font-serif font-bold text-stone-800 mb-12 text-center tracking-tight">
        Over Monique Maakt
      </h1>

      <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-8 md:p-12 space-y-10 text-stone-600 leading-relaxed text-lg">
        <section>
          <h2 className="text-2xl font-serif font-semibold text-stone-800 mb-4">Hoi, ik ben Monique</h2>
          <p>
            Ik maak speelgoed van vilt: broodjes met sla en tomaat, pasta, aardbeien met slagroom,
            ijsjes en een tasje om de boodschappen in te doen. Alles voor een eigen winkeltje of
            keukentje.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-semibold text-stone-800 mb-4">Met de hand gemaakt</h2>
          <p>
            Elk stuk maak ik zelf. Daarom is geen enkele tomaat precies hetzelfde en kunnen de
            afmetingen een klein beetje verschillen.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-serif font-semibold text-stone-800 mb-4">Het materiaal</h2>
          <p>
            Ik werk met polyestervilt en wolvilt. Bij elk product staat welk vilt ik heb gebruikt en
            hoe groot het is.
          </p>
        </section>

        <div className="pt-4 flex flex-wrap justify-center gap-4">
          <Link
            href="/products"
            className="px-8 py-4 font-medium rounded-full text-white bg-primary hover:bg-primary-hover transition-colors shadow-sm"
          >
            Bekijk wat ik maak
          </Link>
          <Link
            href="/contact"
            className="px-8 py-4 font-medium rounded-full border border-stone-300 text-stone-700 hover:bg-stone-100 transition-colors"
          >
            Stuur een bericht
          </Link>
        </div>
      </div>
    </div>
  )
}
