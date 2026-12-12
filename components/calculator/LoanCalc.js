'use client'
import { useState, useEffect } from 'react'
import { INPUT_CLS } from '@/lib/constants'
import { pushParams, readParams } from '@/lib/urlParams'
import MoneyInput from '@/components/calculator/MoneyInput'

// ===== 순수 계산 함수 =====
// grace: 거치기간(개월). 그동안은 이자만 내고, 남은 기간에 원금을 갚는다.
function buildSchedule(method, principal, annualRate, months, grace = 0) {
  const r = annualRate / 100 / 12
  const g = method === 2 ? 0 : Math.min(grace, months - 1)
  const n = months - g          // 원금을 갚는 회차 수
  const schedule = []
  let balance = principal

  for (let i = 1; i <= g; i++) {
    const interest = balance * r
    schedule.push({ month: i, payment: interest, principal: 0, interest, balance })
  }

  if (method === 0) {
    // 원리금균등상환
    const pay = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    for (let i = 1; i <= n; i++) {
      const interest = balance * r
      const princ = i === n ? balance : pay - interest
      balance -= princ
      schedule.push({ month: g + i, payment: princ + interest, principal: princ, interest, balance: Math.max(0, balance) })
    }
  } else if (method === 1) {
    // 원금균등상환
    const princ = principal / n
    for (let i = 1; i <= n; i++) {
      const interest = balance * r
      balance -= princ
      schedule.push({ month: g + i, payment: princ + interest, principal: princ, interest, balance: Math.max(0, balance) })
    }
  } else {
    // 만기일시상환
    const interest = principal * r
    for (let i = 1; i <= months; i++) {
      const last = i === months
      schedule.push({ month: i, payment: last ? principal + interest : interest, principal: last ? principal : 0, interest, balance: last ? 0 : principal })
    }
  }
  return schedule
}

function calcLoan(method, principal, rate, months, grace) {
  const schedule = buildSchedule(method, principal, rate, months, grace)
  const totalInterest = schedule.reduce((s, x) => s + x.interest, 0)
  const repay = schedule.filter(x => x.principal > 0)
  return {
    method, principal, rate, months, grace: method === 2 ? 0 : Math.min(grace, months - 1),
    schedule,
    totalInterest,
    totalPayment: principal + totalInterest,
    firstPayment: (repay[0] ?? schedule[0]).payment,
    lastPayment: schedule[schedule.length - 1].payment,
    graceInterest: schedule[0].payment,
  }
}

// ===== 상수 =====
const fmt = (n) => Math.round(n).toLocaleString('ko-KR')
const METHODS = ['원리금균등', '원금균등', '만기일시']
const METHOD_DESC = ['매달 같은 금액', '원금을 같게, 이자는 줄어듦', '이자만 내다 만기에 원금']
const YEAR_OPTIONS = [1,2,3,4,5,6,7,8,9,10,12,15,20,25,30,35,40,50]
const GRACE_OPTIONS = [0, 6, 12, 24, 36, 60]

export default function LoanCalc() {
  const [principal, setPrincipal] = useState('')
  const [rate, setRate] = useState('')
  const [years, setYears] = useState(20)
  const [grace, setGrace] = useState(0)
  const [method, setMethod] = useState(0) // 0:원리금균등 1:원금균등 2:만기일시
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [showAll, setShowAll] = useState(false)

  useEffect(() => {
    const p = readParams()
    if (p.principal && p.rate !== undefined) {
      const pr = Number(p.principal), r = Number(p.rate), yr = Number(p.years) || 20
      const mt = [0, 1, 2].includes(Number(p.method)) ? Number(p.method) : 0, gr = Number(p.grace) || 0
      setPrincipal(String(pr)); setRate(p.rate); setYears(yr); setMethod(mt); setGrace(gr)
      if (pr > 0 && r >= 0 && r <= 100) setResult(calcLoan(mt, pr, r, yr * 12, gr))
    }
  }, [])

  const calculate = (m = method) => {
    setError('')
    const p = Number(principal)
    const r = parseFloat(rate)
    if (!p || p <= 0) return setError('대출 원금을 입력해주세요.')
    if (rate === '' || isNaN(r) || r < 0) return setError('연 금리를 입력해주세요.')
    if (r > 100) return setError('금리가 너무 높습니다.')
    pushParams({ principal: p, rate, years, method: m, ...(grace && m !== 2 && { grace }) })
    setResult(calcLoan(m, p, r, years * 12, grace))
    setShowAll(false)
  }

  const pickMethod = (i) => {
    setMethod(i)
    if (result) calculate(i)   // 결과가 있으면 바로 다시 계산
  }

  const interestRatio = result ? (result.totalInterest / result.principal) * 100 : 0
  const principalRatio = result ? (result.principal / result.totalPayment) * 100 : 0
  const visibleRows = result ? (showAll ? result.schedule : result.schedule.slice(0, 12)) : []
  // 상환 방식 3가지 비교 (같은 조건)
  const compare = result ? [0, 1, 2].map(m => calcLoan(m, result.principal, result.rate, result.months, result.grace)) : []
  const minInterest = compare.length ? Math.min(...compare.map(c => c.totalInterest)) : 0
  const label = 'text-xs font-bold text-stone-500 mb-1.5 block'

  return (
    <div className="space-y-4">
      <section className="bg-white border border-stone-200 rounded-2xl p-6">
        <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-amber-400">조건 입력</h2>

        {/* 상환 방식 탭 */}
        <div className="mb-5">
          <p className="text-xs font-bold text-stone-500 mb-2">상환 방식</p>
          <div className="grid grid-cols-3 gap-2">
            {METHODS.map((m, i) => (
              <button key={m} type="button" onClick={() => pickMethod(i)} aria-pressed={method === i}
                className={`py-2 px-1 rounded-xl border transition-colors ${
                  method === i
                    ? 'bg-green-500 text-white border-green-500'
                    : 'bg-stone-50 text-stone-500 border-stone-200 hover:border-green-400'
                }`}>
                <span className="block text-xs font-bold">{m}</span>
                <span className={`block text-[10px] mt-0.5 ${method === i ? 'text-white/80' : 'text-stone-400'}`}>{METHOD_DESC[i]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <label htmlFor="loan-principal" className={label}>
            대출 원금 <span className="font-normal text-stone-400">(↑↓ 키로 1,000만원씩)</span>
          </label>
          <MoneyInput id="loan-principal" value={principal} onChange={setPrincipal} step={10000000}
            placeholder="예: 300,000,000" onEnter={() => calculate()} />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label htmlFor="loan-rate" className={label}>연 금리 (%)</label>
            <input id="loan-rate" type="number" inputMode="decimal" min="0" max="100" step="0.05"
              value={rate} onChange={(e) => setRate(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && calculate()}
              placeholder="예: 3.5" className={INPUT_CLS} />
          </div>
          <div>
            <label htmlFor="loan-years" className={label}>대출 기간</label>
            <select id="loan-years" value={years} onChange={(e) => setYears(Number(e.target.value))} className={INPUT_CLS}>
              {YEAR_OPTIONS.map((y) => (
                <option key={y} value={y}>{y}년 ({y * 12}개월)</option>
              ))}
            </select>
          </div>
        </div>

        {method !== 2 && (
          <div className="mb-5">
            <label htmlFor="loan-grace" className={label}>
              거치기간 <span className="font-normal text-stone-400">(이자만 내는 기간, 대출 기간에 포함)</span>
            </label>
            <select id="loan-grace" value={grace} onChange={(e) => setGrace(Number(e.target.value))} className={INPUT_CLS}>
              {GRACE_OPTIONS.filter(g => g < years * 12).map(g => (
                <option key={g} value={g}>{g === 0 ? '없음' : g % 12 === 0 ? `${g / 12}년` : `${g}개월`}</option>
              ))}
            </select>
          </div>
        )}

        {error && <p className="text-xs text-red-500 mb-3">{error}</p>}

        <button onClick={() => calculate()} disabled={!principal || rate === ''}
          className="w-full bg-green-500 hover:bg-green-600 disabled:bg-stone-200 disabled:text-stone-400 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
          계산하기
        </button>
      </section>

      {result && (
        <section className="bg-white border border-stone-200 rounded-2xl p-6">
          <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-emerald-400">계산 결과</h2>

          <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl p-5 text-white text-center mb-4">
            <p className="text-xs opacity-80 mb-1">
              {result.method === 0 ? '월 납입금' : result.method === 1 ? '첫 달 납입금' : '월 이자'}
              {result.grace > 0 && ' (거치기간 후)'}
            </p>
            <p className="text-3xl font-black mb-1">{fmt(result.method === 2 ? result.graceInterest : result.firstPayment)}원</p>
            <p className="text-xs opacity-70">
              {result.method === 1 && `마지막 달 ${fmt(result.lastPayment)}원 · `}
              {result.grace > 0 && `거치기간 월 ${fmt(result.graceInterest)}원 · `}
              연 {result.rate}% · {result.months / 12}년
            </p>
          </div>

          <table className="w-full text-xs mb-4">
            <tbody>
              {[
                ['대출 원금', `${fmt(result.principal)}원`, 'text-stone-800'],
                ['총 이자', `${fmt(result.totalInterest)}원`, 'text-red-500'],
                ['총 납입금', `${fmt(result.totalPayment)}원`, 'text-stone-800'],
                ['원금 대비 이자', `${interestRatio.toFixed(1)}%`, 'text-orange-500'],
              ].map(([k, v, cls]) => (
                <tr key={k} className="border-b border-stone-100 last:border-none">
                  <td className="py-2.5 text-stone-500">{k}</td>
                  <td className={`py-2.5 text-right font-bold ${cls}`}>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mb-5">
            <div className="flex justify-between text-[10px] text-stone-400 mb-1">
              <span>원금 {principalRatio.toFixed(1)}%</span>
              <span>이자 {(100 - principalRatio).toFixed(1)}%</span>
            </div>
            <div className="h-3 rounded-full overflow-hidden bg-stone-100 flex">
              <div className="bg-green-400 h-full transition-all duration-500" style={{ width: `${principalRatio}%` }} />
              <div className="bg-red-400 h-full transition-all duration-500" style={{ width: `${100 - principalRatio}%` }} />
            </div>
          </div>

          {/* 상환 방식 비교 */}
          <div className="mb-5">
            <h3 className="text-xs font-black text-stone-700 mb-2">상환 방식별 비교</h3>
            <div className="overflow-x-auto rounded-xl border border-stone-100">
              <table className="w-full text-[11px] min-w-[360px]">
                <thead className="bg-stone-50">
                  <tr className="text-stone-500">
                    <th className="py-2 px-2 text-left font-bold">방식</th>
                    <th className="py-2 px-2 text-right font-bold">첫 달</th>
                    <th className="py-2 px-2 text-right font-bold">총 이자</th>
                    <th className="py-2 px-2 text-right font-bold">차이</th>
                  </tr>
                </thead>
                <tbody>
                  {compare.map(c => (
                    <tr key={c.method} onClick={() => pickMethod(c.method)}
                      className={`border-t border-stone-100 cursor-pointer hover:bg-green-50 ${c.method === result.method ? 'bg-green-50/60' : ''}`}>
                      <td className="py-2 px-2 font-bold text-stone-700">
                        {METHODS[c.method]}
                        {c.totalInterest === minInterest && <span className="ml-1 text-[9px] text-green-600 bg-green-100 rounded px-1 py-0.5">이자 최소</span>}
                      </td>
                      <td className="py-2 px-2 text-right text-stone-600">{fmt(c.method === 2 ? c.graceInterest : c.firstPayment)}</td>
                      <td className="py-2 px-2 text-right font-bold text-red-500">{fmt(c.totalInterest)}</td>
                      <td className="py-2 px-2 text-right text-stone-400">{c.totalInterest === minInterest ? '-' : `+${fmt(c.totalInterest - minInterest)}`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-1.5 text-[11px] text-stone-400">줄을 누르면 그 방식의 상환 일정을 볼 수 있습니다.</p>
          </div>

          <div>
            <h3 className="text-xs font-black text-stone-700 mb-2">월별 상환 일정</h3>
            <div className="overflow-auto max-h-80 rounded-xl border border-stone-100">
              <table className="w-full text-[11px] min-w-[400px]">
                <thead className="bg-stone-50 sticky top-0">
                  <tr>
                    <th className="py-2 px-2 text-left font-bold text-stone-500">회차</th>
                    <th className="py-2 px-2 text-right font-bold text-stone-500">납입금</th>
                    <th className="py-2 px-2 text-right font-bold text-stone-500">원금</th>
                    <th className="py-2 px-2 text-right font-bold text-stone-500">이자</th>
                    <th className="py-2 px-2 text-right font-bold text-stone-500">잔액</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRows.map((row) => (
                    <tr key={row.month} className="border-t border-stone-100 hover:bg-stone-50">
                      <td className="py-2 px-2 text-stone-500">{row.month}회</td>
                      <td className="py-2 px-2 text-right font-bold text-stone-800">{fmt(row.payment)}</td>
                      <td className="py-2 px-2 text-right text-green-600">{fmt(row.principal)}</td>
                      <td className="py-2 px-2 text-right text-red-400">{fmt(row.interest)}</td>
                      <td className="py-2 px-2 text-right text-stone-500">{fmt(row.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {result.schedule.length > 12 && (
              <button onClick={() => setShowAll(!showAll)}
                className="w-full mt-2 py-2 text-xs font-bold text-stone-500 hover:text-green-600 border border-stone-200 hover:border-green-300 rounded-xl transition-colors">
                {showAll ? '접기 ▲' : `전체 ${result.schedule.length}개월 보기 ▼`}
              </button>
            )}
          </div>
        </section>
      )}

      <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
        <h3 className="font-bold text-stone-600 mb-1.5">💡 계산 기준</h3>
        <p>월 복리 기준으로 계산되며, 실제 대출 상품에 따라 결과가 다를 수 있어요. 거치기간 동안은 이자만 내고, 남은 기간에 원금을 나눠 갚습니다. 중도상환수수료·인지세·보증보험료 등은 포함되지 않습니다. 정확한 상환 조건은 해당 금융기관에 확인하세요.</p>
      </aside>
    </div>
  )
}
