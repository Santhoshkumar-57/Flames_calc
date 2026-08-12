export const FLAMES_LETTERS = ['F', 'L', 'A', 'M', 'E', 'S']

export const RESULT_KEYS = {
  F: 'friends',
  L: 'love',
  A: 'affection',
  M: 'marriage',
  E: 'enemies',
  S: 'siblings',
}

/**
 * Validate and normalize a single name.
 * @param {string} raw
 * @returns {{ ok: true, value: string } | { ok: false, error: string }}
 */
export function validateName(raw) {
  const value = String(raw ?? '').trim()
  if (!value) {
    return { ok: false, error: 'Please enter a name.' }
  }
  if (!/^[a-zA-Z]+(?: [a-zA-Z]+)*$/.test(value)) {
    return { ok: false, error: 'Letters and single spaces only, please.' }
  }
  if (value.replace(/\s/g, '').length > 24) {
    return { ok: false, error: 'Keep the name under 25 letters.' }
  }
  return { ok: true, value }
}

/**
 * Count letters in a string.
 * @param {string} str
 * @returns {Record<string, number>}
 */
function countLetters(str) {
  const counts = {}
  for (const ch of str) {
    counts[ch] = (counts[ch] ?? 0) + 1
  }
  return counts
}

/**
 * Mark which occurrences of `name` are shared with `other`
 * (greedy first-pass matching, used only for the visual).
 * @param {string} name
 * @param {string} other
 * @returns {{ char: string, common: boolean }[]}
 */
export function markShared(name, other) {
  const counts = countLetters(other)
  return name.split('').map((char) => {
    if (counts[char] > 0) {
      counts[char] -= 1
      return { char, common: true }
    }
    return { char, common: false }
  })
}

/**
 * Run the full FLAMES elimination and return an animation-ready trace.
 * @param {string} nameA
 * @param {string} nameB
 * @returns {object}
 */
export function computeFlames(nameA, nameB) {
  const a = nameA.trim().toLowerCase()
  const b = nameB.trim().toLowerCase()

  const countsA = countLetters(a)
  const countsB = countLetters(b)

  let commonCount = 0
  for (const ch in countsA) {
    commonCount += Math.min(countsA[ch], countsB[ch] ?? 0)
  }

  const total = a.length + b.length - 2 * commonCount

  const remaining = [...FLAMES_LETTERS]
  const rounds = []
  let idx = 0

  while (remaining.length > 1) {
    idx = (idx + total - 1) % remaining.length
    const eliminated = remaining.splice(idx, 1)[0]
    rounds.push({
      eliminated,
      index: idx,
      remaining: [...remaining],
      counted: idx + 1,
    })
    if (idx >= remaining.length) idx = 0
  }

  const result = remaining[0]

  return {
    result,
    resultKey: RESULT_KEYS[result],
    total,
    commonCount,
    lengthA: a.length,
    lengthB: b.length,
    sharedA: markShared(a, b),
    sharedB: markShared(b, a),
    rounds,
    possibilities: countPossibilities(total, result),
  }
}

/**
 * Survivor letter for a given step count, using the exact same
 * elimination loop as `computeFlames` (including JS modulo semantics,
 * so total = 0 reproduces the identical trace).
 * @param {number} total
 * @returns {string}
 */
export function survivorForCount(total) {
  const remaining = [...FLAMES_LETTERS]
  let idx = 0
  while (remaining.length > 1) {
    idx = (idx + total - 1) % remaining.length
    remaining.splice(idx, 1)
    if (idx >= remaining.length) idx = 0
  }
  return remaining[0]
}

/**
 * Count how many step counts (from 1 up to the actual `total`, plus the
 * actual total itself when it is 0) would land on the same `result` letter,
 * and derive an estimated possibility percentage from that count.
 *
 * The percentage is the share of all plausible step counts (1..total) that
 * resolve to this exact result: `ways / max(1, total) * 100`. It is fully
 * derived from the elimination logic, never random.
 *
 * @param {number} total
 * @param {string} result
 * @returns {{ ways: number, counts: number[], percentage: number }}
 */
export function countPossibilities(total, result) {
  const counts = []
  const high = Math.max(1, total)
  for (let n = 1; n <= high; n++) {
    if (survivorForCount(n) === result) counts.push(n)
  }
  if (total <= 0 && !counts.includes(0) && survivorForCount(0) === result) {
    counts.unshift(0)
  }
  const ways = counts.length
  const percentage = Math.round((ways / Math.max(1, total)) * 100)
  return { ways, counts, percentage }
}

/**
 * Friendly phrase for each letter.
 * @param {string} letter
 * @returns {string}
 */
export function letterMeaning(letter) {
  return {
    F: 'Friends',
    L: 'Love',
    A: 'Affection',
    M: 'Marriage',
    E: 'Enemies',
    S: 'Siblings',
  }[letter]
}
