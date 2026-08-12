import { describe, it, expect } from 'vitest'
import { computeFlames, validateName, markShared, RESULT_KEYS, survivorForCount, countPossibilities } from './flames'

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

describe('result possibilities', () => {
  const pairs = {
    friends: ['Sara', 'Ari'],
    love: ['Alina', 'Celeste'],
    affection: ['Alice', 'Bob'],
    marriage: ['Leo', 'Ana'],
    enemies: ['John', 'Jane'],
    siblings: ['Lia', 'Lila'],
  }

  it('survivorForCount agrees with computeFlames for every test pair', () => {
    for (const [a, b] of Object.values(pairs)) {
      const { total, result } = computeFlames(a, b)
      expect(survivorForCount(total)).toBe(result)
    }
  })

  it('countPossibilities always includes the actual total as a way', () => {
    for (const [a, b] of Object.values(pairs)) {
      const { total, possibilities } = computeFlames(a, b)
      expect(possibilities.ways).toBeGreaterThanOrEqual(1)
      expect(possibilities.counts).toContain(total)
      expect(possibilities.ways).toBe(possibilities.counts.length)
    }
  })

  it('percentage is mathematically derived as ways / max(1, total)', () => {
    for (const [a, b] of Object.values(pairs)) {
      const { total, possibilities } = computeFlames(a, b)
      const expected = Math.round((possibilities.ways / Math.max(1, total)) * 100)
      expect(possibilities.percentage).toBe(expected)
      expect(possibilities.percentage).toBeGreaterThanOrEqual(1)
      expect(possibilities.percentage).toBeLessThanOrEqual(100)
    }
  })

  it('every counted way actually lands on the result', () => {
    const { result, possibilities } = computeFlames('Sara', 'Ari')
    for (const n of possibilities.counts) {
      expect(survivorForCount(n)).toBe(result)
    }
  })

  it('enemies pair (total 4) has two ways and a 50% possibility', () => {
    const { total, possibilities } = computeFlames('John', 'Jane')
    expect(total).toBe(4)
    expect(possibilities).toEqual({ ways: 2, counts: [2, 4], percentage: 50 })
    expect(countPossibilities(4, 'E')).toEqual({ ways: 2, counts: [2, 4], percentage: 50 })
  })

  it('friends pair (total 3) has one way and a 33% possibility', () => {
    const { total, possibilities } = computeFlames('Sara', 'Ari')
    expect(total).toBe(3)
    expect(possibilities).toEqual({ ways: 1, counts: [3], percentage: 33 })
    expect(countPossibilities(3, 'F')).toEqual({ ways: 1, counts: [3], percentage: 33 })
  })

  it('handles identical names (total 0) as a single 100% possibility', () => {
    const { total, result, possibilities } = computeFlames('lia', 'lia')
    expect(total).toBe(0)
    expect(survivorForCount(0)).toBe(result)
    expect(possibilities.ways).toBe(1)
    expect(possibilities.counts).toEqual([0])
    expect(possibilities.percentage).toBe(100)
    expect(countPossibilities(0, 'A').percentage).toBe(100)
  })

  it('manual check: counts 1..30 map survivors consistently', () => {
    const expected = {
      F: [3, 5, 14, 16, 18, 21, 23],
      L: [10, 19],
      A: [8, 12, 13, 17, 28, 30],
      M: [6, 11, 15, 26],
      E: [2, 4, 7, 9, 20, 22, 24, 25],
      S: [1, 27, 29],
    }
    for (const [letter, counts] of Object.entries(expected)) {
      for (const n of counts) {
        expect(survivorForCount(n)).toBe(letter)
      }
    }
  })

  it('countPossibilities matches a brute-force recount up to the total', () => {
    const { total, result, possibilities } = computeFlames('Alina', 'Celeste')
    const brute = []
    for (let n = 1; n <= total; n++) {
      if (survivorForCount(n) === result) brute.push(n)
    }
    expect(possibilities.counts).toEqual(brute)
    expect(possibilities.ways).toBe(brute.length)
    expect(possibilities.percentage).toBe(Math.round((brute.length / total) * 100))
  })
})
