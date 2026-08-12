import { describe, it, expect } from 'vitest'
import { computeFlames, validateName, markShared, RESULT_KEYS } from './flames'

describe('FLAMES algorithm', () => {
  const pairs = {
    friends: ['Sara', 'Ari'],
    love: ['Alina', 'Celeste'],
    affection: ['Alice', 'Bob'],
    marriage: ['Leo', 'Ana'],
    enemies: ['John', 'Jane'],
    siblings: ['Lia', 'Lila'],
  }

  for (const [key, [a, b]] of Object.entries(pairs)) {
    it(`produces "${key}" for ${a} + ${b}`, () => {
      const { result, resultKey } = computeFlames(a, b)
      expect(resultKey).toBe(key)
      expect(RESULT_KEYS[result]).toBe(key)
    })
  }

  it('always resolves in 5 elimination rounds', () => {
    for (const [a, b] of Object.values(pairs)) {
      const { rounds } = computeFlames(a, b)
      expect(rounds).toHaveLength(5)
      expect(rounds[4].remaining).toHaveLength(1)
    }
  })

  it('each round removes exactly one letter', () => {
    const { rounds } = computeFlames('Alina', 'Celeste')
    const eliminated = rounds.map((r) => r.eliminated).join('')
    expect(eliminated).toHaveLength(5)
    expect(new Set(eliminated.split('')).size).toBe(5)
  })

  it('the survivor is never eliminated', () => {
    const { result, rounds } = computeFlames('Alina', 'Celeste')
    expect(rounds.every((r) => r.eliminated !== result)).toBe(true)
  })

  it('computes shared-letter counts symmetrically', () => {
    const { sharedA, sharedB, commonCount } = computeFlames('alina', 'celeste')
    const aCommon = sharedA.filter((l) => l.common).length
    const bCommon = sharedB.filter((l) => l.common).length
    expect(aCommon).toBe(bCommon)
    expect(aCommon).toBe(commonCount)
  })

  it('is case-insensitive and trims whitespace', () => {
    const r1 = computeFlames('Alina', 'Celeste')
    const r2 = computeFlames('  alinA ', 'CELESTE')
    expect(r1.result).toBe(r2.result)
  })
})

describe('validateName', () => {
  it('rejects empty names', () => {
    expect(validateName('').ok).toBe(false)
    expect(validateName('   ').ok).toBe(false)
  })
  it('rejects non-letter characters', () => {
    expect(validateName('Al1ce').ok).toBe(false)
    expect(validateName('Alice!').ok).toBe(false)
    expect(validateName('A-lice').ok).toBe(false)
  })
  it('auto-trims leading/trailing space but rejects consecutive inner spaces', () => {
    expect(validateName('  Alice ').ok).toBe(true)
    expect(validateName('Alice  Bob').ok).toBe(false)
  })
  it('accepts simple names', () => {
    expect(validateName('Alice').ok).toBe(true)
    expect(validateName('Mary Jane').ok).toBe(true)
  })
  it('rejects overly long names', () => {
    expect(validateName('A'.repeat(26)).ok).toBe(false)
    expect(validateName('A'.repeat(24)).ok).toBe(true)
  })
})

describe('markShared', () => {
  it('marks a letter as common only once per available occurrence', () => {
    const marks = markShared('anna', 'nina')
    expect(marks.filter((m) => m.common).length).toBe(3)
  })
})
