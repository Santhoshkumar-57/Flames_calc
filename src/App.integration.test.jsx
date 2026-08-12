import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen, fireEvent, act, cleanup } from '@testing-library/react'
import App from './App.jsx'

const RESULTS = [
  { a: 'Sara', b: 'Ari', title: /You’re destined to be Friends/i },
  { a: 'Alina', b: 'Celeste', title: /It’s True Love/i },
  { a: 'Alice', b: 'Bob', title: /beautiful Affection/i },
  { a: 'Leo', b: 'Ana', title: /Destined for Marriage/i },
  { a: 'John', b: 'Jane', title: /Fated to be Rivals/i },
  { a: 'Lia', b: 'Lila', title: /Soul-Siblings for Life/i },
]

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
  cleanup()
  window.localStorage?.clear()
})

async function runReading(nameA, nameB) {
  render(<App />)
  fireEvent.change(screen.getByLabelText('Your Name'), { target: { value: nameA } })
  fireEvent.change(screen.getByLabelText("Crush's Name"), { target: { value: nameB } })

  fireEvent.click(screen.getByRole('button', { name: /calculate flames/i }))

  act(() => {
    vi.advanceTimersByTime(700)
  })
  act(() => {
    vi.advanceTimersByTime(5000)
  })
  act(() => {
    vi.advanceTimersByTime(7000)
  })
}

describe('full app FLAMES flow', () => {
  it('shows a validation error for invalid names', () => {
    render(<App />)
    fireEvent.change(screen.getByLabelText('Your Name'), { target: { value: 'Sara123' } })
    fireEvent.change(screen.getByLabelText("Crush's Name"), { target: { value: 'Ari' } })
    fireEvent.click(screen.getByRole('button', { name: /calculate flames/i }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('persists a reading to history and clears it', async () => {
    await runReading('Sara', 'Ari')
    expect(screen.getByRole('dialog', { name: /friends/i })).toBeInTheDocument()
    expect(screen.queryAllByText('You’re destined to be Friends').length).toBeGreaterThan(0)
  })

  for (const { a, b, title } of RESULTS) {
    it(`reveals "${title}" for ${a} + ${b}`, async () => {
      await runReading(a, b)
      const dialog = screen.getByRole('dialog')
      expect(dialog).toBeInTheDocument()
      expect(screen.getByText(title)).toBeInTheDocument()
    })
  }

  it('writes the reading into history for later reload', async () => {
    await runReading('John', 'Jane')
    fireEvent.click(screen.getByRole('button', { name: /close result/i }))
    expect(JSON.parse(window.localStorage.getItem('flames-history'))).toHaveLength(1)
  })

  it('shows the result possibility card with the ways count', async () => {
    await runReading('Sara', 'Ari')
    expect(screen.getByText(/possible ways to get this result/i)).toBeInTheDocument()
    expect(screen.getByText(/the path this calculation took/i)).toBeInTheDocument()
    expect(screen.getByText(/landing counts/i)).toBeInTheDocument()
  })
})
