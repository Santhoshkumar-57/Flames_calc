import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative z-10 mx-auto mt-20 max-w-6xl px-4 pb-10 sm:px-6">
      <div className="glass gradient-border rounded-3xl px-6 py-8 text-center">
        <p className="mx-auto flex max-w-xl items-center justify-center gap-1.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          Crafted with <Heart className="h-4 w-4 fill-rose-500 text-rose-500" aria-hidden="true" /> for
          entertainment only — the universe has final say. No data ever leaves your device.
        </p>
        <p className="mt-2 font-grotesk text-xs tracking-widest text-slate-400/70 dark:text-slate-500">
          F · L · A · M · E · S
        </p>
      </div>
    </footer>
  )
}
