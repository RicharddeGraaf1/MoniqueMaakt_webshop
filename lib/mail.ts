import nodemailer from 'nodemailer'

interface ContactMessage {
  name: string
  email: string
  message: string
}

// Stuurt een melding naar CONTACT_EMAIL. Zonder mailinstellingen gebeurt er niets;
// het bericht staat dan alleen in het admin-paneel.
export async function sendContactNotification({ name, email, message }: ContactMessage) {
  const { CONTACT_EMAIL, SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env
  if (!CONTACT_EMAIL || !SMTP_HOST || !SMTP_USER || !SMTP_PASS) return

  const port = Number(SMTP_PORT || 465)
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    socketTimeout: 20_000,
  })

  await transport.sendMail({
    from: { name: 'Monique Maakt', address: SMTP_USER },
    to: CONTACT_EMAIL,
    replyTo: { name, address: email }, // Beantwoorden gaat direct naar de bezoeker
    subject: `Nieuw bericht van ${name}`,
    text: `${message}\n\n--\nVan: ${name} (${email})\nVerstuurd via het contactformulier op de site.`,
  })
}
