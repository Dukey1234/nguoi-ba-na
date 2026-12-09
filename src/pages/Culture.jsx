import { Link } from 'react-router-dom'
import { A } from '../data/content'
import { Crumb, Page, Prose } from '../components/ui'

const SUB = [
  ['/van-hoa/le-hoi', 'Lễ hội', 'art/le-hoi.webp', 'Lễ tạ ơn cha mẹ, đâm trâu, bỏ mả, tạ ơn thần lúa, cầu an...'],
  ['/van-hoa/nhac-cu', 'Nhạc cụ truyền thống', 'art/cong-chieng.webp', "Tù và, trống nhỏ, đàn T'rưng, K'lông pút, cồng chiêng + video."],
  ['/van-hoa/dan-ca', 'Các bài hát dân ca', 'art/xoang-cay.webp', '3 cuốn sách điện tử Dân ca Bahnar: Tiếng Ba Na, Việt, Anh.'],
  ['/van-hoa/truyen-co', 'Truyện cổ', 'art/gia-lang.webp', 'Chuyện nàng Yăk và Con ma ăn cắp – bản song ngữ lật trang.'],
]
export function CultureHub() {
  return (<><Crumb items={[['/', 'Trang chủ'], [null, '07. Văn hóa – Nghệ thuật']]} />
    <Page eyebrow="Chương 07" title="Văn hóa – Nghệ thuật" img="art/trung.webp">
      <Prose><p>Người Ba Na có rất nhiều lễ hội trong năm. Họ thích hát múa, tấu chiêng cồng, chơi đàn. Hãy chọn một mục bên dưới để khám phá.</p></Prose>
      <div className="mt-6 grid sm:grid-cols-2 gap-5">
        {SUB.map(([to, t, img, d]) => (<Link key={to} to={to} className="card overflow-hidden flex hover:-translate-y-1 transition">
          <img src={A(img)} alt="" loading="lazy" className="w-32 object-cover bg-paper2" /><div className="p-4"><h2 className="text-xl font-bold text-earth">{t}</h2><p className="text-ink/75">{d}</p></div></Link>))}
      </div></Page></>)
}

export function Festivals() {
  const L = [['Lễ tạ ơn cha mẹ'], ['Lễ đâm trâu'], ['Lễ bỏ mả'], ['Lễ tạ ơn thần lúa'], ['Lễ hội cầu an']]
  return (<><Crumb items={[['/', 'Trang chủ'], ['/van-hoa', 'Văn hóa – Nghệ thuật'], [null, 'Lễ hội']]} />
    <Page eyebrow="Văn hóa – Nghệ thuật" title="Lễ hội" img="art/le-hoi.webp">
      <Prose><p>Người Ba Na có rất nhiều lễ hội trong năm như: lễ tạ ơn cha mẹ, lễ đâm trâu, lễ bỏ mả, lễ tạ ơn thần lúa, lễ hội cầu an... Những lễ hội không chỉ là dịp để đồng bào tạ ơn trời đất cho vụ mùa bội thu mà còn là dịp vui chơi, đánh cồng chiêng, uống rượu cần...</p></Prose>
      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_380px] items-start">
        <div className="grid sm:grid-cols-2 gap-3">{L.map(([t], i) => <div key={t} className="card p-4 flex items-center gap-3"><span className="rounded-full bg-blush text-earth font-bold w-9 h-9 flex items-center justify-center">{i + 1}</span><b>{t}</b></div>)}</div>
        <img src={A('art/le-hoi.webp')} alt="Cảnh lễ hội" className="card w-full" loading="lazy" /></div></Page></>)
}
