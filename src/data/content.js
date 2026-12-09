export const A = (p) => import.meta.env.BASE_URL + p.replace(/^\//, '')

export const INTRO = [
  'Dân tộc Ba Na là một trong những cộng đồng dân tộc thiểu số có quá trình lịch sử sinh sống và phát triển lâu đời tại ở khu vực miền núi tỉnh Quảng Ngãi - vùng đất đầy nắng và gió cùng đất đỏ bazan bạt ngàn. Bằng tài năng và sức sáng tạo bền bỉ của mình, người Ba Na đã dệt nên một kho tàng văn hóa vô cùng phong phú và độc đáo. Từ những buôn làng dưới mái nhà rông cao vút, từ tiếng cồng chiêng vang vọng núi rừng, từ những lễ hội đậm đà bản sắc dân tộc, đến những câu chuyện cổ, những bài hát dân ca... đã làm nên nét văn hóa riêng biệt hiếm nơi nào có được.',
  'Để góp phần tạo nên những trải nghiệm thật thú vị cho những ai muốn khám phá sự bí ẩn của nền văn hoá và những nét đặc trưng người dân tộc Ba Na, chúng tôi xin gửi đến mọi người không gian văn hóa đầy màu sắc của người Ba Na. Hy vọng nơi đây sẽ mang đến cho mỗi người những giá trị tốt đẹp nhất. Đồng thời để việc bảo tồn và phát triển các giá trị văn hóa dân tộc ngày càng lan tỏa đến hết 54 dân tộc Việt Nam.',
]

export const GROUPS = ['Konkơđeh', 'Kriem', 'Jơlơng', 'Rơngao', 'Bơnâm', 'Roh', 'Gơlar', 'Tơlô']

export const CHAPTERS = [
  { n: 1, slug: 'ngon-ngu-ten-goi', title: 'Ngôn ngữ và tên gọi', img: 'art/hoc-nhom.webp', color: 'earth', page: 4 },
  { n: 2, slug: 'dia-ban-cu-tru', title: 'Địa bàn cư trú', img: 'art/ruong-bac-thang.webp', color: 'forest', page: 7 },
  { n: 3, slug: 'to-chuc-cong-dong', title: 'Tổ chức cộng đồng', img: 'art/gia-lang.webp', color: 'earth', page: 11 },
  { n: 4, slug: 'kinh-te', title: 'Đặc điểm kinh tế', img: 'art/det-vai.webp', color: 'forest', page: 13 },
  { n: 5, slug: 'kien-truc', title: 'Kiến trúc', img: 'art/nha-rong.webp', color: 'earth', page: 13 },
  { n: 6, slug: 'hon-nhan-gia-dinh', title: 'Hôn nhân gia đình', img: 'art/cap-doi.webp', color: 'forest', page: 19 },
  { n: 7, slug: 'van-hoa-nghe-thuat', title: 'Văn hóa – Nghệ thuật', img: 'art/xoang-cay.webp', color: 'earth', page: 21, to: '/van-hoa' },
  { n: 8, slug: 'trang-phuc', title: 'Trang phục', img: 'art/trang-phuc.webp', color: 'forest', page: 47 },
  { n: 9, slug: 'am-thuc', title: 'Ẩm thực', img: 'art/cay-vang.webp', color: 'earth', page: 47 },
]

export const NAMES = [
  { n: 'A Nhong', g: 'Nam', note: 'Tên nam có tiền tố A. Ví dụ lấy từ sách.' },
  { n: 'Y Hên', g: 'Nữ', note: 'Tên nữ có tiền tố Y. Ví dụ lấy từ sách.' },
  { n: 'A Thưn', g: 'Nam', note: 'Cậu bé tinh nghịch trong truyện cổ “Con ma ăn cắp”.' },
  { n: 'Y Yăk', g: 'Nữ', note: 'Nàng Yăk trong truyện cổ “Chuyện nàng Yăk”.' },
]

export const INSTRUMENTS = [
  { id: 'tu-va', name: 'Tù và', img: 'art/tu-va.webp', text: 'Nhạc cụ thổi, âm thanh vang xa, thường dùng để báo hiệu trong làng và trong các dịp sinh hoạt cộng đồng.' },
  { id: 'trong', name: 'Trống nhỏ', img: 'art/trong.webp', text: 'Nhạc cụ gõ gọn nhẹ, tạo nhịp cho điệu múa, lời hát và các buổi sinh hoạt vui chơi.' },
  { id: 'trung', name: "Đàn T'rưng", img: 'art/trung.webp', text: 'Nhạc cụ làm từ các ống tre nứa dài ngắn khác nhau, xếp trên giá. Xem trọn bộ video tại trang riêng.', to: '/van-hoa/nhac-cu/dan-trung' },
  { id: 'klong-put', name: "Đàn K'lông pút", img: 'art/klong-put.webp', text: 'Nhạc cụ bằng ống tre với những ống dài ngắn khác nhau, tạo nên âm thanh trầm bổng đặc trưng.', vid: 'klong' },
  { id: 'cong-chieng', name: 'Cồng chiêng', img: 'art/cong-chieng.webp', text: 'Nhạc cụ tiêu biểu của người Ba Na với kết cấu đa dạng, vang lên trong lễ hội và sinh hoạt cộng đồng.', vid: 'cong-chieng' },
]

const V = (id, title, desc) => ({ id, title, desc, src: `video/${id}.mp4`, poster: `video/${id}.jpg` })
export const TRUNG_VIDEOS = [
  V('gioi-thieu-trung', "Giới thiệu Đàn T'rưng", "Tìm hiểu cấu tạo và âm thanh của đàn T'rưng."),
  V('trung-kok', "Giới thiệu Đàn T'rưng Kok", "Một dạng đàn T'rưng được giới thiệu trong bộ tư liệu."),
  V('su-tich-trung', "Sự tích Đàn T'rưng", "Câu chuyện kể về nguồn gốc của cây đàn T'rưng."),
  V('hoa-tau-trung', "Hòa tấu T'rưng", "Tiết mục hòa tấu đàn T'rưng."),
  V('doc-tau-trung-mua-hai-qua', "Độc tấu T'rưng – Mùa hái quả", "Tiết mục độc tấu đàn T'rưng bản “Mùa hái quả”."),
]
export const OTHER_VIDEOS = [
  { group: "Đàn K'lông pút", items: [
    V('gioi-thieu-klong-put', "Giới thiệu Đàn K'lông pút", "Tìm hiểu về đàn K'lông pút."),
    V('doc-tau-klong-put', "Độc tấu Đàn K'lông pút", "Tiết mục độc tấu."),
    V('hoa-tau-klong-put', "Hòa tấu K'lông pút", "Tiết mục hòa tấu.") ] },
  { group: 'Cồng chiêng & nhạc cụ khác', items: [
    V('cong-chieng', 'Giới thiệu Cồng chiêng', 'Cồng chiêng trong đời sống người Ba Na.'),
    V('dinh-tut', 'Giới thiệu Đinh Tut', 'Nhạc cụ Đinh Tut.'),
    V('ro-mam', 'Giới thiệu Đàn Rọ mâm', 'Nhạc cụ Rọ mâm.'),
    V('dan-da', 'Giới thiệu Đàn đá', 'Đàn đá.'),
    V('doc-tau-ting-ning', 'Độc tấu Đàn Ting ning', 'Tiết mục độc tấu Ting ning.') ] },
]

export const BOOKS = {
  main: { id: 'main', title: 'Người Ba Na ở Quảng Ngãi', kind: 'spread', pages: 27, ext: 'webp', prefix: 's', ratio: 16 / 9 },
  'folk-bahnar': { id: 'folk-bahnar', title: 'Dân ca Bahnar – Tiếng Ba Na', lang: 'Ba Na', kind: 'single', pages: 30, ratio: 1000 / 1415 },
  'folk-vi': { id: 'folk-vi', title: 'Dân ca Bahnar – Tiếng Việt', lang: 'Việt', kind: 'single', pages: 30, ratio: 1000 / 1415 },
  'folk-en': { id: 'folk-en', title: 'Bahnar Folk Music – English', lang: 'Anh', kind: 'single', pages: 30, ratio: 1000 / 1415 },
  'yak-vi-en': { id: 'yak-vi-en', title: 'Chuyện nàng Yăk · Việt – Anh', lang: 'Việt – Anh', kind: 'single', pages: 30, ratio: 1500 / 1061 },
  'yak-vi-bahnar': { id: 'yak-vi-bahnar', title: 'Chuyện nàng Yăk · Việt – Ba Na', lang: 'Việt – Ba Na', kind: 'single', pages: 28, ratio: 1500 / 1061 },
  'ghost-vi-en': { id: 'ghost-vi-en', title: 'Con ma ăn cắp · Việt – Anh', lang: 'Việt – Anh', kind: 'single', pages: 26, ratio: 1500 / 1061 },
  'ghost-vi-bahnar': { id: 'ghost-vi-bahnar', title: 'Con ma ăn cắp · Việt – Ba Na', lang: 'Việt – Ba Na', kind: 'single', pages: 26, ratio: 1500 / 1061 },
}

export const MAIN_SPREADS = ['Bìa', ...Array.from({ length: 26 }, (_, i) => `Trang ${String(2 * i + 1).padStart(2, '0')}–${String(2 * i + 2).padStart(2, '0')}`)]
MAIN_SPREADS[0] = 'Bìa sách'

export const QUIZ = [
  { q: 'Người Ba Na sinh sống chủ yếu ở khu vực nào theo ấn phẩm của dự án?', a: ['Miền núi tỉnh Quảng Ngãi', 'Đồng bằng sông Cửu Long', 'Vùng ven biển Hải Phòng', 'Cao nguyên đá Hà Giang'], c: 0, e: 'Sách giới thiệu người Ba Na sinh sống lâu đời ở khu vực miền núi tỉnh Quảng Ngãi.' },
  { q: 'Tiếng Ba Na thuộc ngữ hệ nào?', a: ['Nam Á (Môn-Khmer)', 'Hán-Tạng', 'Thái-Kadai', 'Nam Đảo'], c: 0, e: 'Tiếng Ba Na thuộc ngữ hệ Nam Á, nhóm ngôn ngữ Môn-Khmer.' },
  { q: 'Trong tên người Ba Na, chữ A và Y dùng để chỉ điều gì?', a: ['A là nam, Y là nữ', 'A là nữ, Y là nam', 'Chỉ họ của gia đình', 'Chỉ tuổi của người đó'], c: 0, e: 'Tên người Ba Na không có họ, nhưng có từ chỉ giới tính: nam là A, nữ là Y (ví dụ A Nhong, Y Hên).' },
  { q: 'Nơi nào là trung tâm sinh hoạt cộng đồng ở giữa làng Ba Na?', a: ['Nhà Rông', 'Chợ làng', 'Nhà thờ', 'Sân vận động'], c: 0, e: 'Nhà Rông là nơi già làng họp bàn việc công, dân làng hội họp và tiếp khách lạ.' },
  { q: 'Nhà ở truyền thống của người Ba Na thuộc loại hình nào?', a: ['Nhà sàn', 'Nhà trệt mái bằng', 'Nhà trình tường', 'Nhà thuyền'], c: 0, e: 'Nhà ở của người Ba Na là nhà sàn, nhà cửa thường quây quần bên nhau.' },
  { q: 'Người Ba Na trao đổi hàng hóa theo nguyên tắc nào?', a: ['Hàng đổi hàng', 'Chỉ dùng tiền giấy', 'Chỉ dùng vàng', 'Không bao giờ trao đổi'], c: 0, e: 'Việc mua bán theo nguyên tắc hàng đổi hàng, định giá bằng gà, rìu, gùi thóc, lợn, ché, chiêng...' },
  { q: 'Trong gia đình người Ba Na, hình thức hôn nhân phổ biến là gì?', a: ['Một vợ một chồng', 'Nhiều vợ', 'Nhiều chồng', 'Không kết hôn'], c: 0, e: 'Hôn nhân một vợ một chồng từ lâu đã phổ biến và bền vững.' },
  { q: "“Krung ktum” trong phong tục hôn nhân của người Ba Na có nghĩa là gì?", a: ['Dòng họ', 'Một loại lễ hội', 'Một nhạc cụ', 'Một món ăn'], c: 0, e: 'Người Ba Na theo nguyên tắc ngoại hôn dòng họ: hai người cùng krung ktum (dòng họ) thì khó kết hôn.' },
  { q: "Đàn T'rưng được làm chủ yếu từ vật liệu nào?", a: ['Ống tre nứa', 'Kim loại đúc', 'Da trâu', 'Thủy tinh'], c: 0, e: "Đàn T'rưng gồm các ống tre nứa dài ngắn khác nhau xếp trên giá." },
  { q: 'Công việc nào thường do phụ nữ Ba Na đảm nhiệm theo ấn phẩm?', a: ['Dệt vải', 'Đan chiếu và lưới', 'Rèn sắt', 'Làm nhà Rông'], c: 0, e: 'Phụ nữ dệt vải, đàn ông đan chiếu, lưới, các loại gùi, giỏ...' },
]

export const CREDITS = [
  ['Ấn phẩm “Người Ba Na ở Quảng Ngãi”', 'Biên tập: Ngân Hà – Gia Bảo. Minh họa: Ngân Hà – Gia Bảo – Nguyễn Hữu Tài.'],
  ['Truyện cổ “Con ma ăn cắp” & “Chuyện nàng Yăk”', 'Theo lời kể của nghệ nhân A Biu, làng Plei Klêch, TP. Kon Tum. Dịch tiếng Anh: Nguyễn Nam Phương – Lê Phương Uyên – Lê Nguyễn Ngân Hà. Dịch tiếng Ba Na: cô giáo H Toănh (“Con ma ăn cắp”), Y Htoănh (“Chuyện nàng Yăk”). Biên tập: Nguyễn Nam Phương – Lê Phương Uyên (và Đan Thư, Minh Trang). Minh họa: Nguyễn Hữu Tài.'],
  ['Dân ca Bahnar', 'Sưu tầm và ký âm: Nguyễn Nam Phương – Lê Nhật Tú – Lê Phương Uyên. Theo nguồn tư liệu của ông Phan Đức Luận (nguyên Giám đốc Sở VH, TT & DL tỉnh Kon Tum). Dịch sang tiếng Anh: Nguyễn Nam Phương – Lê Phương Uyên.'],
]
