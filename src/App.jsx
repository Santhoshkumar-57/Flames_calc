import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import Background from './components/layout/Background.jsx'
import Hero from './components/hero/Hero.jsx'
import CalculationAnimation from './components/animation/CalculationAnimation.jsx'
import ResultCard from './components/result/ResultCard.jsx'
import ResultPossibility from './components/result/ResultPossibility.jsx'
import ResultModal from './components/result/ResultModal.jsx'
import HistoryPanel from './components/history/HistoryPanel.jsx'
import ShareModal from './components/ui/ShareModal.jsx'
import FlamesLegend from './components/ui/FlamesLegend.jsx'
import { computeFlames, validateName } from './lib/flames.js'
import { RESULT_THEMES } from './data/resultContent.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import { useTheme } from './hooks/useTheme.js'
import { buildShareUrl, formatSummary, useCopy } from './hooks/useShare.js'

const RANDOM_NAMES = ['Aria', 'Elena', 'Noah', 'Leo', 'Mia', 'Zara', 'Rohan', 'Iris', 'Dante', 'Lena', 'Kai', 'Sana']
const HISTORY_KEY = 'flames-history'
const HISTORY_LIMIT = 20

const titleCase = (s) =>
  s
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')

const makeId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`

export default function App() {
  const { theme, toggle } = useTheme()
  const { copied, copyText } = useCopy()

  const [name1, setName1] = useState('')
  const [name2, setName2] = useState('')
  const [errors, setErrors] = useState({})
  const [autoFilled, setAutoFilled] = useState(false)
  const [phase, setPhase] = useState('idle') // idle | calculating | done
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [data, setData] = useState(null)
  const [calcId, setCalcId] = useState(0)

  const [modalOpen, setModalOpen] = useState(false)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [history, setHistory, resetHistory] = useLocalStorage(HISTORY_KEY, [])

  const pendingRef = useRef({ name1: '', name2: '' })
  const resultRef = useRef(null)

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  /* Restore names from ?name1= & ?name2= shared links */
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const a = params.get('name1')
      const b = params.get('name2')
      if (a && b) {
        setName1(a.slice(0, 25))
        setName2(b.slice(0, 25))
        setAutoFilled(true)
      }
    } catch {
      /* ignore */
    }
  }, [])

  const startCalculation = useCallback((n1, n2) => {
    const v1 = validateName(n1)
    const v2 = validateName(n2)
    if (!v1.ok || !v2.ok) {
      setErrors({ name1: v1.ok ? '' : v1.error, name2: v2.ok ? '' : v2.error })
      return
    }
    pendingRef.current = { name1: v1.value, name2: v2.value }
    const calcData = computeFlames(v1.value, v2.value)
    setErrors({})
    setResult(null)
    setData(calcData)
    setCalcId((n) => n + 1)
    setLoading(true)
    setModalOpen(false)
    window.setTimeout(() => {
      setLoading(false)
      setPhase('calculating')
    }, 650)
  }, [])

  const handleComplete = useCallback((resultKey, calcData) => {
    const { name1: a, name2: b } = pendingRef.current
    const display = { name1: titleCase(a), name2: titleCase(b) }
    const entry = {
      id: makeId(),
      ...display,
      resultKey,
      data: calcData,
      when: new Date().toLocaleString(),
    }
    const key = `${a.toLowerCase()}|${b.toLowerCase()}`
    setHistory((prev) => [
      entry,
      ...prev.filter((e) => `${e.name1.toLowerCase()}|${e.name2.toLowerCase()}` !== key),
    ].slice(0, HISTORY_LIMIT))

    setResult(entry)
    setData(calcData)
    setPhase('done')
    setModalOpen(true)
  }, [setHistory])

  /* Scroll to the result card once the reading lands */
  useEffect(() => {
    if (phase === 'done') {
      const t = window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 500)
      return () => clearTimeout(t)
    }
    return undefined
  }, [phase])

  const handleSwap = () => {
    setName1(name2)
    setName2(name1)
  }

  const handleShuffle = () => {
    const pool = [...RANDOM_NAMES]
    const i = (Math.random() * pool.length) | 0
    const a = pool.splice(i, 1)[0]
    const j = (Math.random() * pool.length) | 0
    const b = pool[j]
    setName1(a)
    setName2(b)
    setErrors({})
  }

  const handleRecalculate = () => {
    setResult(null)
    setData(null)
    setPhase('idle')
    setModalOpen(false)
    scrollToTop()
  }

  const handleHistorySelect = useCallback(
    (a, b) => {
      setHistoryOpen(false)
      setName1(a)
      setName2(b)
      setErrors({})
      startCalculation(a, b)
    },
    [startCalculation],
  )

  const handleDelete = useCallback(
    (id) => setHistory((prev) => prev.filter((e) => e.id !== id)),
    [setHistory],
  )

  const displayName1 = (name1 || '').trim()
  const displayName2 = (name2 || '').trim()
  const shareUrl = buildShareUrl(displayName1, displayName2)
  const shareSummary = formatSummary(
    titleCase(displayName1) || 'Someone',
    titleCase(displayName2) || 'Someone',
    result ? RESULT_THEMES[result.resultKey].label : '...',
  )

  const handleCopySummary = () => copyText(shareSummary)
  const handleCopyLink = () => copyText(shareUrl)

  return (
    <div className="relative min-h-screen overflow-x-hidden font-body">
      <Background />
      <Navbar
        theme={theme}
        onToggleTheme={toggle}
        onOpenHistory={() => setHistoryOpen(true)}
        hasHistory={history.length > 0}
      />

      <main>
        <Hero
          name1={name1}
          name2={name2}
          errors={errors}
          onName1Change={(v) => {
            setName1(v)
            setErrors((e) => ({ ...e, name1: '' }))
          }}
          onName2Change={(v) => {
            setName2(v)
            setErrors((e) => ({ ...e, name2: '' }))
          }}
          onSwap={handleSwap}
          onShuffle={handleShuffle}
          onSubmit={() => startCalculation(name1, name2)}
          loading={loading}
          canSubmit={!loading && phase !== 'calculating' && !!displayName1 && !!displayName2}
          autoFilled={autoFilled}
        />

        <AnimatePresence mode="wait">
        {phase === 'calculating' && data && (
          <CalculationAnimation key={calcId} data={data} name1={titleCase(pendingRef.current.name1)} name2={titleCase(pendingRef.current.name2)} onComplete={handleComplete} />
        )}
        </AnimatePresence>

        {phase === 'done' && result && (
          <div ref={resultRef}>
            <ResultCard
              result={result}
              onShare={() => setShareOpen(true)}
              onCopy={handleCopySummary}
              copied={copied}
              onRecalculate={handleRecalculate}
            />
            <ResultPossibility result={result} />
          </div>
        )}

        {(phase === 'idle' || phase === 'done') && <FlamesLegend />}
      </main>

      <Footer />

      <ResultModal
        open={modalOpen}
        result={result}
        onClose={() => setModalOpen(false)}
        onShare={() => setShareOpen(true)}
        onCopy={handleCopySummary}
        copied={copied}
        onRecalculate={handleRecalculate}
      />

      <HistoryPanel
        open={historyOpen}
        entries={history}
        onSelect={handleHistorySelect}
        onDelete={handleDelete}
        onClear={() => resetHistory()}
        onClose={() => setHistoryOpen(false)}
      />

      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        url={shareUrl}
        summary={shareSummary}
        copied={copied}
        onCopyLink={handleCopyLink}
        onCopySummary={handleCopySummary}
      />
    </div>
  )
}
