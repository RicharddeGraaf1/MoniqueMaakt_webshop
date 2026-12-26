'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function DeleteMessageButton({ id, name }: { id: string; name: string }) {
  const router = useRouter()
  const [error, setError] = useState('')

  const handleDelete = async () => {
    if (!confirm(`Bericht van ${name} definitief verwijderen?`)) return

    setError('')
    const response = await fetch(`/api/admin/messages/${id}`, { method: 'DELETE' }).catch(() => null)
    if (response?.ok) {
      router.refresh()
    } else {
      setError('Het bericht is niet verwijderd. Probeer het later nog eens.')
    }
  }

  return (
    <div className="mt-4">
      <button type="button" onClick={handleDelete} className="text-sm text-red-600 hover:underline">
        Verwijderen
      </button>
      {error && <p role="alert" className="text-red-600 text-sm mt-1">{error}</p>}
    </div>
  )
}
