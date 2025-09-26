import { formatDate, slugify, truncate } from '@/lib/utils'

describe('Utils', () => {
  describe('formatDate', () => {
    it('formats date string correctly', () => {
      const dateString = '2024-01-15'
      const formatted = formatDate(dateString)
      expect(formatted).toBe('January 15, 2024')
    })

    it('handles different date formats', () => {
      const isoDate = '2024-01-15T10:30:00Z'
      const formatted = formatDate(isoDate)
      expect(formatted).toBe('January 15, 2024')
    })
  })

  describe('slugify', () => {
    it('converts text to slug format', () => {
      const text = 'Hello World Test'
      const slug = slugify(text)
      expect(slug).toBe('hello-world-test')
    })

    it('removes special characters', () => {
      const text = 'Hello, World! @#$%'
      const slug = slugify(text)
      expect(slug).toBe('hello-world')
    })

    it('handles multiple spaces', () => {
      const text = 'Hello    World   Test'
      const slug = slugify(text)
      expect(slug).toBe('hello-world-test')
    })

    it('handles empty string', () => {
      const text = ''
      const slug = slugify(text)
      expect(slug).toBe('')
    })
  })

  describe('truncate', () => {
    it('truncates text longer than limit', () => {
      const text = 'This is a very long text that should be truncated'
      const truncated = truncate(text, 20)
      expect(truncated).toBe('This is a very long ...')
    })

    it('returns original text if shorter than limit', () => {
      const text = 'Short text'
      const truncated = truncate(text, 20)
      expect(truncated).toBe('Short text')
    })

    it('returns original text if equal to limit', () => {
      const text = 'Exactly twenty chars'
      const truncated = truncate(text, 20)
      expect(truncated).toBe('Exactly twenty chars')
    })

    it('handles empty string', () => {
      const text = ''
      const truncated = truncate(text, 10)
      expect(truncated).toBe('')
    })
  })
})