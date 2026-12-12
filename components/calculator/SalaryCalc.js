'use client'
import { useState, useEffect } from 'react'
import { INPUT_CLS } from '@/lib/constants'
import { pushParams, readParams } from '@/lib/urlParams'
import { calcSalary } from '@/lib/salary'
import MoneyInput from '@/components/calculator/MoneyInput'

const fmt = (n) => Math.round(n).toLocaleString('ko-KR') + '원'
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
const RAISES = [3, 5, 10]

const toMonthly = (amount, mode) => mode === 'annual' ? Math.floor(Number(amount) / 12) : Number(amount)

export default function SalaryCalc() {
  const [mode,       setMode]       = useState('monthly') // monthly: 월급, annual: 연봉
  const [gross,      setGross]      = useState('')        // 선택한 단위로 입력한 금액
  const [nonTax,     setNonTax]     = useState('')        // 월 비과세(식대 등)
  const [dependents, setDependents] = useState('1')
  const [children,   setChildren]   = useState('0')
  const [result,     setResult]     = useState(null)

  const run = (g, md, dep, ch, nt) => setResult(calcSalary(toMonthly(g, md), dep, ch, nt))

  useEffect(() => {
    const p = readParams()
    if (p.gross) {
      const md = p.mode === 'annual' ? 'annual' : 'monthly'
      const dep = p.dependents || '1', ch = p.children || '0', nt = p.nonTax || ''
      setMode(md); setGross(p.gross); setDependents(dep); setChildren(ch); setNonTax(nt)
      run(p.gross, md, dep, ch, nt)
    }
  }, [])

  const calculate = (g = gross) => {
    if (!Number(g)) return
    pushParams({ gross: g, mode, dependents, ...(children !== '0' && { children }), ...(nonTax && { nonTax }) })
    run(g, mode, dependents, children, nonTax)
  }

  const handlePreset = (val) => { setGross(String(val)); calculate(String(val)) }

  // 부양가족을 줄이면 자녀 수도 그 안으로 맞춘다 (자녀는 공제대상가족에 포함)
  const changeDependents = (v) => {
    setDependents(v)
    if (Number(children) > Number(v) - 1) setChildren(String(Number(v) - 1))
  }

  const step = mode === 'annual' ? 1000000 : 100000
  const label = 'block text-xs font-bold text-stone-600 mb-1.5'

  return (
    <div className="space-y-4">

      {/* 입력 */}
      <section className="bg-white border border-stone-200 rounded-2xl p-6">
        <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-amber-400">급여 조건 입력</h2>

        {/* 월급 / 연봉 선택 */}
        <div className="flex gap-2 mb-3">
          {[['monthly', '월급으로 계산'], ['annual', '연봉으로 계산']].map(([m, text]) => (
            <button key={m} type="button" aria-pressed={mode === m}
              onClick={() => { if (mode !== m) { setMode(m); setGross(''); setResult(null) } }}
              className={`flex-1 text-xs font-bold rounded-xl py-2.5 border transition-colors ${mode === m
                ? 'bg-stone-800 border-stone-800 text-white'
                : 'bg-white border-stone-200 text-stone-500 hover:border-stone-400'}`}>
              {text}
            </button>
          ))}
        </div>

        {/* 프리셋 */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          {(mode === 'annual' ? PRESETS_ANNUAL : PRESETS).map(p => (
            <button key={p.value} type="button" onClick={() => handlePreset(p.value)}
              className="bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 text-xs font-bold text-stone-600 hover:text-amber-600 rounded-xl py-2 transition-all">
              {p.label}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="salary-gross" className={label}>
              {mode === 'annual' ? '세전 연봉' : '월 세전 급여'} <span className="text-red-400">*</span>
              <span className="text-stone-400 font-normal ml-1">(비과세 포함, ↑↓ 키로 {mode === 'annual' ? '100만' : '10만'}원씩)</span>
            </label>
            <MoneyInput id="salary-gross" value={gross} onChange={setGross} step={step}
              placeholder={mode === 'annual' ? '예) 40,000,000' : '예) 3,000,000'} onEnter={() => calculate()} />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="salary-nontax" className="text-xs font-bold text-stone-600">
                월 비과세 금액 <span className="text-stone-400 font-normal">(식대 등, 선택)</span>
              </label>
              <button type="button" onClick={() => setNonTax('200000')}
                className="text-[11px] font-bold text-amber-600 bg-amber-50 border border-amber-200 rounded-full px-2.5 py-1 hover:bg-amber-100 transition-colors">
                식대 20만원
              </button>
            </div>
            <MoneyInput id="salary-nontax" value={nonTax} onChange={setNonTax} step={10000} placeholder="0" showKorean={false} onEnter={() => calculate()} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="salary-dep" className={label}>
                부양가족 수 <span className="text-stone-400 font-normal">(본인 포함)</span>
              </label>
              <select id="salary-dep" value={dependents} onChange={e => changeDependents(e.target.value)} className={INPUT_CLS}>
                {[1,2,3,4,5,6].map(n => (
                  <option key={n} value={n}>{n}명{n === 1 ? ' (본인만)' : ''}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="salary-child" className={label}>
                8~20세 자녀 <span className="text-stone-400 font-normal">(부양가족 중)</span>
              </label>
              <select id="salary-child" value={children} onChange={e => setChildren(e.target.value)} className={INPUT_CLS}>
                {Array.from({ length: Number(dependents) }, (_, n) => (
                  <option key={n} value={n}>{n === 0 ? '없음' : `${n}명`}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <button onClick={() => calculate()} disabled={!Number(gross)}
          className="w-full mt-5 bg-amber-400 hover:bg-amber-500 disabled:bg-stone-200 disabled:text-stone-400 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
          계산하기
        </button>
      </section>

      {/* 결과 */}
      {result && (
        <>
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

            <table className="w-full">
              <tbody>
                <tr className="border-b border-stone-100">
                  <td className="py-2.5 text-xs text-stone-400">월 세전 급여</td>
                  <td className="py-2.5 text-right text-xs font-bold text-stone-700">{fmt(result.gross)}</td>
                </tr>
                {result.nonTax > 0 && (
                  <tr className="border-b border-stone-100">
                    <td className="py-2.5 text-xs text-stone-400">└ 비과세 / 과세 급여</td>
                    <td className="py-2.5 text-right text-xs font-bold text-stone-500">{fmt(result.nonTax)} / {fmt(result.taxable)}</td>
                  </tr>
                )}
                {result.breakdown.map(({ label: l, amount, color }) => (
                  <tr key={l} className="border-b border-stone-100 last:border-none">
                    <td className="py-2.5 text-xs text-stone-400">{l}</td>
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

          <section className="bg-white border border-stone-200 rounded-2xl p-6">
            <h2 className="text-sm font-black text-stone-800 mb-4 pb-3 border-b-2 border-sky-400">📅 연간 환산</h2>
            <table className="w-full">
              <tbody>
                {[
                  ['연봉 (세전)',   result.annual],
                  ['연 실수령액',  result.netSalary * 12],
                  ['연 총공제액',  result.totalDeduction * 12],
                ].map(([l, val]) => (
                  <tr key={l} className="border-b border-stone-100 last:border-none">
                    <td className="py-2.5 text-xs text-stone-400">{l}</td>
                    <td className="py-2.5 text-right text-xs font-bold text-stone-700">{fmt(val)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* 연봉 인상 시 */}
          <section className="bg-white border border-stone-200 rounded-2xl p-6">
            <h2 className="text-sm font-black text-stone-800 mb-4 pb-3 border-b-2 border-emerald-400">📈 연봉이 오르면 실수령액은</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-stone-400 border-b border-stone-100">
                    <th className="py-2 text-left font-bold">인상률</th>
                    <th className="py-2 text-right font-bold">연봉</th>
                    <th className="py-2 text-right font-bold">월 실수령액</th>
                    <th className="py-2 text-right font-bold">월 증가분</th>
                  </tr>
                </thead>
                <tbody>
                  {RAISES.map(r => {
                    const g = Math.floor(result.gross * (1 + r / 100))
                    const after = calcSalary(g, dependents, children, result.nonTax)
                    return (
                      <tr key={r} className="border-b border-stone-100 last:border-none">
                        <td className="py-2.5 font-bold text-emerald-600">+{r}%</td>
                        <td className="py-2.5 text-right text-stone-500">{Math.round(g * 12 / 10000).toLocaleString('ko-KR')}만원</td>
                        <td className="py-2.5 text-right font-bold text-stone-700">{fmt(after.netSalary)}</td>
                        <td className="py-2.5 text-right font-bold text-emerald-600">+{fmt(after.netSalary - result.netSalary)}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-[11px] text-stone-400">세전 급여가 오르면 소득세와 4대보험도 함께 늘어서, 실수령액 증가율은 대개 인상률보다 낮습니다.</p>
          </section>
        </>
      )}

      <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
        <h3 className="font-bold text-stone-600 mb-1.5">💡 계산 기준 안내 (2026년)</h3>
        <p>국민연금 4.75%(월 소득 659만원까지) · 건강보험 3.595% · 장기요양 건강보험료의 13.14% · 고용보험 0.9% 기준입니다. 소득세는 2026년 3월 이후 근로소득 간이세액표 100% 기준이며, 8~20세 자녀 공제(1명 20,830원, 2명 45,830원, 3명부터 1명당 33,330원 추가)를 반영합니다. 비과세 금액(식대 월 20만원 등)은 4대보험료와 소득세 계산에서 빠집니다.</p>
      </aside>
    </div>
  )
}
