import Flipbook from '../components/Flipbook'
import { Page } from '../components/ui'
import { MAIN_SPREADS } from '../data/content'

export default function Library() {
  return (
    <Page eyebrow="Thư viện sách điện tử" title="Người Ba Na ở Quảng Ngãi" img="art/may-nang.webp">
      <p className="mb-4 max-w-3xl text-ink/80">Bấm Trước/Sau hoặc dùng phím ← → để lật trang; dùng + / − để phóng to.</p>
      <Flipbook bookId="main" labels={MAIN_SPREADS} download={{ href: 'downloads/Nguoi-Ba-Na-A4-doc.pdf', label: 'Tải bản PDF khổ dọc A4' }} />
    </Page>
  )
}
