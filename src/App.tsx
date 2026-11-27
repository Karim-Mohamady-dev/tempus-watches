import { useEffect, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import {
  Check,
  Clock,
  MagnifyingGlass,
  Minus,
  Moon,
  Plus,
  ShoppingBag,
  Sparkle,
  Sun,
  Trash,
  Watch,
  X,
} from '@phosphor-icons/react'
import { detectLang, useDict } from './i18n.ts'
import type { Lang } from './i18n.ts'

type Daypart = 'dawn' | 'morning' | 'dusk' | 'night'
type CartItem = { id: string; qty: number }
type WatchDef = { id: string; price: number; strap: string; dial: string; caseColor: string; accent: string }

const WATCHES: WatchDef[] = [
  { id: 'meridian', price: 489, strap: '#7A4A2B', dial: '#1E4A7A', caseColor: '#C9A86A', accent: '#E8C97A' },
  { id: 'aurora', price: 349, strap: '#D9A0A0', dial: '#F2C9B8', caseColor: '#D9B48A', accent: '#B4552D' },
  { id: 'nocturne', price: 690, strap: '#1F1F24', dial: '#16213E', caseColor: '#8A8F9E', accent: '#7FB3E8' },
  { id: 'solstice', price: 429, strap: '#B07A3A', dial: '#D98E2B', caseColor: '#C9A86A', accent: '#FFF3D6' },
  { id: 'heritage', price: 890, strap: '#6B3A1F', dial: '#F5ECD7', caseColor: '#B08D3E', accent: '#3B2314' },
  { id: 'dune', price: 189, strap: '#C2A878', dial: '#E3D0A8', caseColor: '#A88F5F', accent: '#7A5A2B' },
]

const PALETTES: Record<Daypart, Record<string, string>> = {
  dawn: { bg: '#FBE3D3', surface: '#FFF6EE', card: '#FFF9F3', ink: '#3B2314', muted: '#8A5A3B', accent: '#B4552D', accentInk: '#FFFFFF', border: '#EBC9B0', chip: '#F3D3BC' },
  morning: { bg: '#F7F0E3', surface: '#FFFBF2', card: '#FFFDF7', ink: '#2E2118', muted: '#7A6A58', accent: '#8C5A2B', accentInk: '#FFFFFF', border: '#E3D5BC', chip: '#EFE3CC' },
  dusk: { bg: '#F6C87A', surface: '#FFF1D6', card: '#FFFAEC', ink: '#3A2410', muted: '#8A5A2E', accent: '#9A4A12', accentInk: '#FFFFFF', border: '#E8B86A', chip: '#F2D49A' },
  night: { bg: '#1B2340', surface: '#232B4D', card: '#2A3358', ink: '#F5EAD9', muted: '#A8B0C8', accent: '#D9A441', accentInk: '#1B2340', border: '#3A456E', chip: '#333D63' },
}

function daypartFor(minutes: number): Daypart {
  const h = minutes / 60
  if (h >= 5 && h < 8) return 'dawn'
  if (h >= 8 && h < 16) return 'morning'
  if (h >= 16 && h < 19) return 'dusk'
  return 'night'
}

function loadTime(): number {
  try {
    const v = Number(localStorage.getItem('tempus-watches-time'))
    if (Number.isFinite(v) && v >= 0 && v <= 1439) return v
  } catch { /* ignore */ }
  return 360
}

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem('tempus-watches-cart')
    if (!raw) return []
    const parsed = JSON.parse(raw) as CartItem[]
    return Array.isArray(parsed) ? parsed.filter((i) => WATCHES.some((w) => w.id === i.id)) : []
  } catch { return [] }
}

function WatchFace({ strap, dial, caseColor, accent, minutes, size }: { strap: string; dial: string; caseColor: string; accent: string; minutes: number; size: number }) {
  const hourAngle = ((minutes / 60) % 12) * 30
  const minuteAngle = (minutes % 60) * 6
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30)
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 200 260" role="img">
      <rect x="82" y="2" width="36" height="72" rx="10" fill={strap} />
      <rect x="82" y="186" width="36" height="72" rx="10" fill={strap} />
      <rect x="86" y="18" width="28" height="4" rx="2" fill="#00000033" />
      <rect x="86" y="238" width="28" height="4" rx="2" fill="#00000033" />
      <rect x="86" y="34" width="28" height="3" rx="1.5" fill="#ffffff55" />
      <rect x="86" y="222" width="28" height="3" rx="1.5" fill="#ffffff55" />
      <circle cx="100" cy="130" r="64" fill={caseColor} />
      <circle cx="100" cy="130" r="56" fill={dial} />
      <circle cx="100" cy="130" r="56" fill="none" stroke="#ffffff44" strokeWidth="1.5" />
      {ticks.map((a) => {
        const rad = (a * Math.PI) / 180
        const x1 = 100 + Math.sin(rad) * 46
        const y1 = 130 - Math.cos(rad) * 46
        const x2 = 100 + Math.sin(rad) * 52
        const y2 = 130 - Math.cos(rad) * 52
        return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke={accent} strokeWidth={a % 90 === 0 ? 3 : 1.5} strokeLinecap="round" />
      })}
      <line x1="100" y1="130" x2="100" y2="98" stroke={accent} strokeWidth="5" strokeLinecap="round" transform={`rotate(${hourAngle} 100 130)`} />
      <line x1="100" y1="130" x2="100" y2="86" stroke={accent} strokeWidth="3" strokeLinecap="round" transform={`rotate(${minuteAngle} 100 130)`} />
      <line x1="100" y1="142" x2="100" y2="82" stroke="#E2574C" strokeWidth="1.5" strokeLinecap="round" transform={`rotate(${(minuteAngle + 18) % 360} 100 130)`} />
      <circle cx="100" cy="130" r="5" fill={accent} stroke={caseColor} strokeWidth="1.5" />
      <rect x="164" y="122" width="10" height="16" rx="3" fill={caseColor} />
    </svg>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const { t } = useDict(lang)
  const [minutes, setMinutes] = useState<number>(() => loadTime())
  const [cart, setCart] = useState<CartItem[]>(() => loadCart())
  const [query, setQuery] = useState('')
  const [cartOpen, setCartOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [placed, setPlaced] = useState<string | null>(null)
  const [addedId, setAddedId] = useState<string | null>(null)

  const daypart = daypartFor(minutes)
  const palette = PALETTES[daypart]
  const isNight = daypart === 'night'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try { localStorage.setItem('tempus-watches-lang', lang) } catch { /* ignore */ }
  }, [lang])

  useEffect(() => {
    try { localStorage.setItem('tempus-watches-time', String(minutes)) } catch { /* ignore */ }
  }, [minutes])

  useEffect(() => {
    try { localStorage.setItem('tempus-watches-cart', JSON.stringify(cart)) } catch { /* ignore */ }
  }, [cart])

  const formatTime = (m: number) => {
    const h24 = Math.floor(m / 60)
    const min = m % 60
    const period = h24 < 12 ? t('time.am') : t('time.pm')
    const h12 = h24 % 12 || 12
    return `${String(h12).padStart(2, '0')}:${String(min).padStart(2, '0')} ${period}`
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return WATCHES
    return WATCHES.filter((w) => `${t(`watches.items.${w.id}.name`)} ${t(`watches.items.${w.id}.desc`)} ${t(`watches.items.${w.id}.strap`)} ${t(`watches.items.${w.id}.dial`)}`.toLowerCase().includes(q))
  }, [query, t])

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)
  const subtotal = cart.reduce((s, i) => s + (WATCHES.find((w) => w.id === i.id)?.price ?? 0) * i.qty, 0)

  const addToCart = (id: string) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === id)
      return found ? prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)) : [...prev, { id, qty: 1 }]
    })
    setAddedId(id)
    window.setTimeout(() => setAddedId((cur) => (cur === id ? null : cur)), 1600)
  }
  const changeQty = (id: string, delta: number) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i)).filter((i) => i.qty > 0))
  }
  const removeItem = (id: string) => setCart((prev) => prev.filter((i) => i.id !== id))
  const checkout = () => {
    if (cart.length === 0) return
    setPlaced(`${t('cart.orderLabel')} #${1000 + Math.floor(Math.random() * 9000)}`)
    setCart([])
  }

  const vars = {
    '--bg': palette.bg, '--surface': palette.surface, '--card': palette.card,
    '--ink': palette.ink, '--muted': palette.muted, '--accent': palette.accent,
    '--accent-ink': palette.accentInk, '--border': palette.border, '--chip': palette.chip,
  } as CSSProperties

  const heroWatch = WATCHES[0]
  const jumpTo = (m: number) => setMinutes(m)

  return (
    <div style={{ ...vars, backgroundColor: 'var(--bg)', color: 'var(--ink)' }} className="min-h-screen transition-colors duration-700 ease-base">
      <div style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }} className="px-4 py-2 text-center text-xs font-bold tracking-wide transition-colors duration-700">
        {t('demo.banner')}
      </div>

      <header style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }} className="sticky top-0 z-40 border-b transition-colors duration-700">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-4 py-3">
          <a href="#home" className="flex items-center gap-2 font-display text-2xl font-black tracking-[0.18em]">
            <Watch size={26} weight="fill" style={{ color: 'var(--accent)' }} />
            {t('brand.name')}
          </a>
          <nav className="hidden items-center gap-5 text-sm font-semibold md:flex" aria-label={t('nav.home')}>
            <a href="#home" className="hover:opacity-70">{t('nav.home')}</a>
            <a href="#collection" className="hover:opacity-70">{t('nav.collection')}</a>
            <a href="#story" className="hover:opacity-70">{t('nav.story')}</a>
            <div className="relative">
              <button type="button" onClick={() => setMoreOpen((v) => !v)} aria-expanded={moreOpen} className="hover:opacity-70">{t('nav.more')}</button>
              {moreOpen && (
                <div style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }} className="absolute start-0 top-full z-50 mt-2 w-48 rounded-xl border p-2 shadow-lg">
                  <a href="#story" onClick={() => setMoreOpen(false)} className="block rounded-lg px-3 py-2 hover:opacity-70">{t('nav.menuCraft')}</a>
                  <a href="#story" onClick={() => setMoreOpen(false)} className="block rounded-lg px-3 py-2 hover:opacity-70">{t('nav.menuCare')}</a>
                  <a href="#footer" onClick={() => setMoreOpen(false)} className="block rounded-lg px-3 py-2 hover:opacity-70">{t('nav.menuContact')}</a>
                </div>
              )}
            </div>
          </nav>
          <div className="ms-auto flex items-center gap-2">
            <label style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }} className="hidden items-center gap-2 rounded-full border px-3 py-2 lg:flex">
              <MagnifyingGlass size={16} />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('nav.searchPlaceholder')} aria-label={t('nav.searchPlaceholder')} className="w-36 bg-transparent text-sm outline-none placeholder:opacity-60" />
            </label>
            <button type="button" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} style={{ borderColor: 'var(--border)' }} className="rounded-full border px-3 py-2 text-sm font-bold">{t('nav.lang')}</button>
            <button type="button" onClick={() => setCartOpen(true)} aria-label={t('nav.cart')} style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }} className="relative rounded-full border p-2.5">
              <ShoppingBag size={18} />
              {cartCount > 0 && <span style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }} className="absolute -top-1.5 -end-1.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold">{cartCount}</span>}
            </button>
            <a href="#collection" style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }} className="rounded-full px-4 py-2.5 text-sm font-bold transition-colors duration-700">{t('nav.shop')}</a>
          </div>
          <label style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }} className="flex w-full items-center gap-2 rounded-full border px-3 py-2 lg:hidden">
            <MagnifyingGlass size={16} />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('nav.searchPlaceholder')} aria-label={t('nav.searchPlaceholder')} className="w-full bg-transparent text-sm outline-none placeholder:opacity-60" />
          </label>
        </div>
      </header>

      <main id="home">
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-8 md:pt-16">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p style={{ color: 'var(--accent)' }} className="text-xs font-bold tracking-[0.22em] uppercase">{t('hero.eyebrow')}</p>
              <h1 className="mt-4 font-display text-6xl leading-[0.95] font-black md:text-7xl">
                {t('hero.titleA')}<br />{t('hero.titleB')}
              </h1>
              <p style={{ color: 'var(--muted)' }} className="mt-5 max-w-lg text-lg leading-relaxed">{t('hero.sub')}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#collection" style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }} className="rounded-full px-6 py-3 font-bold transition-colors duration-700">{t('hero.cta')}</a>
                <a href="#story" style={{ borderColor: 'var(--border)', backgroundColor: 'var(--card)' }} className="rounded-full border px-6 py-3 font-bold">{t('hero.secondary')}</a>
              </div>
              <p style={{ color: 'var(--muted)' }} className="mt-4 flex items-center gap-2 text-sm"><Clock size={16} />{t('hero.note')}</p>
            </div>
            <div style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }} className="relative flex flex-col items-center rounded-[2rem] border p-6 transition-colors duration-700">
              <div style={{ backgroundColor: 'var(--chip)' }} className="absolute top-5 rounded-full px-3 py-1 text-xs font-bold">{t('time.daypartLabel')}: {t(`time.${daypart}`)}</div>
              <div className="pt-8 transition-transform duration-500">
                <WatchFace strap={heroWatch.strap} dial={heroWatch.dial} caseColor={heroWatch.caseColor} accent={heroWatch.accent} minutes={minutes} size={190} />
              </div>
              <p className="text-center font-display text-xl font-bold">{t('watches.items.meridian.name')}</p>
              <p style={{ color: 'var(--muted)' }} className="text-sm">{t('watches.items.meridian.strap')} · {t('watches.items.meridian.dial')}</p>
              <p aria-label={t('hero.dialLabel')} className="mt-2 font-display text-3xl font-black tabular-nums">{formatTime(minutes)}</p>
            </div>
          </div>

          <div style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }} className="mt-10 rounded-3xl border p-5 transition-colors duration-700 md:p-6">
            <div className="flex flex-wrap items-center gap-4">
              <span style={{ backgroundColor: 'var(--chip)' }} className="flex h-12 w-12 items-center justify-center rounded-full">
                {isNight ? <Moon size={24} weight="fill" /> : <Sun size={24} weight="fill" />}
              </span>
              <div className="min-w-40">
                <p className="text-xs font-bold tracking-widest uppercase opacity-70">{t('time.label')}</p>
                <p className="font-display text-3xl font-black tabular-nums">{formatTime(minutes)}</p>
                <p style={{ color: 'var(--muted)' }} className="text-sm">{t(`time.${daypart}Text`)}</p>
              </div>
              <div className="ms-auto flex flex-wrap gap-2">
                <button type="button" onClick={() => jumpTo(360)} style={{ backgroundColor: daypart === 'dawn' ? 'var(--accent)' : 'var(--chip)', color: daypart === 'dawn' ? 'var(--accent-ink)' : 'var(--ink)' }} className="rounded-full px-3 py-1.5 text-xs font-bold">{t('time.jumpDawn')}</button>
                <button type="button" onClick={() => jumpTo(720)} style={{ backgroundColor: daypart === 'morning' ? 'var(--accent)' : 'var(--chip)', color: daypart === 'morning' ? 'var(--accent-ink)' : 'var(--ink)' }} className="rounded-full px-3 py-1.5 text-xs font-bold">{t('time.jumpMorning')}</button>
                <button type="button" onClick={() => jumpTo(1050)} style={{ backgroundColor: daypart === 'dusk' ? 'var(--accent)' : 'var(--chip)', color: daypart === 'dusk' ? 'var(--accent-ink)' : 'var(--ink)' }} className="rounded-full px-3 py-1.5 text-xs font-bold">{t('time.jumpDusk')}</button>
                <button type="button" onClick={() => jumpTo(1320)} style={{ backgroundColor: daypart === 'night' ? 'var(--accent)' : 'var(--chip)', color: daypart === 'night' ? 'var(--accent-ink)' : 'var(--ink)' }} className="rounded-full px-3 py-1.5 text-xs font-bold">{t('time.jumpNight')}</button>
              </div>
            </div>
            <input type="range" min={0} max={1439} step={15} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} aria-label={t('time.label')} style={{ accentColor: 'var(--accent)' }} className="mt-5 w-full cursor-pointer" />
            <div className="flex justify-between text-xs font-bold opacity-70"><span>12:00 {t('time.am')}</span><span>06:00 {t('time.am')}</span><span>12:00 {t('time.pm')}</span><span>06:00 {t('time.pm')}</span><span>12:00 {t('time.am')}</span></div>
            <p style={{ color: 'var(--muted)' }} className="mt-3 text-sm">{t('time.hint')}</p>
          </div>
        </section>

        <section id="collection" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10">
          <h2 className="font-display text-4xl font-black">{t('collection.title')}</h2>
          <p style={{ color: 'var(--muted)' }} className="mt-2 max-w-2xl">{t('collection.sub')}</p>
          {filtered.length === 0 ? (
            <div style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }} className="mt-8 rounded-3xl border p-8 text-center">
              <p className="font-display text-2xl font-bold">{t('collection.emptyTitle')}</p>
              <p style={{ color: 'var(--muted)' }} className="mt-2">{t('collection.emptyText')}</p>
              <button type="button" onClick={() => setQuery('')} style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }} className="mt-4 rounded-full px-5 py-2.5 font-bold">{t('collection.clearSearch')}</button>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((w) => (
                <article key={w.id} style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }} className="overflow-hidden rounded-3xl border transition-colors duration-700">
                  <div style={{ backgroundColor: 'var(--chip)' }} className="flex justify-center py-4 transition-colors duration-700">
                    <WatchFace strap={w.strap} dial={w.dial} caseColor={w.caseColor} accent={w.accent} minutes={minutes} size={130} />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-bold">{t(`watches.items.${w.id}.name`)}</h3>
                    <p style={{ color: 'var(--muted)' }} className="mt-1 text-sm leading-relaxed">{t(`watches.items.${w.id}.desc`)}</p>
                    <p className="mt-3 text-xs font-bold opacity-70">{t('collection.strap')}: {t(`watches.items.${w.id}.strap`)} · {t('collection.dial')}: {t(`watches.items.${w.id}.dial`)}</p>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div>
                        <p className="font-display text-2xl font-black">${w.price}</p>
                        <p style={{ color: 'var(--muted)' }} className="text-xs">{t('collection.demoPriceNote')}</p>
                      </div>
                      <button type="button" onClick={() => addToCart(w.id)} style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }} className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold">
                        {addedId === w.id ? <Check size={16} /> : <Plus size={16} />}
                        {addedId === w.id ? t('collection.added') : t('collection.add')}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section id="story" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-10">
          <h2 className="font-display text-4xl font-black">{t('story.title')}</h2>
          <p style={{ color: 'var(--muted)' }} className="mt-2 max-w-2xl">{t('story.sub')}</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {[
              { icon: <Sparkle size={24} />, title: t('story.craftTitle'), text: t('story.craftText') },
              { icon: <Sun size={24} />, title: t('story.timeTitle'), text: t('story.timeText') },
              { icon: <Clock size={24} />, title: t('story.heritageTitle'), text: t('story.heritageText') },
            ].map((f) => (
              <div key={f.title} style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }} className="rounded-3xl border p-6 transition-colors duration-700">
                <span style={{ color: 'var(--accent)' }}>{f.icon}</span>
                <h3 className="mt-3 font-display text-xl font-bold">{f.title}</h3>
                <p style={{ color: 'var(--muted)' }} className="mt-2 text-sm leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
          <div style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }} className="mt-6 grid grid-cols-3 gap-4 rounded-3xl border p-6 text-center transition-colors duration-700">
            <div><p className="font-display text-3xl font-black">{t('story.statYearsValue')}</p><p style={{ color: 'var(--muted)' }} className="text-xs font-bold">{t('story.statYearsLabel')}</p></div>
            <div><p className="font-display text-3xl font-black">{t('story.statWatchesValue')}</p><p style={{ color: 'var(--muted)' }} className="text-xs font-bold">{t('story.statWatchesLabel')}</p></div>
            <div><p className="font-display text-3xl font-black">{t('story.statGuaranteeValue')}</p><p style={{ color: 'var(--muted)' }} className="text-xs font-bold">{t('story.statGuaranteeLabel')}</p></div>
          </div>
        </section>
      </main>

      <footer id="footer" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }} className="mt-8 border-t transition-colors duration-700">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
          <div>
            <p className="flex items-center gap-2 font-display text-xl font-black tracking-[0.18em]"><Watch size={22} weight="fill" style={{ color: 'var(--accent)' }} />{t('brand.name')}</p>
            <p style={{ color: 'var(--muted)' }} className="mt-3 text-sm leading-relaxed">{t('footer.about')}</p>
          </div>
          <div>
            <p className="font-bold">{t('footer.shop')}</p>
            <p className="mt-3 text-sm"><a href="#collection" className="hover:opacity-70">{t('nav.collection')}</a></p>
            <p className="mt-2 text-sm"><a href="#story" className="hover:opacity-70">{t('footer.care')}</a></p>
            <p className="mt-2 text-sm"><a href="#story" className="hover:opacity-70">{t('footer.shipping')}</a></p>
          </div>
          <div>
            <p className="font-bold">{t('footer.help')}</p>
            <p className="mt-3 text-sm">{t('footer.contactLabel')}</p>
            <p style={{ color: 'var(--muted)' }} className="mt-3 text-sm">{t('footer.demo')}</p>
          </div>
        </div>
        <p style={{ borderColor: 'var(--border)' }} className="border-t px-4 py-4 text-center text-xs opacity-70">{t('footer.rights')}</p>
      </footer>

      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-label={t('cart.title')}>
          <button type="button" aria-label={t('cart.close')} onClick={() => setCartOpen(false)} className="absolute inset-0 bg-black/50" />
          <aside style={{ backgroundColor: 'var(--surface)', color: 'var(--ink)' }} className="relative flex h-full w-full max-w-md flex-col p-6 shadow-2xl transition-colors duration-700">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-black">{t('cart.title')}</h2>
              <button type="button" onClick={() => setCartOpen(false)} aria-label={t('cart.close')} style={{ borderColor: 'var(--border)' }} className="rounded-full border p-2"><X size={18} /></button>
            </div>
            {placed ? (
              <div className="mt-8 text-center">
                <span style={{ backgroundColor: 'var(--chip)' }} className="mx-auto flex h-14 w-14 items-center justify-center rounded-full"><Check size={28} /></span>
                <p className="mt-4 font-display text-2xl font-black">{t('cart.placedTitle')}</p>
                <p style={{ color: 'var(--muted)' }} className="mt-2 text-sm leading-relaxed">{t('cart.placedText')}</p>
                <p className="mt-4 font-bold">{placed}</p>
                <p style={{ color: 'var(--muted)' }} className="mt-1 text-sm">{t('cart.placedNote')}</p>
                <button type="button" onClick={() => { setPlaced(null); setCartOpen(false) }} style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }} className="mt-6 rounded-full px-6 py-3 font-bold">{t('cart.continue')}</button>
              </div>
            ) : cart.length === 0 ? (
              <div className="mt-10 text-center">
                <p className="font-display text-xl font-bold">{t('cart.emptyTitle')}</p>
                <p style={{ color: 'var(--muted)' }} className="mt-2 text-sm">{t('cart.emptyText')}</p>
                <button type="button" onClick={() => setCartOpen(false)} style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }} className="mt-6 rounded-full px-6 py-3 font-bold">{t('cart.browse')}</button>
              </div>
            ) : (
              <>
                <ul className="mt-6 flex-1 space-y-4 overflow-y-auto">
                  {cart.map((item) => {
                    const w = WATCHES.find((x) => x.id === item.id)!
                    return (
                      <li key={item.id} style={{ backgroundColor: 'var(--card)', borderColor: 'var(--border)' }} className="flex items-center gap-3 rounded-2xl border p-3">
                        <WatchFace strap={w.strap} dial={w.dial} caseColor={w.caseColor} accent={w.accent} minutes={minutes} size={44} />
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-bold">{t(`watches.items.${w.id}.name`)}</p>
                          <p style={{ color: 'var(--muted)' }} className="text-sm">${w.price}</p>
                          <div className="mt-2 flex items-center gap-2">
                            <button type="button" onClick={() => changeQty(item.id, -1)} aria-label={t('cart.quantity')} style={{ borderColor: 'var(--border)' }} className="rounded-full border p-1.5"><Minus size={14} /></button>
                            <span className="w-6 text-center font-bold tabular-nums">{item.qty}</span>
                            <button type="button" onClick={() => changeQty(item.id, 1)} aria-label={t('cart.quantity')} style={{ borderColor: 'var(--border)' }} className="rounded-full border p-1.5"><Plus size={14} /></button>
                          </div>
                        </div>
                        <button type="button" onClick={() => removeItem(item.id)} aria-label={t('cart.remove')} className="p-2 opacity-70 hover:opacity-100"><Trash size={18} /></button>
                      </li>
                    )
                  })}
                </ul>
                <div style={{ borderColor: 'var(--border)' }} className="mt-4 border-t pt-4">
                  <div className="flex justify-between font-bold"><span>{t('cart.subtotal')}</span><span>${subtotal}</span></div>
                  <p style={{ color: 'var(--muted)' }} className="mt-1 text-xs">{t('cart.demoNote')}</p>
                  <button type="button" onClick={checkout} style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }} className="mt-4 w-full rounded-full py-3 font-bold">{t('cart.checkout')}</button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  )
}
