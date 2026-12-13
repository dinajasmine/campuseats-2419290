import { describe, it, expect } from 'vitest'
import { searchMenu, makeKeywords } from '../features.js'

const menu = [
  { id: '1', name: 'Nasi Lemak' },
  { id: '2', name: 'Mee Goreng' },
  { id: '3', name: 'Nasi Goreng Kampung' },
]

describe('searchMenu', () => {
  it('finds items that match the word', () => {
    expect(searchMenu(menu, 'nasi').map((i) => i.id)).toEqual(['1', '3'])
  })

  it('returns an empty list when nothing matches', () => {
    expect(searchMenu(menu, 'pizza')).toEqual([])
  })

  it('ignores upper and lower case (edge case)', () => {
    expect(searchMenu(menu, 'NASI')).toHaveLength(2)
  })

  it('returns the whole menu for an empty search', () => {
    expect(searchMenu(menu, '   ')).toEqual(menu)
  })
})

describe('makeKeywords', () => {
  it('makes lower-case words and their starting letters', () => {
    expect(makeKeywords('Mee Goreng')).toContain('mee')
    expect(makeKeywords('Mee Goreng')).toContain('gor')
  })
})