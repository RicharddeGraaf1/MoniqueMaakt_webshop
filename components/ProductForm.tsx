'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { productSchema, type ProductFormData } from '@/lib/product'

interface ProductFormProps {
  categories: { id: string; name: string }[]
  product?: {
    id: string
    name: string
    description: string | null
    price: number
    image: string | null
    images: string[]
    stock: number
    categoryId: string
  }
}

const inputClass = 'w-full border border-gray-300 rounded px-3 py-2'
const labelClass = 'block text-sm font-medium text-gray-700 mb-1'

export default function ProductForm({ categories, product }: ProductFormProps) {
  const router = useRouter()
  const [error, setError] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [photos, setPhotos] = useState<string[]>(
    product?.image ? [product.image, ...product.images] : []
  )

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Omit<ProductFormData, 'photos'>>({
    resolver: zodResolver(productSchema.omit({ photos: true })),
    defaultValues: {
      name: product?.name ?? '',
      description: product?.description ?? '',
      price: product?.price ?? 0,
      stock: product?.stock ?? 0,
      categoryId: product?.categoryId ?? (categories.length === 1 ? categories[0].id : ''),
    },
  })

  const uploadPhotos = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.target
    const files = Array.from(input.files ?? [])
    setError('')
    setIsUploading(true)

    for (const file of files) {
      const body = new FormData()
      body.append('photo', file)
      try {
        const response = await fetch('/api/admin/photos', { method: 'POST', body })
        const result = await response.json()
        if (!response.ok) throw new Error(result.error)
        setPhotos((current) => [...current, result.path])
      } catch (uploadError) {
        const reason = uploadError instanceof Error ? uploadError.message : 'onbekende fout'
        setError(`${file.name} is niet geüpload: ${reason}`)
      }
    }

    input.value = ''
    setIsUploading(false)
  }

  const makeMain = (photo: string) =>
    setPhotos((current) => [photo, ...current.filter((other) => other !== photo)])

  const removePhoto = (photo: string) =>
    setPhotos((current) => current.filter((other) => other !== photo))

  const onSubmit = async (data: Omit<ProductFormData, 'photos'>) => {
    setError('')
    try {
      const response = await fetch(
        product ? `/api/admin/products/${product.id}` : '/api/admin/products',
        {
          method: product ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, photos }),
        }
      )
      if (response.ok) {
        router.push('/admin/products')
        router.refresh()
      } else {
        const result = await response.json()
        setError(result.error || 'Er ging iets mis')
      }
    } catch {
      setError('Er ging iets mis bij het opslaan')
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label htmlFor="name" className={labelClass}>Naam *</label>
          <input id="name" {...register('name')} className={inputClass} />
          {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="description" className={labelClass}>Beschrijving</label>
          <textarea id="description" {...register('description')} rows={10} className={inputClass} />
        </div>
        <fieldset>
          <legend className={labelClass}>Foto&apos;s</legend>
          {photos.length > 0 && (
            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-3">
              {photos.map((photo, index) => (
                <li key={photo} className="text-sm">
                  <div className="aspect-square relative rounded overflow-hidden bg-gray-100 mb-1">
                    <Image src={photo} alt={`Foto ${index + 1}`} fill sizes="200px" className="object-cover" />
                  </div>
                  <div className="flex justify-between gap-2">
                    {index === 0 ? (
                      <span className="text-gray-500">Hoofdfoto</span>
                    ) : (
                      <button type="button" onClick={() => makeMain(photo)} className="text-blue-600 hover:underline">
                        Als hoofdfoto
                      </button>
                    )}
                    <button type="button" onClick={() => removePhoto(photo)} className="text-red-600 hover:underline">
                      Weghalen
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <label htmlFor="photos" className="block text-sm text-gray-600 mb-1">
            {isUploading ? 'Bezig met uploaden...' : 'Kies een of meer foto\'s van je telefoon of computer'}
          </label>
          <input
            id="photos"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            disabled={isUploading}
            onChange={uploadPhotos}
            className="block w-full text-sm"
          />
        </fieldset>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="price" className={labelClass}>Prijs (€) *</label>
            <input
              id="price"
              type="number"
              step="0.01"
              {...register('price', { valueAsNumber: true })}
              className={inputClass}
            />
            {errors.price && <p className="text-red-600 text-sm mt-1">{errors.price.message}</p>}
          </div>
          <div>
            <label htmlFor="stock" className={labelClass}>Voorraad *</label>
            <input id="stock" type="number" {...register('stock', { valueAsNumber: true })} className={inputClass} />
            {errors.stock && <p className="text-red-600 text-sm mt-1">{errors.stock.message}</p>}
          </div>
        </div>
        <div>
          <label htmlFor="categoryId" className={labelClass}>Categorie *</label>
          <select id="categoryId" {...register('categoryId')} className={inputClass}>
            <option value="">Selecteer categorie</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
          {errors.categoryId && <p className="text-red-600 text-sm mt-1">{errors.categoryId.message}</p>}
        </div>
        {error && (
          <div role="alert" className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}
        <div className="flex space-x-4">
          <button
            type="submit"
            disabled={isSubmitting || isUploading}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
          >
            {isSubmitting ? 'Opslaan...' : 'Opslaan'}
          </button>
          <button
            type="button"
            onClick={() => router.push('/admin/products')}
            className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300"
          >
            Annuleren
          </button>
        </div>
      </form>
    </div>
  )
}
