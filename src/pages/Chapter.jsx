import { useState } from 'react'
import { Link, useParams, Navigate } from 'react-router-dom'
import { A, CHAPTERS, GROUPS, NAMES } from '../data/content'
import { Crumb, FlipCard, Page, Prose } from '../components/ui'

const Note = ({ children }) => <p className="text-sm rounded-lg bg-[#fff1c9] border border-sun/50 px-3 py-2">💡 {children}</p>
const Fig = ({ src, alt, cap }) => <figure className="card overflow-hidden"><img src={A(src)} alt={alt} loading="lazy" className="w-full object-cover max-h-[420px]" />{cap && <figcaption className="p-2 text-sm text-ink/70">{cap}</figcaption>}</figure>

function NameCards() {
  return (
    <div className="mt-6">
      <h3 className="text-2xl text-forest font-bold mb-2">Thẻ khám phá tên</h3>
      <p className="mb-3 text-ink/70">Bấm vào thẻ để lật. Nam mang tiền tố <b>A</b>, nữ mang tiền tố <b>Y</b>.</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {NAMES.map((n) => (
          <FlipCard key={n.n} big={150}
            front={<div className={'h-full flex flex-col items-center justify-center ' + (n.g === 'Nam' ? 'bg-[#e4f0d6]' : 'bg-blush/60')}><div className="text-2xl font-serif font-bold text-earth">{n.n}</div><div className="text-sm text-ink/60">Bấm để lật</div></div>}
            back={<div><b>{n.g}</b><p className="text-sm mt-1">{n.note}</p></div>} />))}
      </div>
    </div>
  )
}

function GroupMap() {
  const [sel, setSel] = useState(null)
  const R = 120
  return (
    <div className="mt-6 grid md:grid-cols-2 gap-6 items-center">
      <svg viewBox="-170 -170 340 340" className="w-full max-w-md mx-auto" role="img" aria-label="Sơ đồ 8 nhóm địa phương của người Ba Na">
        <circle r="150" fill="#FBF5E6" stroke="#ecdcc0" strokeWidth="2" />
        <circle r="46" fill="#C83E2B" /><text textAnchor="middle" y="-4" fill="#fff" fontSize="14" fontWeight="700">Người</text><text textAnchor="middle" y="14" fill="#fff" fontSize="14" fontWeight="700">Ba Na</text>
        {GROUPS.map((g, i) => {
          const a = (i / 8) * Math.PI * 2 - Math.PI / 2, x = Math.cos(a) * R, y = Math.sin(a) * R, on = sel === g
          return (<g key={g} onClick={() => setSel(g)} style={{ cursor: 'pointer' }} tabIndex={0} role="button" aria-label={'Nhóm ' + g} onKeyDown={(e) => e.key === 'Enter' && setSel(g)}>
            <line x1="0" y1="0" x2={x} y2={y} stroke="#5A8F3D" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx={x} cy={y} r={on ? 31 : 27} fill={on ? '#E8A838' : '#5A8F3D'} style={{ transition: '.2s' }} />
            <text x={x} y={y + 4} textAnchor="middle" fontSize="10.5" fill="#fff" fontWeight="700">{g}</text></g>)
        })}
      </svg>
      <div className="card p-5 min-h-40">
        {sel ? <><h3 className="text-2xl font-bold text-earth">Bahnar {sel}</h3><p className="mt-2">Một trong <b>8 nhóm địa phương</b> của người Ba Na (Bahnar). Các nhóm có tên gọi khác nhau theo nơi cư trú và phong tục tập quán từng vùng.</p></> :
          <p className="text-ink/70">👆 Bấm vào một nhóm trên sơ đồ để xem thông tin. Có 8 nhóm: {GROUPS.join(', ')}.</p>}
      </div>
    </div>
  )
}

const CONTENT = {
  'ngon-ngu-ten-goi': { eyebrow: 'Chương 01', sections: [
    ['Ngôn ngữ', ['Người Ba Na nói tiếng Ba Na, thuộc Ngữ chi Ba Na – một ngôn ngữ thuộc Ngữ hệ Nam Á (hay còn gọi là ngôn ngữ Môn-Khmer). Cùng với đó, Ngữ chi Ba Na và Ngữ chi Việt-Mường được xếp vào nhóm ngôn ngữ Môn-Khmer.']],
    ['Tên gọi', ['Người Ba Na có nhiều tên gọi khác nhau theo nơi cư trú hay phong tục tập quán từng vùng. Tên của người Ba Na không có họ kèm theo, nhưng có từ chỉ định giới tính: nam là A, nữ là Y (ví dụ: A Nhong, Y Hên).', 'Tên của người Ba Na thường được chọn là từ không có nghĩa. Chỉ một vài trường hợp cái tên có nghĩa, ví dụ như tên các nhân vật trong các câu chuyện cổ và sử thi Ba Na.']]], img: 'art/hoc-nhom.webp', extra: <NameCards /> },
  'dia-ban-cu-tru': { eyebrow: 'Chương 02', sections: [
    ['Địa bàn cư trú', ['Dân tộc Ba Na là một trong những cộng đồng dân tộc thiểu số có quá trình lịch sử sinh sống và phát triển lâu đời ở khu vực miền núi tỉnh Quảng Ngãi – vùng đất đầy nắng và gió cùng đất đỏ bazan bạt ngàn.']],
    ['Các nhóm địa phương người Ba Na', ['Người Ba Na (Bahnar) gồm 8 nhóm địa phương. Hãy khám phá sơ đồ tương tác bên dưới.']]], img: 'art/ruong-bac-thang.webp', extra: <GroupMap /> },
  'to-chuc-cong-dong': { eyebrow: 'Chương 03', sections: [
    ['Tinh thần bình đẳng và đoàn kết', ['Người Ba Na có sự đối xử bình đẳng giữa nam và nữ, không phân biệt giữa con riêng và con chung, con đẻ và con nuôi, con của mình và con của anh em họ. Quan hệ làng bản khá đoàn kết.']],
    ['Nhà Rông', ['Ở mỗi làng người Ba Na có một nhà Rông to, đẹp ở giữa làng. Đây là nơi các già làng họp bàn việc công, nơi dân làng hội họp, nơi trai chưa vợ và góa vợ ngủ đêm, nơi tiến hành các nghi lễ phong tục của cộng đồng và cũng là nơi tiếp khách lạ vào làng...']],
    ['Nhà sàn', ['Nhà ở của người Ba Na thuộc loại hình nhà sàn, nhà cửa thường quây quần bên nhau để mọi người gắn bó, giúp đỡ nhau.']]], img: 'art/gia-lang.webp' },
  'kinh-te': { eyebrow: 'Chương 04', sections: [
    ['Đánh bắt cá, chăn nuôi, săn bắn, hái lượm', ['Đánh bắt cá là công việc hàng ngày của người dân Ba Na. Họ chăn nuôi gia súc, gia cầm, săn bắn, hái lượm...']],
    ['Lò rèn và đồ gốm', ['Hầu như mỗi làng người Ba Na đều có lò rèn. Một số nơi biết làm đồ gốm đơn giản.']],
    ['Trao đổi hàng hóa', ['Việc mua bán theo nguyên tắc hàng đổi hàng, xác định giá trị bằng gà, rìu, gùi thóc, lợn hay nồi đồng, ché, chiêng, cồng, trâu, v.v...']],
    ['Dệt vải và đan lát', ['Phụ nữ dệt vải, đàn ông đan chiếu, lưới, các loại gùi, giỏ...']]], img: 'art/det-vai.webp', img2: 'art/thuyen.webp' },
  'kien-truc': { eyebrow: 'Chương 05', sections: [
    ['Nhà Rông', ['Nhà Rông là công trình to, đẹp nằm giữa làng, với mái cao vút – biểu tượng của buôn làng Ba Na và là trung tâm sinh hoạt cộng đồng (họp bàn việc làng, nghi lễ, tiếp khách).']],
    ['Nhà sàn truyền thống', ['Nhà ở của người Ba Na thuộc loại hình nhà sàn. Nhà cửa thường quây quần bên nhau để mọi người gắn bó, giúp đỡ nhau.']]], img: 'art/nha-rong.webp', img2: 'art/nha-san.webp', note: 'Phần mô tả kỹ thuật chi tiết của nhà Rông có thể được bổ sung thêm từ tư liệu thực địa của dự án.' },
  'hon-nhan-gia-dinh': { eyebrow: 'Chương 06', sections: [
    ['Hôn nhân một vợ một chồng', ['Đối với người Ba Na, hôn nhân một vợ một chồng từ lâu đã mang tính phổ biến và bền vững. Trong làng, vào thời điểm hiện tại, tất cả đều là các gia đình một vợ một chồng sinh sống cùng con cái. Dù do cha mẹ gả bán hay do họ tự tìm đến với nhau bởi tiếng gọi của tình yêu thì hầu như tất cả các cặp vợ chồng đều sống với nhau hạnh phúc đến đầu bạc, răng long.']],
    ['Ngoại hôn dòng họ – krung ktum', ['Là một dân tộc theo nguyên tắc ngoại hôn dòng họ nên phong tục của người Ba Na khuyến khích những đôi trai gái khác dòng họ kết hôn với nhau. Nếu xác định được rõ ràng hai người trong cùng một krung ktum (dòng họ) thì chuyện cưới xin khó xảy ra.']]], img: 'art/cap-doi.webp' },
  'trang-phuc': { eyebrow: 'Chương 08', sections: [
    ['Trang phục nam', ['Nam giới Ba Na mặc áo chui đầu, cổ xẻ. Đây là loại áo cộc tay, thân áo có đường trang trí sọc đỏ chạy ngang, gấu áo màu trắng. Nam mang khố hình chữ T theo lối quấn ngang dưới bụng, luồn qua háng rồi che một phần mông. Ngày rét, họ mang theo tấm choàng.', 'Ngày trước nam giới búi tóc giữa đỉnh đầu hoặc để xõa tóc. Nếu có mang khăn thì thường chít theo kiểu đầu rìu. Trong dịp lễ bỏ mả, họ thường búi tóc sau gáy và cắm một lông chim công. Nam cũng thường mang vòng tay bằng đồng.']],
    ['Trang phục nữ', ['Phụ nữ Ba Na mặc áo chủ yếu là loại chui đầu, ngắn thân và váy. Áo có thể cộc tay hay dài tay. Váy là loại váy hở, thường ngắn hơn váy của người Ê Đê, Gia Rai; ngày nay thì dài như nhau.']],
    ['Giữ gìn bản sắc', ['Dù cuộc sống ngày một phát triển, người Ba Na có nhiều lựa chọn để may, mặc các bộ trang phục. Tuy nhiên trong các dịp lễ hội, đồng bào Ba Na vẫn khoác trên mình những bộ trang phục truyền thống, để giữ gìn nét văn hóa và bản sắc của dân tộc mình.']]], img: 'art/trang-phuc.webp', img2: 'art/nam.webp', img3: 'art/nu.webp' },
  'am-thuc': { eyebrow: 'Chương 09', sections: [
    ['Ẩm thực đặc trưng', ['Bữa ăn của người Ba Na gắn với nương rẫy, sông suối và núi rừng: lúa, ngô, sắn, rau rừng, cá suối và thịt săn bắt. Một số món quen thuộc trong ẩm thực Tây Nguyên gồm cơm lam (nấu trong ống tre), thịt và cá nướng, canh nấu với rau rừng.', 'Rượu cần uống bằng cần tre từ ché là nét đặc trưng trong các dịp lễ hội, khi cả cộng đồng quây quần bên cồng chiêng.']]], img: 'art/cay-vang.webp', note: 'Phần Ẩm thực chưa có trong tài liệu gốc của cô nên được viết ở mức khái quát. Cần đối chiếu và bổ sung các món cụ thể theo tư liệu của dự án trước khi báo cáo.' },
}

export default function Chapter() {
  const { slug } = useParams()
  const c = CONTENT[slug]; const meta = CHAPTERS.find((x) => x.slug === slug)
  if (!c || !meta) return <Navigate to="/" replace />
  const i = CHAPTERS.findIndex((x) => x.slug === slug); const prev = CHAPTERS[i - 1], next = CHAPTERS[i + 1]
  const link = (x) => x.to || `/chuong/${x.slug}`
  return (
    <>
      <Crumb items={[['/', 'Trang chủ'], [null, `${String(meta.n).padStart(2, '0')}. ${meta.title}`]]} />
      <Page eyebrow={c.eyebrow} title={meta.title} img="art/may-nang.webp">
        <div className="grid md:grid-cols-[1fr_340px] gap-8">
          <div>
            <Prose>
              {c.sections.map(([h, ps]) => <section key={h}><h2 className="text-2xl font-bold text-forest mb-1">{h}</h2>{ps.map((p, k) => <p key={k} className="mb-3">{p}</p>)}</section>)}
              {c.note && <Note>{c.note}</Note>}
            </Prose>
            {c.extra}
          </div>
          <aside className="space-y-4"><Fig src={c.img} alt={meta.title} />{c.img2 && <Fig src={c.img2} alt="" />}{c.img3 && <Fig src={c.img3} alt="" />}</aside>
        </div>
        <div className="mt-10 flex justify-between gap-3">
          {prev ? <Link className="btn ghost" to={link(prev)}>‹ {prev.title}</Link> : <span />}
          {next && <Link className="btn" to={link(next)}>{next.title} ›</Link>}
        </div>
      </Page>
    </>
  )
}
