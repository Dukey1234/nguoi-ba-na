import { Routes, Route, Link } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Library from './pages/Library'
import Chapter from './pages/Chapter'
import Quiz from './pages/Quiz'
import { CultureHub, Festivals } from './pages/Culture'
import { Instruments, Trung, FolkSongs, Tales } from './pages/Music'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="sach" element={<Library />} />
        <Route path="chuong/:slug" element={<Chapter />} />
        <Route path="van-hoa" element={<CultureHub />} />
        <Route path="van-hoa/le-hoi" element={<Festivals />} />
        <Route path="van-hoa/nhac-cu" element={<Instruments />} />
        <Route path="van-hoa/nhac-cu/dan-trung" element={<Trung />} />
        <Route path="van-hoa/dan-ca" element={<FolkSongs />} />
        <Route path="van-hoa/truyen-co" element={<Tales />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="*" element={<div className="p-16 text-center"><h1 className="text-4xl text-earth font-bold">Không tìm thấy trang</h1><Link className="btn mt-4" to="/">Về trang chủ</Link></div>} />
      </Route>
    </Routes>
  )
}
