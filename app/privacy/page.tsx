import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy | Monique Maakt',
}

const headingClass = 'text-2xl font-serif font-semibold text-stone-800 mb-3'

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-stone-600 leading-relaxed space-y-8">
      <h1 className="text-4xl font-serif font-bold text-stone-800 tracking-tight">Privacyverklaring</h1>
      <p>
        Deze site is van Monique, van Monique Maakt. Hier lees je welke gegevens we bewaren en waarom.
        Vragen kun je stellen via het{' '}
        <Link href="/contact" className="underline hover:text-primary">contactformulier</Link>.
      </p>

      <section>
        <h2 className={headingClass}>Als je een bericht stuurt</h2>
        <p>
          We bewaren je naam, je e-mailadres en je bericht, alleen om je te kunnen antwoorden. Monique
          kan je bericht ook per e-mail ontvangen; dat gaat via Gmail van Google. We verwijderen je
          bericht als het niet meer nodig is om je te helpen.
        </p>
      </section>

      <section>
        <h2 className={headingClass}>Als je een account hebt of iets hebt besteld</h2>
        <p>
          Van een account bewaren we je naam, je e-mailadres en een versleutelde versie van je
          wachtwoord. Van een bestelling bewaren we ook je adres en wat je hebt besteld. Betalingen
          lopen via Mollie; wij zien je bankgegevens niet op deze site.
        </p>
      </section>

      <section>
        <h2 className={headingClass}>Cookies</h2>
        <p>
          We gebruiken geen cookies om je te volgen en geen advertenties. Alleen als je inlogt,
          plaatsen we een cookie dat je maximaal zeven dagen ingelogd houdt.
        </p>
      </section>

      <section>
        <h2 className={headingClass}>Met wie we gegevens delen</h2>
        <p>
          We verkopen je gegevens niet. Alleen partijen die nodig zijn om de site te laten werken,
          zoals de hostingpartij, verwerken ze voor ons.
        </p>
      </section>

      <section>
        <h2 className={headingClass}>Jouw rechten</h2>
        <p>
          Je mag je gegevens inzien, laten aanpassen of laten verwijderen. Stuur daarvoor een bericht
          via het contactformulier. Kom je er met ons niet uit, dan kun je een klacht indienen bij de{' '}
          <a href="https://www.autoriteitpersoonsgegevens.nl" className="underline hover:text-primary">
            Autoriteit Persoonsgegevens
          </a>
          .
        </p>
      </section>
    </div>
  )
}
