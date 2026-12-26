import { z } from 'zod'

// Foto's uit de repo (/products/...) of geüpload via het beheer (/api/photos/<id>)
const photoPath = z.string().regex(/^\/(products|api\/photos)\/[\w./-]+$/, 'Ongeldige foto')

export const productSchema = z.object({
  name: z.string().trim().min(1, 'Naam is verplicht'),
  description: z.string().trim(),
  price: z.number('Vul een prijs in').min(0, 'Prijs mag niet negatief zijn'),
  stock: z.number('Vul een aantal in').int('Vul een heel getal in').min(0, 'Voorraad mag niet negatief zijn'),
  categoryId: z.string().min(1, 'Categorie is verplicht'),
  photos: z.array(photoPath).max(12, 'Maximaal 12 foto\'s'),
})

export type ProductFormData = z.infer<typeof productSchema>

// De eerste foto is de hoofdfoto
export function toProductData({ photos, description, ...rest }: ProductFormData) {
  return {
    ...rest,
    description: description || null,
    image: photos[0] ?? null,
    images: photos.slice(1),
  }
}

export function slugify(name: string): string {
  return (
    name
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'product'
  )
}

export function uploadedPhotoIds(photos: string[]): string[] {
  return photos
    .filter((photo) => photo.startsWith('/api/photos/'))
    .map((photo) => photo.slice('/api/photos/'.length))
}
