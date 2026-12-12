'use client'
import { useState, useEffect } from 'react'
import { INPUT_CLS } from '@/lib/constants'
import { toStr, parseYmd } from '@/lib/dateUtils'
import { HOLIDAYS, HOLIDAY_RANGE, isBusinessDay } from '@/lib/holidays'
import { pushParams, readParams } from '@/lib/urlParams'

const DOW = ['일','월','화','수','목','금','토']
const fmtDate = (d) => `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 (${DOW[d.getDay()]})`

// 두 날짜 사이 영업일 수 (시작일·종료일 포함)
function countDays(start, end, exHol) {
  const s = parseYmd(start), e = parseYmd(end)
  if (s > e) return null
  let work = 0, weekend = 0
  const holidays = []
  for (const cur = new Date(s); cur <= e; cur.setDate(cur.getDate() + 1)) {
    const dow = cur.getDay(), str = toStr(cur)
    if (dow === 0 || dow === 6) weekend++
    else if (exHol && HOLIDAYS[str]) holidays.push({ date: new Date(cur), name: HOLIDAYS[str] })
    else work++
  }
  const total = Math.round((e - s) / 86400000) + 1
  return { mode: 'count', work, weekend, holiday: holidays.length, holidays, total }
}

// 시작일로부터 N영업일 뒤 (시작일 다음 날부터 센다)
function addBusinessDays(start, n, exHol) {
  const cur = parseYmd(start)
  const skipped = []
  let left = n
  while (left > 0) {
    cur.setDate(cur.getDate() + 1)
    if (isBusinessDay(cur, exHol, toStr)) left--
    else if (exHol && HOLIDAYS[toStr(cur)]) skipped.push({ date: new Date(cur), name: HOLIDAYS[toStr(cur)] })
  }
  const calendarDays = Math.round((cur - parseYmd(start)) / 86400000)
  return { mode: 'add', date: new Date(cur), n, calendarDays, holidays: skipped }
}

export default function BusinessDaysCalc() {
  const [mode,   setMode]   = useState('count')   // count: 영업일 수, add: N영업일 후
  const [start,  setStart]  = useState(toStr(new Date()))
  const [end,    setEnd]    = useState('')
  const [n,      setN]      = useState('10')
  const [exHol,  setExHol]  = useState(true)
  const [result, setResult] = useState(null)
  const [error,  setError]  = useState('')

  useEffect(() => {
    const p = readParams()
    const exH = p.exHol !== '0'
    if (p.start && p.n) {
      setMode('add'); setStart(p.start); setN(p.n); setExHol(exH)
      setResult(addBusinessDays(p.start, Math.min(1000, Number(p.n) || 0), exH))
    } else if (p.start && p.end) {
      setStart(p.start); setEnd(p.end); setExHol(exH)
      setResult(countDays(p.start, p.end, exH))
    }
  }, [])

  const calculate = () => {
    setError('')
    if (mode === 'count') {
      if (!start || !end) return
      const r = countDays(start, end, exHol)
      if (!r) { setError('종료일은 시작일과 같거나 늦어야 해요.'); setResult(null); return }
      pushParams({ start, end, exHol: exHol ? '1' : '0' })
      setResult(r)
    } else {
      const days = Number(n)
      if (!start || !days || days < 1) { setError('영업일 수를 1 이상으로 입력해주세요.'); return }
      if (days > 1000) { setError('1,000영업일까지 계산할 수 있어요.'); return }
      pushParams({ start, n: days, exHol: exHol ? '1' : '0' })
      setResult(addBusinessDays(start, days, exHol))
    }
  }

  const switchMode = (m) => { setMode(m); setResult(null); setError('') }
  const label = 'block text-xs font-bold text-stone-600 mb-1.5'

  return (
    <div className="space-y-4">
      <section className="bg-white border border-stone-200 rounded-2xl p-6">
        <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-amber-400">계산 조건 입력</h2>

        <div className="grid grid-cols-2 gap-2 mb-4">
          {[['count', '기간의 영업일 수'], ['add', 'N영업일 후 날짜']].map(([m, text]) => (
            <button key={m} type="button" onClick={() => switchMode(m)} aria-pressed={mode === m}
              className={`py-2.5 rounded-xl text-xs font-bold border transition-colors ${mode === m
                ? 'bg-stone-800 border-stone-800 text-white'
                : 'bg-white border-stone-200 text-stone-500 hover:border-stone-400'}`}>
              {text}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="bd-start" className={label}>시작일 <span className="text-red-400">*</span></label>
              <input id="bd-start" type="date" value={start} onChange={(e) => setStart(e.target.value)} className={INPUT_CLS} />
            </div>
            {mode === 'count' ? (
              <div>
                <label htmlFor="bd-end" className={label}>종료일 <span className="text-red-400">*</span></label>
                <input id="bd-end" type="date" value={end} min={start} onChange={(e) => setEnd(e.target.value)} className={INPUT_CLS} />
              </div>
            ) : (
              <div>
                <label htmlFor="bd-n" className={label}>영업일 수 <span className="text-red-400">*</span></label>
                <div className="relative">
                  <input id="bd-n" type="number" inputMode="numeric" min="1" max="1000" value={n}
                    onChange={(e) => setN(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && calculate()}
                    className={`${INPUT_CLS} pr-14`} />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">영업일</span>
                </div>
              </div>
            )}
          </div>
          {mode === 'add' && (
            <div className="flex flex-wrap gap-1.5">
              {[3, 5, 7, 10, 14, 30].map(d => (
                <button key={d} type="button" onClick={() => setN(String(d))}
                  className={`px-3 py-1.5 text-[11px] font-bold rounded-lg border transition-colors ${String(d) === n
                    ? 'bg-amber-50 border-amber-300 text-amber-600'
                    : 'bg-stone-50 border-stone-200 text-stone-500 hover:border-amber-300'}`}>
                  {d}영업일
                </button>
              ))}
            </div>
          )}
          <label className="flex items-center gap-2 text-xs text-stone-600 cursor-pointer">
            <input type="checkbox" checked={exHol} onChange={(e) => setExHol(e.target.checked)} className="accent-amber-500" />
            한국 공휴일 제외 ({HOLIDAY_RANGE} 기준)
          </label>
        </div>

        {error && <p className="mt-3 text-xs text-red-500">{error}</p>}

        <button onClick={calculate} disabled={!start || (mode === 'count' ? !end : !n)}
          className="w-full mt-5 bg-amber-400 hover:bg-amber-500 disabled:bg-stone-200 disabled:text-stone-400 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
          계산하기
        </button>
      </section>

      {result && (
        <section className="bg-white border border-stone-200 rounded-2xl p-6">
          <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-orange-400">계산 결과</h2>

          {result.mode === 'count' ? (
            <>
              <div className="bg-gradient-to-br from-amber-400 to-orange-400 rounded-2xl p-5 text-white text-center mb-4">
                <p className="text-xs opacity-80 mb-1">영업일 수</p>
                <p className="text-3xl font-black">{result.work.toLocaleString('ko-KR')}일</p>
              </div>
              <table className="w-full">
                <tbody>
                  {[
                    ['전체 기간', `${result.total.toLocaleString('ko-KR')}일`],
                    ['영업일', `${result.work.toLocaleString('ko-KR')}일`],
                    ['주말', `${result.weekend.toLocaleString('ko-KR')}일`],
                    ...(exHol ? [['평일 공휴일', `${result.holiday}일`]] : []),
                  ].map(([k, v]) => (
                    <tr key={k} className="border-b border-stone-100 last:border-none">
                      <td className="py-2.5 text-xs text-stone-400">{k}</td>
                      <td className="py-2.5 text-right text-xs font-bold text-stone-700">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <>
              <div className="bg-gradient-to-br from-amber-400 to-orange-400 rounded-2xl p-5 text-white text-center mb-4">
                <p className="text-xs opacity-80 mb-1">{result.n}영업일 후</p>
                <p className="text-2xl font-black">{fmtDate(result.date)}</p>
                <p className="text-xs opacity-80 mt-1">달력으로 {result.calendarDays}일 뒤</p>
              </div>
              <p className="text-[11px] text-stone-400">시작일 다음 날부터 1영업일로 셉니다.</p>
            </>
          )}

          {result.holidays.length > 0 && (
            <div className="mt-4">
              <h3 className="text-xs font-black text-stone-700 mb-2">빠진 평일 공휴일</h3>
              <ul className="rounded-xl border border-stone-100 divide-y divide-stone-100 max-h-56 overflow-y-auto">
                {result.holidays.map(h => (
                  <li key={toStr(h.date)} className="flex justify-between px-3 py-2 text-xs">
                    <span className="text-stone-500">{fmtDate(h.date)}</span>
                    <span className="font-bold text-rose-500">{h.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
        <h3 className="font-bold text-stone-600 mb-1.5">💡 영업일이란?</h3>
        <p>토·일요일과 공휴일을 제외한 실제 근무 가능한 날입니다. 계약서 납기일, 배송일, 행정 처리 기한 계산 시 활용하세요. 공휴일은 {HOLIDAY_RANGE} 법정 공휴일·대체공휴일·선거일을 반영하며, 2026년부터 노동절과 제헌절도 포함합니다.</p>
      </aside>
    </div>
  )
}
