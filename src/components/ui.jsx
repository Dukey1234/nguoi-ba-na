import { useState } from 'react'
import { Link } from 'react-router-dom'
import { A } from '../data/content'

export const Page = ({ title, eyebrow, children, img }) => (
  <div className="wash">
    <div className="mx-auto max-w-6xl px-4 pt-10 pb-4 flex items-center gap-6">
      <div className="flex-1 fade-up">
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-wider text-forest">{eyebrow}</p>}
        <h1 className="text-3xl sm:text-5xl font-bold text-earth leading-tight">{title}</h1>
      </div>
      {img && <img src={A(img)} alt="" className="hidden sm:block h-36 object-contain" />}
    </div>
    <div className="mx-auto max-w-6xl px-4 pb-8">{children}</div>
  </div>
)

export const Crumb = ({ items }) => (
  <nav className="mx-auto max-w-6xl px-4 pt-4 text-sm text-ink/70" aria-label="breadcrumb">
    {items.map(([to, t], i) => <span key={t}>{i > 0 && ' › '}{to ? <Link className="hover:text-earth underline-offset-2 hover:underline" to={to}>{t}</Link> : <b>{t}</b>}</span>)}
  </nav>
)

export const FlipCard = ({ front, back, big }) => {
  const [on, setOn] = useState(false)
  return (
    <button className={'flip text-left w-full ' + (on ? 'on' : '')} onClick={() => setOn(!on)} aria-pressed={on} style={{ height: big || 260 }}>
      <div className="flip-inner h-full w-full">
        <div className="flip-face card overflow-hidden">{front}</div>
        <div className="flip-face flip-back card p-4 bg-blush/70 overflow-auto">{back}</div>
      </div>
    </button>
  )
}

export const VideoCard = ({ v }) => (
  <figure className="card overflow-hidden">
    <video controls preload="none" playsInline poster={A(v.poster)} className="w-full aspect-video bg-black">
      <source src={A(v.src)} type="video/mp4" />Trình duyệt của bạn không hỗ trợ video.
    </video>
    <figcaption className="p-3"><h3 className="font-semibold text-earth">{v.title}</h3><p className="text-sm text-ink/70">{v.desc}</p></figcaption>
  </figure>
)

export const Prose = ({ children }) => <div className="space-y-4 text-[1.02rem] max-w-3xl">{children}</div>
