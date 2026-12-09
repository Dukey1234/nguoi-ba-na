import Flipbook from '../components/Flipbook'
import { Page } from '../components/ui'
import { MAIN_SPREADS } from '../data/content'

export default function Library() {
  return (
    <Page eyebrow="Thư viện sách điện tử" title="Người Ba Na ở Quảng Ngãi" img="art/may-nang.webp">
      <p className="mb-4 max-w-3xl">Ấn phẩm chính của dự án. Mỗi lần lật là một <b>trang ghép đôi</b> (như đang mở cuốn sách ra), nên chữ và tranh trải rộng qua gáy sách vẫn nguyên vẹn. Dùng nút +/− để phóng to, ⤢ để xem toàn màn hình.</p>
      <Flipbook bookId="main" labels={MAIN_SPREADS} download={{ href: 'downloads/Nguoi-Ba-Na-A4-doc.pdf', label: 'Tải bản PDF khổ dọc A4' }} />
    </Page>
  )
}
