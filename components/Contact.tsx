// components/Contact.tsx
'use client'

import { useState } from 'react'
import { validateContact, type ContactFields, type ContactErrors } from '@/lib/validateContact'

const FORMSPREE_ID = 'YOUR_FORMSPREE_ID' // Replace with your Formspree form ID

export default function Contact() {
  const [fields, setFields] = useState<ContactFields>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validateContact(fields)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      })
      setStatus(res.ok ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="bg-ink px-8 py-16">
      <div className="flex items-baseline gap-4 mb-10">
        <span className="font-mono text-[11px] text-accent tracking-widest">05 /</span>
        <h2 className="font-display font-black text-white text-[32px] tracking-tight">Contact</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left: headline + links */}
        <div>
          <h3 className="font-display font-black text-white leading-none mb-4" style={{ fontSize: 'clamp(32px, 5vw, 42px)', letterSpacing: '-0.05em' }}>
            Let&apos;s build<br />something<span className="text-accent">.</span>
          </h3>
          <p className="font-mono text-xs text-muted leading-8 mb-6">
            Open to full-time roles, contracts, and interesting problems.
            If you&apos;re working on something with AI at the core — let&apos;s talk.
          </p>
          <div className="flex flex-col gap-3">
            {[
              { label: 'github.com/mattrobles', href: 'https://github.com/mattrobles' },
              { label: 'linkedin.com/in/mattrobles', href: 'https://linkedin.com/in/mattrobles' },
              { label: 'matt@robles.dev', href: 'mailto:matt@robles.dev' },
            ].map(({ label, href }) => (
              <a key={label} href={href} className="font-mono text-xs text-[#aaa] flex items-center gap-2 hover:text-white transition-colors">
                <span className="text-accent-orange">→</span> {label}
              </a>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div>
          {status === 'success' ? (
            <p className="font-mono text-sm text-white leading-8">
              Message sent — I&apos;ll be in touch shortly.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
              {(['name', 'email'] as const).map((field) => (
                <div key={field}>
                  <input
                    type={field === 'email' ? 'email' : 'text'}
                    name={field}
                    placeholder={field === 'name' ? 'Your name' : 'Your email'}
                    value={fields[field]}
                    onChange={handleChange}
                    className={`w-full bg-card-dark font-mono text-xs text-white px-4 py-3 outline-none border ${
                      errors[field] ? 'border-accent' : 'border-border-dark'
                    } focus:border-[#555]`}
                  />
                  {errors[field] && (
                    <p className="font-mono text-[10px] text-accent mt-1">{errors[field]}</p>
                  )}
                </div>
              ))}
              <textarea
                name="message"
                placeholder="What are you building?"
                rows={4}
                value={fields.message}
                onChange={handleChange}
                className="w-full bg-card-dark font-mono text-xs text-white px-4 py-3 outline-none border border-border-dark focus:border-[#555] resize-none"
              />
              {status === 'error' && (
                <p className="font-mono text-[10px] text-accent">Something went wrong — try emailing directly.</p>
              )}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full font-mono text-xs text-white tracking-widest py-3 disabled:opacity-50"
                style={{ background: 'linear-gradient(90deg, #ff3d00, #ff9900)' }}
              >
                {status === 'sending' ? 'Sending…' : 'Send Message →'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
