import { Link } from 'react-router-dom'
import Flipbook from '../components/Flipbook'
import { Art, Crumb, FlipCard, Page, Prose, VideoCard } from '../components/ui'
import { A, INSTRUMENTS, OTHER_VIDEOS, TRUNG_VIDEOS, BOOKS } from '../data/content'
import toc from '../data/folk_toc.json'
import { useState } from 'react'

const C = (last, ...mid) => <Crumb items={[['/', 'Trang chủ'], ['/van-hoa', 'Văn hóa – Nghệ thuật'], ...mid, [null, last]]} />

export function Instruments() {
  return (<>{C('Nhạc cụ truyền thống')}
    <Page eyebrow="Văn hóa – Nghệ thuật" title="Nhạc cụ truyền thống" img="art/cong-chieng.webp">
      <Prose>
        <p>Người Ba Na thích hát múa, tấu chiêng cồng, chơi đàn. Nhạc cụ đặc trưng của người Ba Na: cồng, chiêng với kết cấu đa dạng; đàn t'rưng, ting ning, khinh khung, gôông, klông pút, kơni; kèn: tơ nốt, arơng, tơ tiếp...</p>
        <p>Từ xa xưa, người Ba Na chơi đàn vào các mùa lễ hội, mùa phát rẫy, lên nương trong năm. Các nhạc cụ không chỉ là công cụ giải trí mà dần trở thành những vật thiêng, trở thành hồn cốt trong các dịp lễ hội, sinh hoạt văn hóa của bà con.</p>
        <p className="text-ink/70">Bấm vào thẻ để lật.</p>
      </Prose>
      <div className="mt-5 grid grid-cols-2 lg:grid-cols-5 gap-4">
        {INSTRUMENTS.map((i) => (
          <div key={i.id}>
            <FlipCard big={260}
              front={<div className="h-full flex flex-col"><div className="flex-1 min-h-0 flex items-center justify-center p-3 bg-paper2"><img src={A(i.img)} alt={i.name} loading="lazy" className="max-h-full max-w-full object-contain" /></div><div className="p-2 text-center font-semibold text-earth">{i.name}</div></div>}
              back={<div><h3 className="font-bold text-earth">{i.name}</h3><p className="text-sm mt-1">{i.text}</p></div>} />
          </div>))}
      </div>

      <Link to="/van-hoa/nhac-cu/dan-trung" className="mt-8 card overflow-hidden grid md:grid-cols-[260px_1fr] items-center bg-[#fff6dc] hover:-translate-y-1 transition">
        <img src={A('art/trung.webp')} alt="" className="h-48 w-full object-contain py-3" />
        <div className="p-5"><h2 className="text-3xl font-bold text-earth">Đàn T'rưng</h2><p>Xem {TRUNG_VIDEOS.length} video →</p></div>
      </Link>

      <h2 className="mt-10 text-2xl font-bold text-forest">Video các nhạc cụ khác</h2>
      {OTHER_VIDEOS.map((g) => (<section key={g.group} className="mt-4"><h3 className="text-xl font-semibold text-earth mb-2">{g.group}</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{g.items.map((v) => <VideoCard key={v.id} v={v} />)}</div></section>))}
    </Page></>)
}

export function Trung() {
  return (<>{C("Đàn T'rưng", ['/van-hoa/nhac-cu', 'Nhạc cụ truyền thống'])}
    <Page eyebrow="Nhạc cụ truyền thống" title="Đàn T'rưng" img="art/trung.webp">
            <div className="mt-6 grid md:grid-cols-2 gap-5">{TRUNG_VIDEOS.map((v) => <VideoCard key={v.id} v={v} />)}</div>
    </Page></>)
}

export function FolkSongs() {
  const langs = [['folk-bahnar', 'Tiếng Ba Na'], ['folk-vi', 'Tiếng Việt'], ['folk-en', 'Tiếng Anh']]
  const [id, setId] = useState('folk-vi')
  const key = { 'folk-bahnar': 'bahnar', 'folk-vi': 'vi', 'folk-en': 'en' }[id]
  const maxPage = BOOKS[id].pages
  const list = toc[key].filter((t) => t.page <= maxPage)
  return (<>{C('Các bài hát dân ca')}
    <Page eyebrow="Văn hóa – Nghệ thuật" title="Các bài hát dân ca" img="art/xoang-cay.webp">
      <Prose><p>Dân ca Bahnar gồm ba cuốn: tiếng Ba Na, tiếng Việt, tiếng Anh. Chọn một bài trong mục lục để mở nhanh.</p></Prose>
      <div className="mt-5 flex flex-wrap gap-3" role="tablist">
        {langs.map(([k, t]) => <button key={k} role="tab" aria-selected={id === k} onClick={() => setId(k)} className={'btn ' + (id === k ? '' : 'ghost')}>📘 {t}</button>)}
      </div>
      <div className="mt-4"><Flipbook key={id} bookId={id} toc={list} /></div>
    </Page></>)
}

export function Tales() {
  const shelf = [
    ['Con ma ăn cắp', [['ghost-vi-en', 'Việt – Anh'], ['ghost-vi-bahnar', 'Việt – Ba Na']], 'art/hoc-nhom.webp'],
    ['Chuyện nàng Yăk', [['yak-vi-en', 'Việt – Anh'], ['yak-vi-bahnar', 'Việt – Ba Na']], 'art/cap-doi.webp'],
  ]
  const [id, setId] = useState('ghost-vi-en')
  return (<>{C('Truyện cổ')}
    <Page eyebrow="Văn hóa – Nghệ thuật" title="Truyện cổ" img="art/gia-lang.webp">
      <Prose><p>Theo lời kể của nghệ nhân A Biu, làng Plei Klêch.</p></Prose>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {shelf.map(([t, vs, img]) => (<div key={t} className="card p-4 flex gap-4 items-center"><img src={A(img)} alt="" className="w-24 h-24 object-cover rounded-xl" />
          <div><h2 className="font-serif text-xl font-bold text-earth">{t}</h2><div className="mt-2 flex flex-wrap gap-2">{vs.map(([k, l]) => <button key={k} onClick={() => setId(k)} className={'btn !py-1 ' + (id === k ? '' : 'ghost')}>{l}</button>)}</div></div></div>))}
      </div>
      <h2 className="mt-6 mb-2 text-xl font-bold text-forest">{BOOKS[id].title}</h2>
      <Flipbook key={id} bookId={id} />
    </Page></>)
}
