'use client'

import Link from 'next/link'
import { ShoppingCart, User, LogOut } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'
import { BESTELLEN_AAN } from '@/lib/shop'

export default function Navbar({ isLoggedIn, isAdmin }: { isLoggedIn: boolean; isAdmin: boolean }) {
  const itemCount = useCartStore((state) => state.items.length)

  const handleLogout = async () => {
    const response = await fetch('/api/auth/logout', { method: 'POST' })
    if (response.ok) {
      window.location.href = '/'
    }
  }

  return (
    <nav className="bg-stone-50 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="text-xl leading-tight sm:text-3xl font-serif font-bold text-primary tracking-wide">
              Monique Maakt
            </Link>
          </div>
          <div className="flex items-center space-x-3 sm:space-x-8 text-sm sm:text-base">
            <Link href="/products" className="text-stone-600 hover:text-primary transition-colors font-medium">
              Producten
            </Link>
            <Link href="/about" className="text-stone-600 hover:text-primary transition-colors font-medium">
              Over
            </Link>
            <Link href="/contact" className="text-stone-600 hover:text-primary transition-colors font-medium">
              Contact
            </Link>
            {BESTELLEN_AAN && (
              <Link
                href="/cart"
                className="relative text-stone-600 hover:text-primary flex items-center transition-colors"
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </Link>
            )}
            {isLoggedIn ? (
              <>
                {isAdmin ? (
                  <Link href="/admin" className="text-stone-600 hover:text-primary font-medium">
                    Beheer
                  </Link>
                ) : (
                  <Link href="/orders" className="text-stone-600 hover:text-primary font-medium">
                    Bestellingen
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  aria-label="Uitloggen"
                  className="text-stone-600 hover:text-primary flex items-center transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </>
            ) : (
              <>
                <Link href="/login" aria-label="Inloggen" className="text-stone-600 hover:text-primary flex items-center font-medium transition-colors">
                  <User className="h-5 w-5 sm:mr-1" />
                  <span className="hidden sm:inline">Inloggen</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

