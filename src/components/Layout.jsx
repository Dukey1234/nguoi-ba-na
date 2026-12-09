import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { A, CREDITS } from '../data/content'

const NAV = [['/', 'Trang chủ'], ['/sach', 'Sách điện tử'], ['/chuong/ngon-ngu-ten-goi', '9 chương'], ['/van-hoa', 'Văn hóa – Nghệ thuật'], ['/quiz', 'Trắc nghiệm']]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => { setOpen(false); window.scrollTo(0, 0) }, [loc.pathname])
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur border-b border-[#ecdcc0]">
        <div className="mx-auto max-w-6xl flex items-center justify-between px-4 py-2">
          <Link to="/" className="flex items-center gap-2 font-serif text-xl font-bold text-earth"><img src={A('art/may-nang.webp')} alt="" className="h-9 w-12 object-contain" />Người Ba Na</Link>
          <button className="md:hidden btn ghost !px-3" onClick={() => setOpen(!open)} aria-label="Mở menu">☰</button>
          <nav className={(open ? 'flex' : 'hidden') + ' md:flex absolute md:static top-full left-0 right-0 flex-col md:flex-row gap-1 bg-paper md:bg-transparent p-3 md:p-0 border-b md:border-0 border-[#ecdcc0]'}>
            {NAV.map(([to, t]) => <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => 'rounded-full px-3 py-1.5 text-sm font-medium ' + (isActive ? 'bg-earth text-white' : 'hover:bg-blush/60')}>{t}</NavLink>)}
          </nav>
        </div>
      </header>
      <main className="flex-1"><Outlet /></main>
      <footer className="mt-16 bg-[#3a2c1e] text-[#f3e8d2]">
        <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-serif text-2xl text-sun">Người Ba Na</h3>
            <p className="mt-2 text-sm text-[#e0d2b5]">Không gian văn hóa & Ấn phẩm điện tử đa tương tác — Dự án Khoa học Kỹ thuật. Góp phần bảo tồn và lan tỏa văn hóa dân tộc đến hết 54 dân tộc Việt Nam.</p>
          </div>
          <div className="space-y-3 text-sm">
            <h4 className="font-semibold text-sun">Ghi nhận tác giả & nghệ nhân</h4>
            {CREDITS.map(([t, d]) => <p key={t}><b className="text-white">{t}.</b> {d}</p>)}
          </div>
        </div>
      </footer>
    </div>
  )
}
