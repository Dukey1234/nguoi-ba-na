import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { A, BOOKS } from '../data/content'

const src = (b, i) => A(`books/${b.id}/${b.prefix || ''}${String(i).padStart(2, '0')}.${b.ext || 'webp'}`)

export default function Flipbook({ bookId, toc = [], labels, download }) {
  const b = BOOKS[bookId]
  const wrap = useRef(null)
  const [wide, setWide] = useState(typeof window !== 'undefined' && window.innerWidth >= 900)
  const [zoom, setZoom] = useState(1)
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState('next')
  const [full, setFull] = useState(false)

  useEffect(() => { const f = () => setWide(window.innerWidth >= 900); window.addEventListener('resize', f); return () => window.removeEventListener('resize', f) }, [])
  useEffect(() => { const f = () => setFull(!!document.fullscreenElement); document.addEventListener('fullscreenchange', f); return () => document.removeEventListener('fullscreenchange', f) }, [])

  // "views": each view is a list of page numbers shown together
  const views = useMemo(() => {
    const n = b.pages
    if (b.kind === 'spread' || !wide) return Array.from({ length: n }, (_, i) => [i])
    const v = [[0]]
    for (let i = 1; i < n; i += 2) v.push(i + 1 < n ? [i, i + 1] : [i])
    return v
  }, [b, wide])
  const viewOf = useCallback((p) => views.findIndex((v) => v.includes(p)), [views])
  const cur = Math.min(idx, views.length - 1)
  const go = useCallback((i) => { i = Math.max(0, Math.min(views.length - 1, i)); setDir(i >= cur ? 'next' : 'prev'); setIdx(i); setZoom(1) }, [views, cur])
  const goPage = (p) => go(viewOf(p))

  // keep position when layout switches
  const lastPage = useRef(0); lastPage.current = views[cur]?.[0] ?? 0
  useEffect(() => { setIdx(viewOf(lastPage.current)) }, [views.length]) // eslint-disable-line

  useEffect(() => {
    const k = (e) => { if (['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)) return
      if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1) }
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k)
  }, [cur, go])

  // preload neighbours
  useEffect(() => { [cur - 1, cur + 1, cur + 2].forEach((j) => views[j]?.forEach((p) => { const im = new Image(); im.src = src(b, p) })) }, [cur, views, b])

  const touch = useRef(null)
  const label = (p) => (labels ? labels[p] : `Trang ${p + 1}`)
  const shown = views[cur] || [0]
  const title = shown.length === 2 ? `${label(shown[0])} – ${label(shown[1])}` : label(shown[0])
  const toggleFull = () => (document.fullscreenElement ? document.exitFullscreen() : wrap.current?.requestFullscreen?.())

  return (
    <div ref={wrap} className={'rounded-2xl border border-[#ecdcc0] bg-paper2 ' + (full ? 'flex flex-col p-3 bg-[#2b2118]' : 'p-2 sm:p-4')}>
      <div className="flex flex-wrap items-center gap-2 mb-3 text-sm">
        <button className="btn ghost" onClick={() => go(cur - 1)} disabled={cur === 0} aria-label="Trang trước">‹ Trước</button>
        <button className="btn" onClick={() => go(cur + 1)} disabled={cur === views.length - 1} aria-label="Trang sau">Sau ›</button>
        <label className="flex items-center gap-1">
          <span className={full ? 'text-white' : ''}>Đến:</span>
          <select className="rounded-lg border border-[#d9c7a3] bg-white px-2 py-1" value={shown[0]} onChange={(e) => goPage(+e.target.value)}>
            {Array.from({ length: b.pages }, (_, i) => <option key={i} value={i}>{label(i)}</option>)}
          </select>
        </label>
        <div className="flex items-center gap-1 ml-auto">
          <button className="btn ghost !px-3" onClick={() => setZoom((z) => Math.max(1, +(z - 0.5).toFixed(1)))} aria-label="Thu nhỏ">−</button>
          <span className={'w-12 text-center ' + (full ? 'text-white' : '')}>{Math.round(zoom * 100)}%</span>
          <button className="btn ghost !px-3" onClick={() => setZoom((z) => Math.min(4, +(z + 0.5).toFixed(1)))} aria-label="Phóng to">+</button>
          <button className="btn green !px-3" onClick={toggleFull} aria-label="Toàn màn hình">{full ? '⤡ Thoát' : '⤢ Toàn màn hình'}</button>
          {download && <a className="btn !px-3" href={A(download.href)} download>⬇ {download.label}</a>}
        </div>
      </div>

      <div className={'overflow-auto rounded-xl bg-[#efe3c8] ' + (full ? 'flex-1' : '')} style={{ maxHeight: full ? 'none' : '78vh' }}
        onTouchStart={(e) => (touch.current = zoom === 1 ? e.touches[0].clientX : null)}
        onTouchEnd={(e) => { if (touch.current == null) return; const dx = e.changedTouches[0].clientX - touch.current; if (Math.abs(dx) > 60) go(cur + (dx < 0 ? 1 : -1)); touch.current = null }}>
        <div key={cur + '-' + wide} className={'mx-auto flex justify-center gap-0 ' + (dir === 'next' ? 'turn-next' : 'turn-prev')} style={{ width: `${zoom * 100}%`, maxWidth: zoom === 1 ? (full ? '100%' : 1100) : 'none' }}>
          {shown.map((p) => (
            <img key={p} src={src(b, p)} alt={`${b.title} – ${label(p)}`} loading="lazy" decoding="async" draggable={false}
              className="block h-auto select-none shadow-lg bg-white" style={{ width: `${100 / shown.length}%`, aspectRatio: b.ratio }} />
          ))}
        </div>
      </div>

      <p className={'mt-2 text-center text-sm ' + (full ? 'text-white' : 'text-ink/70')}>{title} · {cur + 1}/{views.length} · phím ← → để lật trang · vuốt ngang trên điện thoại</p>

      {toc.length > 0 && (
        <details className="mt-3 card p-3" open>
          <summary className="cursor-pointer font-semibold text-forest">Mục lục – nhảy thẳng tới từng bài</summary>
          <div className="mt-2 grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
            {toc.map((t) => (
              <button key={t.n} onClick={() => goPage(t.page - 1)} className="text-left rounded-lg px-2 py-1 hover:bg-blush/60">
                <span className="inline-block w-7 font-bold text-earth">{t.n}.</span>{t.title} <span className="text-ink/50">· tr.{t.page}</span>
              </button>))}
          </div>
        </details>
      )}
    </div>
  )
}
