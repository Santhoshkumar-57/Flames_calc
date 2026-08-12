import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'

// jsdom lacks these animation/screen APIs
if (typeof window !== 'undefined') {
  window.HTMLElement.prototype.scrollIntoView = () => {}
  window.HTMLElement.prototype.scrollTo = () => {}
  window.matchMedia =
    window.matchMedia ||
    ((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }))
  if (!window.ResizeObserver) {
    window.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
  }
  if (!window.IntersectionObserver) {
    window.IntersectionObserver = class {
      constructor(cb) {
        this.cb = cb
      }
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return []
      }
    }
  }
  if (!('scrollTo' in window)) window.scrollTo = () => {}
}

// Node 26 ships an experimental global `localStorage` that is unavailable
// unless `--localstorage-file` is provided, and it shadows jsdom's storage.
// Install a simple in-memory implementation so hooks/tests can persist state.
class MemoryStorage {
  constructor() {
    this.store = new Map()
  }
  getItem(key) {
    return this.store.has(key) ? this.store.get(key) : null
  }
  setItem(key, value) {
    this.store.set(key, String(value))
  }
  removeItem(key) {
    this.store.delete(key)
  }
  clear() {
    this.store.clear()
  }
  key(i) {
    return [...this.store.keys()][i] ?? null
  }
  get length() {
    return this.store.size
  }
}
const memoryStorage = new MemoryStorage()
try {
  Object.defineProperty(window, 'localStorage', { value: memoryStorage, configurable: true })
} catch {
  /* ignore */
}
try {
  Object.defineProperty(globalThis, 'localStorage', { value: memoryStorage, configurable: true })
} catch {
  /* ignore */
}

afterEach(() => {
  cleanup()
  window.localStorage?.clear()
})
