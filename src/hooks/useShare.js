import { useCallback, useState } from 'react'

export function useCopy() {
  const [copied, setCopied] = useState(false)

  const copyText = useCallback(async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
      } else {
        const el = document.createElement('textarea')
        el.value = text
        el.style.position = 'fixed'
        el.style.opacity = '0'
        document.body.appendChild(el)
        el.select()
        document.execCommand('copy')
        document.body.removeChild(el)
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
      return true
    } catch {
      return false
    }
  }, [])

  return { copied, copyText }
}

/**
 * Share via the native Web Share API when available.
 * @returns {{ canShare: boolean, share: (data: object) => Promise<boolean> }}
 */
export function useNativeShare() {
  const canShare = typeof navigator !== 'undefined' && !!navigator.share

  const share = useCallback(async (data) => {
    if (!navigator.share) return false
    try {
      await navigator.share(data)
      return true
    } catch {
      return false
    }
  }, [])

  return { canShare, share }
}

export function buildShareUrl(name1, name2) {
  if (typeof window === 'undefined') return ''
  const url = new URL(window.location.href)
  url.searchParams.set('name1', name1)
  url.searchParams.set('name2', name2)
  return url.toString()
}

export function formatSummary(name1, name2, resultLabel) {
  return `FLAMES result: ${name1} + ${name2} = ${resultLabel} 🔥\nFind your destiny at ${typeof window !== 'undefined' ? window.location.origin : ''}`
}
