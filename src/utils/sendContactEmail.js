import emailjs from '@emailjs/browser'

const getEmailConfig = () => ({
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
})

export const hasEmailConfig = () => {
  const { serviceId, templateId, publicKey } = getEmailConfig()
  return Boolean(serviceId && templateId && publicKey)
}

export const sendContactEmail = async ({ name, email, message }) => {
  const { serviceId, templateId, publicKey } = getEmailConfig()

  if (!serviceId || !templateId || !publicKey) {
    throw new Error('Email service is not configured. Add EmailJS env variables.')
  }

  return emailjs.send(
    serviceId,
    templateId,
    {
      from_name: name,
      from_email: email,
      reply_to: email,
      message,
    },
    {
      publicKey,
    },
  )
}
