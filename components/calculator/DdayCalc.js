'use client'
import { useState, useEffect } from 'react'
import { pushParams, readParams } from '@/lib/urlParams'

import { toStr, parseYmd } from '@/lib/dateUtils'

// 교육부 발표 수능 시행일 (2027·2028·2029학년도)
const CSAT_DATES = ['2026-11-19', '2027-11-18', '2028-11-16']

// 오늘 이후 가장 가까운 월-일
function nextDate(md) {
  const y = new Date().getFullYear()
  return `${y}-${md}` >= toStr(new Date()) ? `${y}-${md}` : `${y + 1}-${md}`
}

const PRESETS = [
  { label: '수능',        value: () => CSAT_DATES.find(d => d >= toStr(new Date())) ?? CSAT_DATES.at(-1) },
  { label: '크리스마스',  value: () => nextDate('12-25') },
  { label: '새해',        value: () => nextDate('01-01') },
  { label: '어린이날',    value: () => nextDate('05-05') },
  { label: '발렌타인',    value: () => nextDate('02-14') },
]

function Card({ children, as: Tag = 'section' }) {
  return <Tag className="bg-white border border-stone-200 rounded-2xl p-6">{children}</Tag>
}

function SectionTitle({ children, color = 'border-amber-400' }) {
  return <h2 className={`text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 ${color}`}>{children}</h2>
}

function InputField({ label, required, children }) {
  return (
    <div>
      <label className="block text-xs font-bold text-stone-600 mb-1.5">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      {children}
    </div>
  )
}

function DateInput({ value, onChange }) {
  return (
    <input type="date" value={value} onChange={(e) => onChange(e.target.value)}
      className="w-full bg-stone-50 border border-stone-200 text-stone-800 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-400 transition-colors" />
  )
}

const STORE_KEY = 'serenkit_ddays'
const ddayText = (diff) => diff === 0 ? '디데이' : diff > 0 ? `D-${diff}` : `D+${Math.abs(diff)}`
const daysFromToday = (td) => Math.round((parseYmd(td) - parseYmd(toStr(new Date()))) / 86400000)

function calcDday(bd, td, lb) {
  const base = parseYmd(bd), target = parseYmd(td)
  return { diff: Math.round((target - base) / 86400000), base, target, label: lb, targetDate: td }
}

export default function DdayCalc() {
  const [baseDate, setBaseDate]     = useState(toStr(new Date()))
  const [targetDate, setTargetDate] = useState('')
  const [label, setLabel]           = useState('')
  const [result, setResult]         = useState(null)
  const [saved, setSaved]           = useState([])   // [{ label, date }] 이 기기에만 저장

  useEffect(() => {
    try { setSaved(JSON.parse(localStorage.getItem(STORE_KEY) || '[]')) } catch {}
    const p = readParams()
    if (p.targetDate) {
      const bd = p.baseDate || toStr(new Date()), td = p.targetDate, lb = p.label || ''
      setBaseDate(bd); setTargetDate(td); setLabel(lb)
      setResult(calcDday(bd, td, lb))
    }
  }, [])

  const calculate = () => {
    if (!targetDate) return
    pushParams({ baseDate, targetDate, ...(label && { label }) })
    setResult(calcDday(baseDate, targetDate, label))
  }

  const persist = (list) => { setSaved(list); try { localStorage.setItem(STORE_KEY, JSON.stringify(list)) } catch {} }
  const isSaved = result && saved.some(x => x.date === result.targetDate && x.label === result.label)
  const saveCurrent = () => {
    if (!result || isSaved) return
    persist([{ label: result.label || '이름 없는 디데이', date: result.targetDate }, ...saved].slice(0, 20))
  }
  const loadSaved = (x) => {
    const today = toStr(new Date())
    setBaseDate(today); setTargetDate(x.date); setLabel(x.label)
    pushParams({ baseDate: today, targetDate: x.date, label: x.label })
    setResult(calcDday(today, x.date, x.label))
  }

  return (
    <div className="space-y-4">
      <Card>
        <SectionTitle>계산 조건 입력</SectionTitle>
        <div className="space-y-4">
          <InputField label="기준일" required>
            <DateInput value={baseDate} onChange={setBaseDate} />
          </InputField>

          <InputField label="목표일 (디데이)" required>
            <DateInput value={targetDate} onChange={setTargetDate} />
            <div className="flex flex-wrap gap-1.5 mt-2">
              {PRESETS.map((p) => (
                <button key={p.label} type="button" onClick={() => { setTargetDate(p.value()); if (!label) setLabel(p.label) }}
                  className="text-xs px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 font-bold hover:bg-amber-100 transition-colors">
                  {p.label}
                </button>
              ))}
            </div>
          </InputField>

          <InputField label="이름 (선택)">
            <input type="text" value={label} onChange={(e) => setLabel(e.target.value)} maxLength={30}
              onKeyDown={(e) => e.key === 'Enter' && calculate()}
              placeholder="예) 수능, 결혼기념일, 프로젝트 마감"
              className="w-full bg-stone-50 border border-stone-200 text-stone-800 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-400 transition-colors" />
          </InputField>
        </div>

        <button onClick={calculate} disabled={!targetDate}
          className="w-full mt-5 bg-amber-400 hover:bg-amber-500 disabled:bg-stone-200 disabled:text-stone-400 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
          계산하기
        </button>
      </Card>

      {result && (
        <Card>
          <SectionTitle color="border-orange-400">계산 결과</SectionTitle>
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-xl p-5 mb-4 text-center">
            {result.label && <p className="text-xs font-bold text-stone-400 mb-2">{result.label}</p>}
            <p className="text-5xl font-black text-amber-500 mb-1">
              {result.diff === 0 ? '디데이' : result.diff > 0 ? `D-${result.diff}` : `D+${Math.abs(result.diff)}`}
            </p>
            <p className="text-xs text-stone-400 mt-2">
              {result.diff === 0 ? '🎉 오늘이 바로 그 날입니다!' : result.diff > 0 ? `목표일까지 ${result.diff}일 남았어요` : `목표일로부터 ${Math.abs(result.diff)}일이 지났어요`}
            </p>
          </div>
          <table className="w-full text-sm">
            <tbody>
              {[
                ['기준일', result.base.toLocaleDateString('ko-KR',   { year:'numeric', month:'long', day:'numeric', weekday:'short' })],
                ['목표일', result.target.toLocaleDateString('ko-KR', { year:'numeric', month:'long', day:'numeric', weekday:'short' })],
                ['디데이',  result.diff === 0 ? '디데이' : result.diff > 0 ? `D-${result.diff}` : `D+${Math.abs(result.diff)}`],
                ['총 일수', `${Math.abs(result.diff)}일`],
                ['주 단위', `약 ${Math.floor(Math.abs(result.diff)/7)}주 ${Math.abs(result.diff)%7}일`],
              ].map(([k,v]) => (
                <tr key={k} className="border-b border-stone-100 last:border-none">
                  <td className="py-2.5 text-xs text-stone-400">{k}</td>
                  <td className="py-2.5 text-right text-xs font-bold text-stone-700">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <button type="button" onClick={saveCurrent} disabled={isSaved} data-share-ignore
            className="w-full mt-4 py-2.5 text-xs font-bold rounded-xl border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 disabled:bg-stone-50 disabled:border-stone-200 disabled:text-stone-400 transition-colors">
            {isSaved ? '✓ 내 디데이에 저장됨' : '☆ 내 디데이에 저장'}
          </button>
        </Card>
      )}

      {saved.length > 0 && (
        <Card>
          <SectionTitle color="border-amber-300">내 디데이</SectionTitle>
          <ul className="divide-y divide-stone-100">
            {saved
              .map(x => ({ ...x, diff: daysFromToday(x.date) }))
              .sort((a, b) => (a.diff < 0) - (b.diff < 0) || Math.abs(a.diff) - Math.abs(b.diff))
              .map(x => (
                <li key={x.date + x.label} className="flex items-center gap-2 py-2.5">
                  <button type="button" onClick={() => loadSaved(x)} className="flex-1 min-w-0 flex items-center gap-3 text-left group">
                    <span className={`shrink-0 w-16 text-center text-xs font-black rounded-full py-1 ${x.diff >= 0 ? 'bg-amber-100 text-amber-700' : 'bg-stone-100 text-stone-400'}`}>
                      {ddayText(x.diff)}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-stone-700 truncate group-hover:text-amber-600">{x.label}</span>
                      <span className="block text-[11px] text-stone-400">{parseYmd(x.date).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' })}</span>
                    </span>
                  </button>
                  <button type="button" onClick={() => persist(saved.filter(y => y !== saved.find(z => z.date === x.date && z.label === x.label)))}
                    aria-label={`${x.label} 삭제`} className="shrink-0 w-8 h-8 rounded-lg text-stone-300 hover:text-red-500 hover:bg-red-50 transition-colors">✕</button>
                </li>
              ))}
          </ul>
          <p className="mt-2 text-[11px] text-stone-400">저장한 디데이는 이 브라우저에만 남고 서버로 보내지 않습니다. 오늘 기준으로 다시 계산해 보여줍니다.</p>
        </Card>
      )}

      <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
        <h3 className="font-bold text-stone-600 mb-1.5">💡 디데이 계산이란?</h3>
        <p>기준일 기준으로 목표일이 미래면 D-숫자, 과거면 D+숫자로 표시해요. 수능·시험·기념일까지 남은 날을 확인할 때 활용하세요.</p>
      </aside>
    </div>
  )
}
