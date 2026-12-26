'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { contactSchema, type ContactFormData } from '@/lib/contact'

const inputClass =
  'w-full border border-stone-200 rounded-lg px-4 py-2 bg-white text-stone-800 focus:ring-2 focus:ring-primary focus:border-primary transition-colors'

export default function ContactForm({ productName }: { productName?: string }) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: productName ? `Ik heb een vraag over: ${productName}\n\n` : '',
      website: '',
    },
  })

  const onSubmit = async (data: ContactFormData) => {
    setError('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('Contact request failed')
      setSent(true)
    } catch {
      setError('Je bericht is niet verstuurd. Probeer het later nog eens.')
    }
  }

  if (sent) {
    return (
      <div role="status" className="bg-green-50 border border-green-100 text-green-700 rounded-xl p-6">
        Bedankt voor je bericht! Monique neemt contact met je op.
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-white rounded-xl shadow-sm border border-stone-100 p-6 space-y-5"
    >
      <div>
        <label htmlFor="name" className="block font-medium text-stone-700 mb-1">Naam</label>
        <input id="name" type="text" autoComplete="name" {...register('name')} className={inputClass} />
        {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <label htmlFor="email" className="block font-medium text-stone-700 mb-1">E-mailadres</label>
        <input id="email" type="email" autoComplete="email" {...register('email')} className={inputClass} />
        {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
      </div>
      <div>
        <label htmlFor="message" className="block font-medium text-stone-700 mb-1">Bericht</label>
        <textarea id="message" rows={6} {...register('message')} className={inputClass} />
        {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>}
      </div>
      {/* Onzichtbaar voor bezoekers; alleen spambots vullen dit veld in */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>
      <p className="text-sm text-stone-500">
        Je gegevens worden alleen gebruikt om je bericht te beantwoorden. Lees de{' '}
        <Link href="/privacy" className="underline hover:text-primary">privacyverklaring</Link>.
      </p>
      {error && (
        <div role="alert" className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-hover transition-colors disabled:opacity-60"
      >
        {isSubmitting ? 'Versturen...' : 'Verstuur bericht'}
      </button>
    </form>
  )
}
