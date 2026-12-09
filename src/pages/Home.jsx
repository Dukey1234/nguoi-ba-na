import { Link } from 'react-router-dom'
import { A, INTRO, CHAPTERS } from '../data/content'

export default function Home() {
  return (
    <div>
      <section className="wash relative overflow-hidden">
        <img src={A('art/mat-troi.webp')} alt="" className="absolute -top-10 -right-10 w-48 opacity-70 pointer-events-none" />
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-16 grid md:grid-cols-2 gap-8 items-center">
          <div className="fade-up">
            <p className="text-sm font-semibold uppercase tracking-wider text-forest">Dự án Khoa học Kỹ thuật</p>
            <h1 className="mt-2 text-5xl sm:text-6xl font-bold text-earth">Người Ba Na</h1>
            <p className="mt-3 text-lg text-ink/80">Không gian văn hóa & Ấn phẩm điện tử đa tương tác</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="btn" to="/sach">📖 Đọc sách điện tử</Link>
              <Link className="btn green" to="/van-hoa/nhac-cu/dan-trung">🎵 Video Đàn T'rưng</Link>
              <Link className="btn ghost" to="/quiz">Chơi trắc nghiệm</Link>
            </div>
          </div>
          <img src={A('art/hero-xoang.webp')} alt="Các cô gái Ba Na múa xoang dưới tán cây" className="w-full max-h-[420px] object-contain" />
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10">
        <h2 className="text-3xl font-bold text-forest mb-4">Lời giới thiệu</h2>
        <div className="card p-6 sm:p-8 space-y-4 text-[1.05rem] border-l-8 border-l-earth">
          {INTRO.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-6">
        <h2 className="text-3xl font-bold text-forest mb-1">Mục lục 9 chương</h2>
        <p className="text-ink/70 mb-5">Chọn một chương để bắt đầu khám phá.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CHAPTERS.map((c) => (
            <Link key={c.n} to={c.to || `/chuong/${c.slug}`} className="card group overflow-hidden flex hover:-translate-y-1 transition">
              <div className="w-28 shrink-0 bg-paper2 flex items-center justify-center"><img src={A(c.img)} alt="" loading="lazy" className="h-full w-full object-cover" /></div>
              <div className="p-4">
                <span className={'inline-block rounded-full bg-blush px-2.5 text-sm font-bold ' + (c.color === 'forest' ? 'text-forest' : 'text-earth')}>{String(c.n).padStart(2, '0')}</span>
                <h3 className="mt-1 text-lg font-semibold group-hover:text-earth">{c.title}</h3>
              </div>
            </Link>))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 grid gap-5 md:grid-cols-3">
        {[['📖', 'Thư viện sách điện tử', 'Cuốn ấn phẩm chính dạng lật trang, có nút tải PDF khổ dọc A4.', '/sach'],
          ['🎶', 'Các bài hát dân ca', '3 cuốn dân ca Bahnar: Tiếng Ba Na, Tiếng Việt, Tiếng Anh.', '/van-hoa/dan-ca'],
          ['📚', 'Truyện cổ', 'Chuyện nàng Yăk và Con ma ăn cắp – bản song ngữ.', '/van-hoa/truyen-co']].map(([i, t, d, to]) => (
          <Link key={t} to={to} className="card p-5 hover:-translate-y-1 transition"><div className="text-3xl">{i}</div><h3 className="mt-2 text-xl font-semibold text-earth">{t}</h3><p className="text-ink/75">{d}</p></Link>))}
        <Link to="/van-hoa/nhac-cu/dan-trung" className="md:col-span-3 card overflow-hidden grid md:grid-cols-[220px_1fr] items-center bg-[#fff6dc]">
          <img src={A('art/trung.webp')} alt="Đàn T'rưng" className="h-44 w-full object-contain py-2" />
          <div className="p-5"><h3 className="text-2xl font-semibold text-earth">Đàn T'rưng</h3><p>Trọn bộ 5 video: giới thiệu, sự tích, hòa tấu và độc tấu. Bấm để xem.</p></div>
        </Link>
      </section>
    </div>
  )
}
