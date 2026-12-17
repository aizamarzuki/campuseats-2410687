export const MAX_NOTE_LENGTH = 120

/**
 * Pure helper to update and normalize the order note for a single cart line.
 * - Trims leading and trailing whitespace
 * - Enforces MAX_NOTE_LENGTH
 * - Returns a new array without mutating the existing cart
 */
export function setItemNote(cart, itemId, note) {
  const cleaned = typeof note === 'string' ? note.trim().slice(0, MAX_NOTE_LENGTH) : ''
  return cart.map((line) =>
    line.item.id === itemId ? { ...line, note: cleaned } : line
  )
}