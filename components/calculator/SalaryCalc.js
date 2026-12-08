'use client'
import { useState, useEffect } from 'react'
import { pushParams, readParams } from '@/lib/urlParams'
import { withholdingTax2026 } from '@/lib/withholdingTax2026'

// ===== 2026년 4대보험 요율 (근로자 부담분) =====
const RATES = {
  nationalPension:  0.0475,          // 국민연금 4.75% (전체 9.5%)
  healthInsurance:  0.03595,         // 건강보험 3.595% (전체 7.19%)
  longTermCare:     0.9448 / 7.19,   // 장기요양: 건강보험료의 약 13.14%
  employmentIns:    0.009,           // 고용보험 0.9%
}
// 국민연금 기준소득월액 (2026년 7월 ~ 2027년 6월)
const NP_MIN = 410000
const NP_CAP = 6590000

// 10원 미만 버림
const floor10 = (n) => Math.floor(Math.round(n * 100) / 1000) * 10

function calcSalary(gross, dependents) {
  const g = Math.floor(Number(gross))

  // 4대보험
  const npBase = Math.floor(Math.min(Math.max(g, NP_MIN), NP_CAP) / 1000) * 1000
  const nationalPension = floor10(npBase * RATES.nationalPension)
  const healthInsurance = floor10(g * RATES.healthInsurance)
  const longTermCare    = floor10(healthInsurance * RATES.longTermCare)
  const employmentIns   = floor10(g * RATES.employmentIns)

  // 소득세/지방소득세
  const incomeTax = withholdingTax2026(g, Number(dependents))
  const localTax = floor10(incomeTax * 0.1)

  const totalDeduction = nationalPension + healthInsurance + longTermCare + employmentIns + incomeTax + localTax
  const netSalary = g - totalDeduction

  return {
    gross: g,
    annual: Math.round(Number(gross) * 12),
    netSalary,
    totalDeduction,
    breakdown: [
      { label: '국민연금',    amount: nationalPension, color: 'text-blue-500' },
      { label: '건강보험',    amount: healthInsurance, color: 'text-green-500' },
      { label: '장기요양',    amount: longTermCare,    color: 'text-teal-500' },
      { label: '고용보험',    amount: employmentIns,   color: 'text-orange-500' },
      { label: '소득세',      amount: incomeTax,       color: 'text-red-500' },
      { label: '지방소득세',  amount: localTax,        color: 'text-rose-400' },
    ],
  }
}

const fmt = (n) => n.toLocaleString('ko-KR') + '원'
const pct = (part, total) => total > 0 ? ((part / total) * 100).toFixed(1) + '%' : '0%'

const PRESETS = [
  { label: '250만', value: 2500000 },
  { label: '300만', value: 3000000 },
  { label: '400만', value: 4000000 },
  { label: '500만', value: 5000000 },
]

const PRESETS_ANNUAL = [
  { label: '3천만', value: 30000000 },
  { label: '4천만', value: 40000000 },
  { label: '5천만', value: 50000000 },
  { label: '6천만', value: 60000000 },
]

const toMonthly = (amount, mode) => mode === 'annual' ? Number(amount) / 12 : Number(amount)

export default function SalaryCalc() {
  const [mode,       setMode]       = useState('monthly') // monthly: 월급, annual: 연봉
  const [gross,      setGross]      = useState('')        // 선택한 단위로 입력한 금액
  const [dependents, setDependents] = useState('1')
  const [result,     setResult]     = useState(null)

  useEffect(() => {
    const p = readParams()
    if (p.gross) {
      const dep = p.dependents || '1', md = p.mode === 'annual' ? 'annual' : 'monthly'
      setMode(md); setGross(p.gross); setDependents(dep)
      setResult(calcSalary(toMonthly(p.gross, md), dep))
    }
  }, [])

  const calculate = () => {
    const g = Math.floor(Number(gross))
    if (!g || g <= 0) return
    pushParams({ gross, dependents, mode })
    setResult(calcSalary(toMonthly(g, mode), dependents))
  }

  const handlePreset = (val) => {
    setGross(String(val))
    setResult(calcSalary(toMonthly(val, mode), dependents))
  }

  return (
    <div className="space-y-4">

      {/* 입력 */}
      <section className="bg-white border border-stone-200 rounded-2xl p-6">
        <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-amber-400">급여 조건 입력</h2>

        {/* 월급 / 연봉 선택 */}
        <div className="flex gap-2 mb-3">
          {[['monthly', '월급으로 계산'], ['annual', '연봉으로 계산']].map(([m, label]) => (
            <button key={m} type="button" aria-pressed={mode === m}
              onClick={() => { if (mode !== m) { setMode(m); setGross(''); setResult(null) } }}
              className={`flex-1 text-xs font-bold rounded-xl py-2.5 border transition-colors ${mode === m
                ? 'bg-stone-800 border-stone-800 text-white'
                : 'bg-white border-stone-200 text-stone-500 hover:border-stone-400'}`}>
              {label}
            </button>
          ))}
        </div>

        {/* 프리셋 */}
        <div className="flex gap-2 mb-4">
          {(mode === 'annual' ? PRESETS_ANNUAL : PRESETS).map(p => (
            <button key={p.value} onClick={() => handlePreset(p.value)}
              className="flex-1 bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 text-xs font-bold text-stone-600 hover:text-amber-600 rounded-xl py-2 transition-all">
              {p.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {/* 월급여 */}
          <div>
            <label className="block text-xs font-bold text-stone-600 mb-1.5">
              {mode === 'annual' ? '세전 연봉' : '월 세전 급여'} <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <input
                type="number" value={gross} onChange={e => setGross(e.target.value)}
                placeholder={mode === 'annual' ? '예) 40000000' : '예) 3000000'}
                className="w-full bg-stone-50 border border-stone-200 text-stone-800 text-sm rounded-xl px-3 py-2.5 pr-8 focus:outline-none focus:border-amber-400 transition-colors"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">원</span>
            </div>
            {gross && (
              <p className="mt-1 text-xs text-amber-600 font-bold">
                = {Number(gross).toLocaleString('ko-KR')}원
              </p>
            )}
          </div>

          {/* 부양가족 */}
          <div>
            <label className="block text-xs font-bold text-stone-600 mb-1.5">
              부양가족 수 <span className="text-stone-400 font-normal">(본인 포함)</span>
            </label>
            <select value={dependents} onChange={e => setDependents(e.target.value)}
              className="w-full bg-stone-50 border border-stone-200 text-stone-800 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-400 transition-colors">
              {[1,2,3,4,5,6].map(n => (
                <option key={n} value={n}>{n}명{n === 1 ? ' (본인만)' : ''}</option>
              ))}
            </select>
          </div>
        </div>

        <button onClick={calculate} disabled={!gross || Number(gross) <= 0}
          className="w-full mt-5 bg-amber-400 hover:bg-amber-500 disabled:bg-stone-200 disabled:text-stone-400 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
          계산하기
        </button>
      </section>

      {/* 결과 */}
      {result && (
        <>
          {/* 핵심 결과 */}
          <section className="bg-white border border-stone-200 rounded-2xl p-6">
            <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-orange-400">계산 결과</h2>

            <div className="grid grid-cols-2 gap-3 mb-5">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-xl p-4 text-center">
                <p className="text-xs text-stone-400 mb-1">월 세후 실수령액</p>
                <p className="text-2xl font-black text-amber-500 leading-tight">
                  {Math.floor(result.netSalary / 10000).toLocaleString()}
                  <span className="text-base">만원</span>
                </p>
                <p className="text-xs text-stone-400 mt-0.5">{fmt(result.netSalary)}</p>
              </div>
              <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-center">
                <p className="text-xs text-stone-400 mb-1">총 공제액</p>
                <p className="text-2xl font-black text-stone-600 leading-tight">
                  {Math.floor(result.totalDeduction / 10000).toLocaleString()}
                  <span className="text-base">만원</span>
                </p>
                <p className="text-xs text-stone-400 mt-0.5">{pct(result.totalDeduction, result.gross)}</p>
              </div>
            </div>

            {/* 공제 막대 */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-stone-400 mb-1.5">
                <span>실수령 {pct(result.netSalary, result.gross)}</span>
                <span>공제 {pct(result.totalDeduction, result.gross)}</span>
              </div>
              <div className="h-3 bg-stone-100 rounded-full overflow-hidden flex">
                <div className="bg-amber-400 h-full rounded-full transition-all"
                  style={{ width: pct(result.netSalary, result.gross) }} />
              </div>
            </div>

            {/* 공제 상세 */}
            <table className="w-full">
              <tbody>
                {result.breakdown.map(({ label, amount, color }) => (
                  <tr key={label} className="border-b border-stone-100 last:border-none">
                    <td className="py-2.5 text-xs text-stone-400">{label}</td>
                    <td className={`py-2.5 text-right text-xs font-bold ${color}`}>{fmt(amount)}</td>
                  </tr>
                ))}
                <tr className="bg-stone-50">
                  <td className="py-2.5 px-1 text-xs font-black text-stone-600 rounded-l-lg">총 공제액</td>
                  <td className="py-2.5 px-1 text-right text-xs font-black text-stone-700 rounded-r-lg">{fmt(result.totalDeduction)}</td>
                </tr>
              </tbody>
            </table>
          </section>

          {/* 연간 환산 */}
          <section className="bg-white border border-stone-200 rounded-2xl p-6">
            <h2 className="text-sm font-black text-stone-800 mb-4 pb-3 border-b-2 border-sky-400">📅 연간 환산</h2>
            <table className="w-full">
              <tbody>
                {[
                  ['연봉 (세전)',   result.annual],
                  ['연 실수령액',  result.annual - result.totalDeduction * 12],
                  ['연 총공제액',  result.totalDeduction * 12],
                ].map(([label, val]) => (
                  <tr key={label} className="border-b border-stone-100 last:border-none">
                    <td className="py-2.5 text-xs text-stone-400">{label}</td>
                    <td className="py-2.5 text-right text-xs font-bold text-stone-700">{fmt(val)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </>
      )}

      <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
        <h3 className="font-bold text-stone-600 mb-1.5">💡 계산 기준 안내 (2026년)</h3>
        <p>국민연금 4.75%(월 소득 659만원까지) · 건강보험 3.595% · 장기요양 건강보험료의 13.14% · 고용보험 0.9% 기준입니다. 소득세는 2026년 근로소득 간이세액표 100% 기준이며, 8~20세 자녀 추가 공제는 반영하지 않아 실제 급여와 다소 차이가 있을 수 있어요. 식대·비과세 수당은 반영되지 않습니다.</p>
      </aside>
    </div>
  )
}
