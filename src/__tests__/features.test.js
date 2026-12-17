import { describe, it, expect } from 'vitest'
import { setItemNote, MAX_NOTE_LENGTH } from '../features.js'

const sampleCart = [
  { item: { id: 'm1', name: 'Nasi Lemak', price: 7.5 }, qty: 1, note: '' },
  { item: { id: 'm2', name: 'Teh Tarik', price: 2.5 }, qty: 2, note: 'Less sweet' },
]

describe('setItemNote (Feature 7: Order notes per item)', () => {
  it('saves a trimmed normal note on the matching cart line', () => {
    const updated = setItemNote(sampleCart, 'm1', '  Extra sambal, no cucumber  ')
    expect(updated[0].note).toBe('Extra sambal, no cucumber')
    expect(updated[1].note).toBe('Less sweet')
    // Original cart array is not mutated
    expect(sampleCart[0].note).toBe('')
  })

  it('stores an empty string when the note is spaces only', () => {
    const updated = setItemNote(sampleCart, 'm2', '     ')
    expect(updated[1].note).toBe('')
  })

  it('trims and caps a long note at MAX_NOTE_LENGTH', () => {
    const longNote = ' ' + 'a'.repeat(MAX_NOTE_LENGTH + 40) + ' '
    const updated = setItemNote(sampleCart, 'm1', longNote)
    expect(updated[0].note.length).toBe(MAX_NOTE_LENGTH)
    expect(updated[0].note).toBe('a'.repeat(MAX_NOTE_LENGTH))
  })
})