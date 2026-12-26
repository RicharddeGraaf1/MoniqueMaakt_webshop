import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-wrap justify-between gap-4 text-sm text-stone-600">
        <p>Monique Maakt, handgemaakt speelgoed van vilt</p>
        <div className="flex gap-6">
          <Link href="/contact" className="hover:text-primary">Contact</Link>
          <Link href="/privacy" className="hover:text-primary">Privacy</Link>
        </div>
      </div>
    </footer>
  )
}
