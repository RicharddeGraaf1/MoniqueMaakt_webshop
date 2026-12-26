import { requireAdmin } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import DeleteMessageButton from '@/components/DeleteMessageButton'

export default async function AdminMessagesPage() {
  await requireAdmin()

  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Berichten</h1>
      {messages.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md text-center py-12 text-gray-500">
          <p>Nog geen berichten.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="font-semibold text-gray-900">{message.name}</p>
                  <a href={`mailto:${message.email}`} className="text-blue-600 hover:underline">
                    {message.email}
                  </a>
                </div>
                <p className="text-sm text-gray-600">
                  {message.createdAt.toLocaleString('nl-NL', {
                    timeZone: 'Europe/Amsterdam',
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </p>
              </div>
              <p className="text-gray-700 whitespace-pre-wrap break-words">{message.message}</p>
              <DeleteMessageButton id={message.id} name={message.name} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
