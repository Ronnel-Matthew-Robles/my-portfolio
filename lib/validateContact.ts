export interface ContactFields {
  name: string
  email: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {}
  if (!fields.name.trim()) errors.name = 'Name is required'
  if (!fields.email.trim()) {
    errors.email = 'Email is required'
  } else if (!EMAIL_RE.test(fields.email)) {
    errors.email = 'Enter a valid email address'
  }
  return errors
}
