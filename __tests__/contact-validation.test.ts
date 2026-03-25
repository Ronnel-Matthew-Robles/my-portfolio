import { validateContact } from '@/lib/validateContact'

describe('validateContact', () => {
  it('returns no errors for valid input', () => {
    const result = validateContact({ name: 'Alice', email: 'alice@example.com', message: 'Hello' })
    expect(result).toEqual({})
  })

  it('requires name', () => {
    const result = validateContact({ name: '', email: 'alice@example.com', message: 'Hello' })
    expect(result.name).toBeDefined()
  })

  it('requires email', () => {
    const result = validateContact({ name: 'Alice', email: '', message: 'Hello' })
    expect(result.email).toBeDefined()
  })

  it('rejects invalid email format', () => {
    const result = validateContact({ name: 'Alice', email: 'notanemail', message: 'Hello' })
    expect(result.email).toBeDefined()
  })

  it('does not require message', () => {
    const result = validateContact({ name: 'Alice', email: 'alice@example.com', message: '' })
    expect(result.message).toBeUndefined()
  })
})
