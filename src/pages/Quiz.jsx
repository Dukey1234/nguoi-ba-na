import { useMemo, useState } from 'react'
import { Page } from '../components/ui'
import { QUIZ as RAW } from '../data/content'

const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const build = () => shuffle(RAW).map((q) => { const o = shuffle(q.a.map((t, k) => ({ t, ok: k === q.c }))); return { q: q.q, e: q.e, a: o.map((x) => x.t), c: o.findIndex((x) => x.ok) } })

export default function Quiz() {
  const [round, setRound] = useState(0)
  const QUIZ = useMemo(build, [round])
  const [i, setI] = useState(0), [pick, setPick] = useState(null), [score, setScore] = useState(0), [done, setDone] = useState(false)
  const q = QUIZ[i]
  const choose = (k) => { if (pick !== null) return; setPick(k); if (k === q.c) setScore((s) => s + 1) }
  const next = () => { if (i + 1 >= QUIZ.length) setDone(true); else { setI(i + 1); setPick(null) } }
  const reset = () => { setRound((r) => r + 1); setI(0); setPick(null); setScore(0); setDone(false) }
  const msg = score >= 9 ? 'Xuất sắc! Bạn là chuyên gia về người Ba Na 🏆' : score >= 6 ? 'Rất tốt! Bạn hiểu khá nhiều về văn hóa Ba Na 🌿' : 'Hãy đọc thêm sách điện tử rồi thử lại nhé 📖'
  return (
    <Page eyebrow="Góc tương tác" title="Trắc nghiệm vui: Người Ba Na" img="art/mat-troi.webp">
      <div className="card max-w-2xl mx-auto p-6">
        {done ? (<div className="text-center py-6"><div className="text-6xl font-serif font-bold text-earth">{score}/{QUIZ.length}</div><p className="mt-3 text-lg">{msg}</p><button className="btn mt-5" onClick={reset}>Chơi lại</button></div>) : (<>
          <div className="flex justify-between text-sm text-ink/70"><span>Câu {i + 1}/{QUIZ.length}</span><span>Điểm: {score}</span></div>
          <div className="mt-2 h-2 rounded bg-blush"><div className="h-2 rounded bg-forest2 transition-all" style={{ width: `${(i / QUIZ.length) * 100}%` }} /></div>
          <h2 className="mt-5 text-xl font-bold">{q.q}</h2>
          <div className="mt-4 grid gap-2">
            {q.a.map((a, k) => {
              const state = pick === null ? '' : k === q.c ? 'bg-[#dff0d0] border-forest2' : k === pick ? 'bg-[#f9d4cd] border-earth' : 'opacity-60'
              return <button key={k} onClick={() => choose(k)} className={'text-left rounded-xl border-2 border-[#ecdcc0] px-4 py-3 hover:bg-paper2 ' + state}><b className="mr-2">{'ABCD'[k]}.</b>{a}</button>
            })}
          </div>
          {pick !== null && (<div className="mt-4 rounded-xl bg-[#fff6dc] p-3"><b>{pick === q.c ? '✅ Chính xác!' : '❌ Chưa đúng.'}</b> {q.e}<div className="mt-3"><button className="btn" onClick={next}>{i + 1 >= QUIZ.length ? 'Xem kết quả' : 'Câu tiếp theo ›'}</button></div></div>)}
        </>)}
      </div>
    </Page>)
}
