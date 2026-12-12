'use client'
import { useState, useEffect } from 'react'
import { INPUT_CLS } from '@/lib/constants'
import { pushParams, readParams } from '@/lib/urlParams'
import MoneyInput from '@/components/calculator/MoneyInput'

// ===== 2026년 귀속 종합소득세율 (2027년 5월 신고) =====
const TAX_BRACKETS = [
  { limit:   14000000, rate: 0.06, deduction:         0 },
  { limit:   50000000, rate: 0.15, deduction:   1260000 },
  { limit:   88000000, rate: 0.24, deduction:   5760000 },
  { limit:  150000000, rate: 0.35, deduction:  15440000 },
  { limit:  300000000, rate: 0.38, deduction:  19940000 },
  { limit:  500000000, rate: 0.40, deduction:  25940000 },
  { limit: 1000000000, rate: 0.42, deduction:  35940000 },
  { limit:    Infinity, rate: 0.45, deduction:  65940000 },
]

function calcTaxAmount(taxBase) {
  const bracket = TAX_BRACKETS.find(b => taxBase <= b.limit)
  return Math.max(0, taxBase * bracket.rate - bracket.deduction)
}

function getMarginalRate(taxBase) {
  return TAX_BRACKETS.find(b => taxBase <= b.limit)?.rate * 100 ?? 45
}

// 근로소득공제 (한도 2,000만원)
function calcWorkDeduction(gross) {
  if (gross <= 5000000)       return gross * 0.7
  if (gross <= 15000000)      return 3500000  + (gross - 5000000)   * 0.4
  if (gross <= 45000000)      return 7500000  + (gross - 15000000)  * 0.15
  if (gross <= 100000000)     return 12000000 + (gross - 45000000)  * 0.05
  return Math.min(14750000 + (gross - 100000000) * 0.02, 20000000)
}

// 근로소득세액공제 + 한도
function calcWorkTaxCredit(tax, gross) {
  const credit = tax <= 1300000 ? tax * 0.55 : 715000 + (tax - 1300000) * 0.30
  let limit
  if (gross <= 33000000)      limit = 740000
  else if (gross <= 70000000) limit = Math.max(660000, 740000 - (gross - 33000000) * 0.008)
  else if (gross <= 120000000) limit = Math.max(500000, 660000 - (gross - 70000000) * 0.5)
  else                         limit = Math.max(200000, 500000 - (gross - 120000000) * 0.5)
  return Math.min(credit, limit)
}

// 연금계좌 세액공제율 (지방소득세 별도). 근로소득만 있으면 총급여 5,500만원, 그 외 종합소득 4,500만원 기준
function getAnnuityRate(incomeType, gross, totalIncome) {
  const low = incomeType === 0 ? gross <= 55000000 : totalIncome <= 45000000
  return low ? 0.15 : 0.12
}

// 자녀세액공제 (2026년 귀속: 9세 이상)
function calcChildCredit(n) {
  if (n === 0) return 0
  if (n === 1) return 250000
  if (n === 2) return 550000
  return 550000 + (n - 2) * 400000
}

// ===== 상수 =====
const fmt = (n) => Math.round(n).toLocaleString('ko-KR')
const INCOME_TYPES = ['근로소득', '사업·프리랜서', '직접 입력']

function computeTax({ incomeType: it, gv, dv, bc, ec, dc, pv, av, cc, ov, prepaid = 0 }) {
  let totalIncome = 0, workDeduction = 0
  if (it === 0) { workDeduction = calcWorkDeduction(gv); totalIncome = gv - workDeduction }
  else if (it === 1) totalIncome = gv
  else totalIncome = dv
  totalIncome = Math.max(0, totalIncome)

  const basicDeduction = bc * 1500000, elderDeduction = ec * 1000000, disabledDeduction = dc * 2000000
  const totalDeductions = basicDeduction + elderDeduction + disabledDeduction + pv + ov
  const taxBase = Math.max(0, totalIncome - totalDeductions)
  const calculatedTax = calcTaxAmount(taxBase)

  const workTaxCredit = it === 0 ? calcWorkTaxCredit(calculatedTax, gv) : 0
  const annuityRate = getAnnuityRate(it, gv, totalIncome)
  const annuityCredit = Math.min(av, 9000000) * annuityRate
  const childCredit = calcChildCredit(cc)
  const standardCredit = it === 0 ? 130000 : 70000
  const totalTaxCredit = workTaxCredit + annuityCredit + childCredit + standardCredit

  const finalTax = Math.max(0, calculatedTax - totalTaxCredit)
  const localTax = finalTax * 0.1
  const totalTax = finalTax + localTax
  return {
    incomeType: it, grossVal: gv, totalIncome, workDeduction,
    basicDeduction, elderDeduction, disabledDeduction, pensionVal: pv, otherVal: ov, totalDeductions,
    taxBase, calculatedTax,
    workTaxCredit, annuityCredit, annuityRatePct: Math.round(annuityRate * 1000) / 10,
    childCredit, standardCredit, totalTaxCredit,
    finalTax, localTax, totalTax,
    effectiveRate: totalIncome > 0 ? (totalTax / totalIncome) * 100 : 0,
    marginalRate: getMarginalRate(taxBase),
    prepaid,
    balance: totalTax - prepaid,   // + 추가 납부, − 환급
  }
}

export default function IncomeTaxCalc() {
  const [incomeType, setIncomeType]     = useState(0)
  const [grossIncome, setGrossIncome]   = useState('')
  const [directIncome, setDirectIncome] = useState('')
  const [basicCount, setBasicCount]     = useState(1)
  const [elderCount, setElderCount]     = useState(0)
  const [disabledCount, setDisabledCount] = useState(0)
  const [pension, setPension]           = useState('')
  const [annuity, setAnnuity]           = useState('')
  const [childCount, setChildCount]     = useState(0)
  const [otherDeduction, setOtherDeduction] = useState('')
  const [prepaid, setPrepaid]           = useState('')   // 이미 낸 세금 (지방소득세 포함)
  const [revenue33, setRevenue33]       = useState('')   // 3.3%를 떼고 받은 총수입 (사업·프리랜서)
  const [result, setResult]             = useState(null)
  const [error, setError]               = useState('')

  // 프리랜서는 3.3%를 뗀 총수입을 넣으면 기납부세액을 계산해 준다
  const prepaidVal = incomeType === 1 && revenue33 ? Math.floor(Number(revenue33) * 0.033) : Number(prepaid) || 0

  useEffect(() => {
    const p = readParams()
    const it = [0, 1, 2].includes(Number(p.incomeType)) ? Number(p.incomeType) : 0
    if ((it === 2 && p.directIncome) || (it !== 2 && p.grossIncome)) {
      const v = (k) => Number(p[k]) || 0
      setIncomeType(it)
      if (p.grossIncome) setGrossIncome(String(v('grossIncome')))
      if (p.directIncome) setDirectIncome(String(v('directIncome')))
      const bc = v('basicCount') || 1, ec = v('elderCount'), dc = v('disabledCount'), cc = v('childCount')
      setBasicCount(bc); setElderCount(ec); setDisabledCount(dc); setChildCount(cc)
      if (p.pension) setPension(String(v('pension')))
      if (p.annuity) setAnnuity(String(v('annuity')))
      if (p.otherDeduction) setOtherDeduction(String(v('otherDeduction')))
      if (p.prepaid) setPrepaid(String(v('prepaid')))
      if (p.revenue33) setRevenue33(String(v('revenue33')))
      const pre = it === 1 && p.revenue33 ? Math.floor(v('revenue33') * 0.033) : v('prepaid')
      setResult(computeTax({ incomeType: it, gv: v('grossIncome'), dv: v('directIncome'), bc, ec, dc,
        pv: v('pension'), av: v('annuity'), cc, ov: v('otherDeduction'), prepaid: pre }))
    }
  }, [])

  const calculate = () => {
    setError('')
    const gv = Number(grossIncome) || 0, dv = Number(directIncome) || 0
    if (incomeType === 0 && !gv) return setError('총급여액을 입력해주세요.')
    if (incomeType === 1 && !gv) return setError('사업소득금액을 입력해주세요.')
    if (incomeType === 2 && !dv) return setError('종합소득금액을 입력해주세요.')
    const pv = Number(pension) || 0, av = Number(annuity) || 0, ov = Number(otherDeduction) || 0

    pushParams({
      incomeType,
      ...(incomeType !== 2 ? { grossIncome: gv } : { directIncome: dv }),
      basicCount, elderCount, disabledCount,
      ...(pv && { pension: pv }),
      ...(av && { annuity: av }),
      ...(childCount && { childCount }),
      ...(ov && { otherDeduction: ov }),
      ...(incomeType === 1 && revenue33 ? { revenue33 } : prepaid ? { prepaid } : {}),
    })
    setResult(computeTax({ incomeType, gv, dv, bc: basicCount, ec: elderCount, dc: disabledCount, pv, av, cc: childCount, ov, prepaid: prepaidVal }))
  }

  const grossLabel = incomeType === 0 ? '연간 총급여액 (세전 연봉)' : '사업소득금액 (수입 − 필요경비)'
  const isGross    = incomeType !== 2

  return (
    <div className="space-y-4">

      {/* 입력 섹션 */}
      <section className="bg-white border border-stone-200 rounded-2xl p-6">
        <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-amber-400">조건 입력</h2>

        {/* 소득 유형 탭 */}
        <div className="mb-5">
          <p className="text-xs font-bold text-stone-500 mb-2">소득 유형</p>
          <div className="flex gap-2">
            {INCOME_TYPES.map((t, i) => (
              <button key={t} onClick={() => { setIncomeType(i); setResult(null) }}
                className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-colors ${
                  i === incomeType ? 'bg-green-500 text-white border-green-500' : 'bg-stone-50 text-stone-500 border-stone-200 hover:border-green-400'
                }`}>
                {t}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-stone-400 mt-1.5">
            {incomeType === 0 && '총급여 입력 시 근로소득공제(최대 2,000만원)를 자동 적용해요'}
            {incomeType === 1 && '총수입에서 필요경비(기준·단순경비율 등)를 차감한 소득금액을 입력해요'}
            {incomeType === 2 && '소득공제 적용 전 종합소득금액을 이미 알고 있을 때 사용해요'}
          </p>
          {incomeType === 0 && (
            <p className="text-[11px] mt-1.5 text-stone-400">
              4대보험은 포함되지 않아요. 매달 실수령액이 궁금하다면{' '}
              <a href="/cal/salary/" className="text-green-600 font-bold underline underline-offset-2 hover:text-green-700">
                연봉·월급 계산기
              </a>
              를 이용하세요.
            </p>
          )}
        </div>

        {/* 금액 입력 */}
        {isGross ? (
          <div className="mb-4">
            <p className="text-xs font-bold text-stone-500 mb-1.5">{grossLabel}</p>
            <MoneyInput value={grossIncome} onChange={setGrossIncome} step={1000000} placeholder="예: 50,000,000" ariaLabel={grossLabel} />
          </div>
        ) : (
          <div className="mb-4">
            <p className="text-xs font-bold text-stone-500 mb-1.5">종합소득금액</p>
            <MoneyInput value={directIncome} onChange={setDirectIncome} step={1000000} placeholder="예: 40,000,000" ariaLabel="종합소득금액" />
          </div>
        )}

        {/* 구분: 인적공제 */}
        <p className="text-[11px] font-bold text-stone-400 mb-3 mt-1 flex items-center gap-2">
          <span>인적공제</span><span className="flex-1 h-px bg-stone-100" />
        </p>

        <div className="grid grid-cols-3 gap-3 mb-4">
          <div>
            <label className="text-[11px] font-bold text-stone-500 mb-1 block">기본공제 인원<br/><span className="font-normal text-stone-400">1인당 150만원</span></label>
            <select value={basicCount} onChange={e => setBasicCount(Number(e.target.value))} className={INPUT_CLS}>
              {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>{n}명</option>)}
            </select>
          </div>
          <div>
            <label className="text-[11px] font-bold text-stone-500 mb-1 block">경로우대<br/><span className="font-normal text-stone-400">만 70세+ 100만원</span></label>
            <select value={elderCount} onChange={e => setElderCount(Number(e.target.value))} className={INPUT_CLS}>
              {[0,1,2,3,4,5].map(n => <option key={n} value={n}>{n}명</option>)}
            </select>
          </div>
          <div>
            <label className="text-[11px] font-bold text-stone-500 mb-1 block">장애인<br/><span className="font-normal text-stone-400">1인당 200만원</span></label>
            <select value={disabledCount} onChange={e => setDisabledCount(Number(e.target.value))} className={INPUT_CLS}>
              {[0,1,2,3,4,5].map(n => <option key={n} value={n}>{n}명</option>)}
            </select>
          </div>
        </div>

        {/* 구분: 소득공제 */}
        <p className="text-[11px] font-bold text-stone-400 mb-3 flex items-center gap-2">
          <span>소득공제</span><span className="flex-1 h-px bg-stone-100" />
        </p>

        <div className="mb-3">
          <p className="text-xs font-bold text-stone-500 mb-1.5">국민연금 납입액 <span className="font-normal text-stone-400">(연간)</span></p>
          <MoneyInput value={pension} onChange={setPension} step={100000} placeholder="예: 2,700,000" ariaLabel="국민연금 납입액" />
        </div>
        <div className="mb-4">
          <p className="text-xs font-bold text-stone-500 mb-1.5">
            기타 소득공제 <span className="font-normal text-stone-400">(신용카드·의료비·교육비·주택자금 등)</span>
          </p>
          <MoneyInput value={otherDeduction} onChange={setOtherDeduction} step={100000} placeholder="예: 5,000,000" ariaLabel="기타 소득공제" />
        </div>

        {/* 구분: 세액공제 */}
        <p className="text-[11px] font-bold text-stone-400 mb-3 flex items-center gap-2">
          <span>세액공제</span><span className="flex-1 h-px bg-stone-100" />
        </p>

        <div className="mb-3">
          <p className="text-xs font-bold text-stone-500 mb-1.5">
            연금저축·IRP 납입액 <span className="font-normal text-stone-400">(연간, 최대 900만원 적용)</span>
          </p>
          <MoneyInput value={annuity} onChange={setAnnuity} step={100000} placeholder="예: 9,000,000" ariaLabel="연금저축·IRP 납입액" />
        </div>
        <div className="mb-5">
          <label className="text-xs font-bold text-stone-500 mb-1.5 block">
            9세 이상 자녀 수 <span className="font-normal text-stone-400">(1명 25만·2명 55만·3명부터 1명당 40만 추가)</span>
          </label>
          <select value={childCount} onChange={e => setChildCount(Number(e.target.value))} className={INPUT_CLS}>
            {[0,1,2,3,4,5].map(n => <option key={n} value={n}>{n}명</option>)}
          </select>
        </div>

        {/* 구분: 이미 낸 세금 */}
        <p className="text-[11px] font-bold text-stone-400 mb-3 flex items-center gap-2">
          <span>이미 낸 세금 (선택)</span><span className="flex-1 h-px bg-stone-100" />
        </p>
        {incomeType === 1 ? (
          <div className="mb-5">
            <p className="text-xs font-bold text-stone-500 mb-1.5">
              3.3%를 떼고 받은 총수입 <span className="font-normal text-stone-400">(세금 떼기 전 금액)</span>
            </p>
            <MoneyInput value={revenue33} onChange={setRevenue33} step={1000000} placeholder="예: 30,000,000" ariaLabel="3.3% 원천징수된 총수입" />
            {revenue33 && <p className="mt-1 text-[11px] text-stone-500">이미 낸 세금 <span className="font-bold text-green-600">{prepaidVal.toLocaleString('ko-KR')}원</span> (3.3%)</p>}
          </div>
        ) : (
          <div className="mb-5">
            <p className="text-xs font-bold text-stone-500 mb-1.5">
              기납부세액 <span className="font-normal text-stone-400">(원천징수·중간예납, 지방소득세 포함)</span>
            </p>
            <MoneyInput value={prepaid} onChange={setPrepaid} step={100000} placeholder="0" ariaLabel="기납부세액" />
          </div>
        )}

        {error && <p className="text-xs text-red-500 mb-3">{error}</p>}

        <button onClick={calculate}
          disabled={!(isGross ? grossIncome : directIncome)}
          className="w-full bg-green-500 hover:bg-green-600 disabled:bg-stone-200 disabled:text-stone-400 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
          계산하기
        </button>
      </section>

      {/* 결과 섹션 */}
      {result && (
        <section className="bg-white border border-stone-200 rounded-2xl p-6">
          <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-emerald-400">계산 결과</h2>

          {/* 메인 결과 박스 */}
          <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl p-5 text-white text-center mb-5">
            <p className="text-xs opacity-80 mb-1">총 납부세액 (소득세 + 지방소득세)</p>
            <p className="text-3xl font-black mb-1">{fmt(result.totalTax)}원</p>
            <div className="flex justify-center gap-4 text-xs opacity-75 mt-1">
              <span>실효세율 {result.effectiveRate.toFixed(1)}%</span>
              <span>·</span>
              <span>한계세율 {result.marginalRate}%</span>
            </div>
          </div>

          {result.prepaid > 0 && (
            <div className={`mb-5 rounded-xl border px-4 py-3 flex items-center justify-between ${result.balance < 0 ? 'bg-sky-50 border-sky-200' : 'bg-orange-50 border-orange-200'}`}>
              <div>
                <p className={`text-xs font-black ${result.balance < 0 ? 'text-sky-700' : 'text-orange-700'}`}>
                  {result.balance < 0 ? '예상 환급액' : result.balance > 0 ? '추가로 낼 세금' : '더 낼 세금 없음'}
                </p>
                <p className="text-[11px] text-stone-500 mt-0.5">총 납부세액 {fmt(result.totalTax)}원 − 이미 낸 세금 {fmt(result.prepaid)}원</p>
              </div>
              <p className={`text-xl font-black ${result.balance < 0 ? 'text-sky-600' : 'text-orange-600'}`}>{fmt(Math.abs(result.balance))}원</p>
            </div>
          )}

          {/* 계산 상세 */}
          <div className="space-y-5 text-xs">

            {/* 1. 소득금액 */}
            <div>
              <p className="font-black text-stone-700 mb-2">① 소득금액 계산</p>
              <table className="w-full">
                <tbody>
                  {result.incomeType === 0 && <>
                    <tr className="border-b border-stone-100">
                      <td className="py-2 text-stone-500">총급여액</td>
                      <td className="py-2 text-right font-bold text-stone-700">{fmt(result.grossVal)}원</td>
                    </tr>
                    <tr className="border-b border-stone-100">
                      <td className="py-2 text-stone-500">근로소득공제</td>
                      <td className="py-2 text-right text-blue-500">− {fmt(result.workDeduction)}원</td>
                    </tr>
                  </>}
                  <tr>
                    <td className="py-2 font-bold text-stone-600">종합소득금액</td>
                    <td className="py-2 text-right font-bold text-stone-800">{fmt(result.totalIncome)}원</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 2. 소득공제 */}
            <div>
              <p className="font-black text-stone-700 mb-2">② 소득공제 합계</p>
              <table className="w-full">
                <tbody>
                  <tr className="border-b border-stone-100">
                    <td className="py-2 text-stone-500">기본공제 ({basicCount}명 × 150만)</td>
                    <td className="py-2 text-right text-blue-500">− {fmt(result.basicDeduction)}원</td>
                  </tr>
                  {result.elderDeduction > 0 && (
                    <tr className="border-b border-stone-100">
                      <td className="py-2 text-stone-500">경로우대 추가공제</td>
                      <td className="py-2 text-right text-blue-500">− {fmt(result.elderDeduction)}원</td>
                    </tr>
                  )}
                  {result.disabledDeduction > 0 && (
                    <tr className="border-b border-stone-100">
                      <td className="py-2 text-stone-500">장애인 추가공제</td>
                      <td className="py-2 text-right text-blue-500">− {fmt(result.disabledDeduction)}원</td>
                    </tr>
                  )}
                  {result.pensionVal > 0 && (
                    <tr className="border-b border-stone-100">
                      <td className="py-2 text-stone-500">국민연금 납입액</td>
                      <td className="py-2 text-right text-blue-500">− {fmt(result.pensionVal)}원</td>
                    </tr>
                  )}
                  {result.otherVal > 0 && (
                    <tr className="border-b border-stone-100">
                      <td className="py-2 text-stone-500">기타 소득공제</td>
                      <td className="py-2 text-right text-blue-500">− {fmt(result.otherVal)}원</td>
                    </tr>
                  )}
                  <tr>
                    <td className="py-2 font-bold text-stone-600">과세표준</td>
                    <td className="py-2 text-right font-bold text-stone-800">{fmt(result.taxBase)}원</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 3. 세액 */}
            <div>
              <p className="font-black text-stone-700 mb-2">③ 세액 계산</p>
              <table className="w-full">
                <tbody>
                  <tr className="border-b border-stone-100">
                    <td className="py-2 text-stone-500">산출세액 ({result.marginalRate}% 구간)</td>
                    <td className="py-2 text-right font-bold text-stone-700">{fmt(result.calculatedTax)}원</td>
                  </tr>
                  {result.workTaxCredit > 0 && (
                    <tr className="border-b border-stone-100">
                      <td className="py-2 text-stone-500">근로소득세액공제</td>
                      <td className="py-2 text-right text-blue-500">− {fmt(result.workTaxCredit)}원</td>
                    </tr>
                  )}
                  {result.annuityCredit > 0 && (
                    <tr className="border-b border-stone-100">
                      <td className="py-2 text-stone-500">연금저축·IRP 세액공제 ({result.annuityRatePct}%)</td>
                      <td className="py-2 text-right text-blue-500">− {fmt(result.annuityCredit)}원</td>
                    </tr>
                  )}
                  {result.childCredit > 0 && (
                    <tr className="border-b border-stone-100">
                      <td className="py-2 text-stone-500">자녀세액공제</td>
                      <td className="py-2 text-right text-blue-500">− {fmt(result.childCredit)}원</td>
                    </tr>
                  )}
                  <tr className="border-b border-stone-100">
                    <td className="py-2 text-stone-500">표준세액공제</td>
                    <td className="py-2 text-right text-blue-500">− {fmt(result.standardCredit)}원</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-2 font-bold text-stone-600">결정세액 (소득세)</td>
                    <td className="py-2 text-right font-bold text-stone-800">{fmt(result.finalTax)}원</td>
                  </tr>
                  <tr className="border-b border-stone-100">
                    <td className="py-2 text-stone-500">지방소득세 (10%)</td>
                    <td className="py-2 text-right text-orange-500">{fmt(result.localTax)}원</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-black text-stone-700">총 납부세액</td>
                    <td className="py-3 text-right font-black text-base text-green-600">{fmt(result.totalTax)}원</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 세율 요약 */}
            <div className="bg-stone-50 rounded-xl p-4 flex gap-6">
              <div className="text-center flex-1">
                <p className="text-stone-400 mb-0.5">실효세율</p>
                <p className="text-lg font-black text-green-600">{result.effectiveRate.toFixed(1)}%</p>
                <p className="text-[10px] text-stone-400">총납부/종합소득</p>
              </div>
              <div className="w-px bg-stone-200" />
              <div className="text-center flex-1">
                <p className="text-stone-400 mb-0.5">한계세율</p>
                <p className="text-lg font-black text-orange-500">{result.marginalRate}%</p>
                <p className="text-[10px] text-stone-400">과세표준 구간</p>
              </div>
              <div className="w-px bg-stone-200" />
              <div className="text-center flex-1">
                <p className="text-stone-400 mb-0.5">절세액</p>
                <p className="text-lg font-black text-blue-500">{fmt(result.totalTaxCredit)}원</p>
                <p className="text-[10px] text-stone-400">공제 합산</p>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* 안내 */}
      <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
        <h3 className="font-bold text-stone-600 mb-1.5">💡 계산 기준</h3>
        <p>2026년 귀속 종합소득세(2027년 5월 신고) 기준으로 계산됩니다. 신용카드·의료비·교육비 등 항목별 공제는 직접 합산하여 기타 소득공제란에 입력하세요. 이미 낸 세금(프리랜서 3.3% 등)을 넣으면 총 납부세액과 비교해 환급액이나 추가 납부액을 보여줍니다. 성실신고확인 대상, 금융소득 종합과세, 분리과세 소득은 반영되지 않습니다. 정확한 신고는 홈택스(hometax.go.kr) 또는 세무사에게 문의하세요.</p>
      </aside>
    </div>
  )
}
