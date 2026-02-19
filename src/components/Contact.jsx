import { useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { FiCheckCircle, FiMail, FiMapPin, FiSend } from 'react-icons/fi'
import SectionHeading from './SectionHeading'
import SocialLinks from './SocialLinks'
import { contactInfo, socialLinks } from '../data/portfolioData'
import { hasEmailConfig, sendContactEmail } from '../utils/sendContactEmail'

const defaultForm = {
  name: '',
  email: '',
  message: '',
}

function Contact() {
  const [form, setForm] = useState(defaultForm)
  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState({ type: '', message: '' })

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus({ type: '', message: '' })

    try {
      setIsSending(true)
      await sendContactEmail(form)
      setStatus({ type: 'success', message: 'Message sent successfully. I will get back to you soon.' })
      setForm(defaultForm)
    } catch (error) {
      if (!hasEmailConfig()) {
        setStatus({
          type: 'error',
          message: 'Email service is not configured. Add EmailJS keys in .env file.',
        })
      } else {
        setStatus({
          type: 'error',
          message: 'Failed to send message. Please try again or email me directly.',
        })
      }
      console.error(error)
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section id="contact" className="section-wrapper scroll-mt-24 py-16">
      <SectionHeading
        eyebrow="Connect"
        title="Contact"
        subtitle="Have a project in mind? Send a message and I will respond quickly."
      />

      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]"
      >
        <Motion.form
          onSubmit={handleSubmit}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.09,
              },
            },
          }}
          className="glass-card relative overflow-hidden p-6"
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-cyan-400/20 blur-3xl" />

          {[{ key: 'name', label: 'Name', type: 'text' }, { key: 'email', label: 'Email', type: 'email' }].map((field) => (
            <Motion.label
              key={field.key}
              variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
              className="mb-4 block text-sm text-slate-300"
            >
              {field.label}
              <input
                type={field.type}
                name={field.key}
                value={form[field.key]}
                onChange={handleChange}
                required
                className="mt-2 w-full rounded-lg border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/30"
              />
            </Motion.label>
          ))}

          <Motion.label
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
            className="block text-sm text-slate-300"
          >
            Message
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              className="mt-2 w-full rounded-lg border border-white/10 bg-slate-900/70 px-4 py-3 text-white outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/30"
            />
          </Motion.label>

          <Motion.button
            variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
            whileHover={{ y: -2, scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSending}
            className="primary-btn mt-5 w-full gap-2 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            <FiSend className="h-4 w-4" />
            {isSending ? 'Sending...' : 'Send Message'}
          </Motion.button>

          {status.message && (
            <p className={`mt-4 text-sm ${status.type === 'success' ? 'text-emerald-300' : 'text-rose-300'}`}>
              {status.message}
            </p>
          )}
        </Motion.form>

        <Motion.aside
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-card space-y-5 p-6"
        >
          <h3 className="font-display text-xl font-semibold text-white">Reach Out</h3>

          <div className="space-y-3 text-sm text-slate-300">
            <p className="flex items-center gap-2">
              <FiMail className="text-cyan-300" />
              <a href={`mailto:${contactInfo.email}`} className="transition hover:text-cyan-200">
                {contactInfo.email}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <FiMapPin className="text-cyan-300" />
              {contactInfo.location}
            </p>
          </div>

          <a href={`mailto:${contactInfo.email}`} className="secondary-btn w-full gap-2 sm:w-auto">
            <FiCheckCircle className="h-4 w-4" />
            Send via Mail App
          </a>

          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.2em] text-slate-400">Social</p>
            <SocialLinks links={socialLinks} />
          </div>
        </Motion.aside>
      </Motion.div>
    </section>
  )
}

export default Contact
