import { PrismaClient } from '@prisma/client'

// Maakt een bestaand account beheerder: npm run admin -- naam@voorbeeld.nl
const prisma = new PrismaClient()

async function main() {
  const email = process.argv[2]
  if (!email) throw new Error('Geef een e-mailadres op: npm run admin -- naam@voorbeeld.nl')

  const { count } = await prisma.user.updateMany({ where: { email }, data: { role: 'admin' } })
  if (count === 0) throw new Error(`Geen account gevonden voor ${email}. Registreer eerst via /login.`)
  console.log(`${email} is nu beheerder. Log opnieuw in om het beheer te zien.`)
}

main()
  .catch((error) => {
    console.error(error.message)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
