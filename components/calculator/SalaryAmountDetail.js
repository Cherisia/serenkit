// 연봉별 실수령액 페이지 본문 (/cal/salary/[만원]/). 서버에서 미리 계산해 정적 HTML로 내보낸다.
import Link from 'next/link'
import { calcAnnual, SALARY_AMOUNTS, TABLE_AMOUNTS, SALARY_BASIS_DATE, SALARY_SOURCES, salaryPath, shortLabel, wonLabel } from '@/lib/salary'

const won = (n) => n.toLocaleString('ko-KR') + '원'
const man = (n) => Math.floor(n / 10000).toLocaleString('ko-KR') + '만 원'
const pct = (part, total) => ((part / total) * 100).toFixed(1) + '%'

/** 계산 기준 안내 박스 끝에 붙는 기준일·출처 한 줄 (표 페이지도 같이 쓴다) */
export function SalaryBasis() {
  const [y, m, d] = SALARY_BASIS_DATE.split('-').map(Number)
  return (
    <p className="mt-2">
      기준일 <time dateTime={SALARY_BASIS_DATE}>{y}년 {m}월 {d}일</time> · 출처: {SALARY_SOURCES}.{' '}
      <Link href="/about/" className="underline underline-offset-2 hover:text-amber-600">계산 기준과 출처 보기</Link>
    </p>
  )
}

const CARD = 'bg-white border border-stone-200 rounded-2xl p-6'
const H2 = 'text-sm font-black text-stone-800 mb-5 pb-3 border-b-2'

/** 페이지 본문과 FAQ에서 같이 쓰는 숫자 */
export function salaryFacts(amount) {
  const r = calcAnnual(amount * 10000, 1)
  const idx = SALARY_AMOUNTS.indexOf(amount)
  const next = SALARY_AMOUNTS[idx + 1]
  const nextR = next && calcAnnual(next * 10000, 1)
  const tax = r.breakdown.filter(b => b.label.includes('소득세')).reduce((s, b) => s + b.amount, 0)
  const insurance = r.totalDeduction - tax
  const byFamily = [1, 2, 3, 4].map(n => ({ n, ...calcAnnual(amount * 10000, n) }))
  return { r, next, nextR, tax, insurance, byFamily }
}

export default function SalaryAmountDetail({ amount }) {
  const { r, next, nextR, tax, insurance, byFamily } = salaryFacts(amount)
  // 위아래 400만 원까지 100만 원 단위로 보여 주고, 페이지가 있는 금액만 링크한다
  const nearby = TABLE_AMOUNTS.filter(a => Math.abs(a - amount) <= 400)
  const calcLink = `/cal/salary/?gross=${amount * 10000}&dependents=1&mode=annual`

  return (
    <div className="space-y-4">

      {/* 핵심 결과 */}
      <section className={CARD}>
        <h2 className={`${H2} border-amber-400`}>연봉 {wonLabel(amount)} 실수령액 요약</h2>
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-xl p-4 text-center">
            <p className="text-xs text-stone-500 mb-1">월 실수령액</p>
            <p className="text-2xl font-black text-amber-600 leading-tight">{man(r.netSalary)}</p>
            <p className="text-xs text-stone-500 mt-0.5">{won(r.netSalary)}</p>
          </div>
          <div className="bg-stone-50 border border-stone-200 rounded-xl p-4 text-center">
            <p className="text-xs text-stone-500 mb-1">연 실수령액</p>
            <p className="text-2xl font-black text-stone-700 leading-tight">{man(r.annualNet)}</p>
            <p className="text-xs text-stone-500 mt-0.5">{won(r.annualNet)}</p>
          </div>
        </div>
        <p className="text-sm text-stone-600 leading-relaxed break-keep">
          연봉 {wonLabel(amount)}을 12개월로 나눈 세전 월급은 {won(r.gross)}입니다.
          여기서 4대보험 {won(insurance)}과 소득세·지방소득세 {won(tax)}을 합한 {won(r.totalDeduction)}이 매달 공제되어,
          통장에 들어오는 돈은 세전 월급의 {pct(r.netSalary, r.gross)}인 {won(r.netSalary)}입니다.
          (부양가족 본인 1명, 비과세 수당 없음 기준)
        </p>
      </section>

      {/* 공제 내역 */}
      <section className={CARD}>
        <h2 className={`${H2} border-orange-400`}>월·연 공제 내역</h2>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-stone-500 border-b border-stone-200">
              <th scope="col" className="py-2 text-left font-bold">항목</th>
              <th scope="col" className="py-2 text-right font-bold">월</th>
              <th scope="col" className="py-2 text-right font-bold">연</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-stone-100">
              <th scope="row" className="py-2.5 text-left font-normal text-stone-500">세전 급여</th>
              <td className="py-2.5 text-right font-bold text-stone-700">{won(r.gross)}</td>
              <td className="py-2.5 text-right font-bold text-stone-700">{won(r.annual)}</td>
            </tr>
            {r.breakdown.map(({ label, amount: a, color }) => (
              <tr key={label} className="border-b border-stone-100">
                <th scope="row" className="py-2.5 text-left font-normal text-stone-500">{label}</th>
                <td className={`py-2.5 text-right font-bold ${color}`}>{won(a)}</td>
                <td className={`py-2.5 text-right font-bold ${color}`}>{won(a * 12)}</td>
              </tr>
            ))}
            <tr className="border-b border-stone-100">
              <th scope="row" className="py-2.5 text-left font-black text-stone-600">총 공제액</th>
              <td className="py-2.5 text-right font-black text-stone-700">{won(r.totalDeduction)}</td>
              <td className="py-2.5 text-right font-black text-stone-700">{won(r.annualDeduction)}</td>
            </tr>
            <tr className="bg-amber-50">
              <th scope="row" className="py-2.5 px-1 text-left font-black text-amber-700">실수령액</th>
              <td className="py-2.5 px-1 text-right font-black text-amber-700">{won(r.netSalary)}</td>
              <td className="py-2.5 px-1 text-right font-black text-amber-700">{won(r.annualNet)}</td>
            </tr>
          </tbody>
        </table>
        {r.gross * 12 !== r.annual && (
          <p className="mt-3 text-xs text-stone-500 leading-relaxed break-keep">
            연 금액은 월 금액에 12를 곱한 값입니다. 세전 월급의 원 미만을 버려서 연봉과 {won(r.annual - r.gross * 12)} 차이가 납니다.
          </p>
        )}
      </section>

      {/* 부양가족별 */}
      <section className={CARD}>
        <h2 className={`${H2} border-emerald-400`}>부양가족 수별 월 실수령액</h2>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-stone-500 border-b border-stone-200">
              <th scope="col" className="py-2 text-left font-bold">공제대상가족 (본인 포함)</th>
              <th scope="col" className="py-2 text-right font-bold">월 소득세</th>
              <th scope="col" className="py-2 text-right font-bold">월 실수령액</th>
            </tr>
          </thead>
          <tbody>
            {byFamily.map(f => (
              <tr key={f.n} className="border-b border-stone-100 last:border-none">
                <th scope="row" className="py-2.5 text-left font-normal text-stone-500">{f.n}명</th>
                <td className="py-2.5 text-right text-stone-600">{won(f.breakdown[4].amount)}</td>
                <td className="py-2.5 text-right font-bold text-stone-700">{won(f.netSalary)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs text-stone-500 leading-relaxed break-keep">
          공제대상가족이 늘면 매달 떼는 소득세가 줄어듭니다. 4대보험료는 가족 수와 관계없이 같습니다.
        </p>
      </section>

      {/* 비슷한 연봉 */}
      <section className={CARD}>
        <h2 className={`${H2} border-sky-400`}>비슷한 연봉 실수령액 비교</h2>
        <table className="w-full text-xs">
          <thead>
            <tr className="text-stone-500 border-b border-stone-200">
              <th scope="col" className="py-2 text-left font-bold">연봉</th>
              <th scope="col" className="py-2 text-right font-bold">월 실수령액</th>
              <th scope="col" className="py-2 text-right font-bold">연 실수령액</th>
            </tr>
          </thead>
          <tbody>
            {nearby.map(a => {
              const x = calcAnnual(a * 10000, 1)
              const cur = a === amount
              return (
                <tr key={a} className={`border-b border-stone-100 last:border-none ${cur ? 'bg-amber-50' : ''}`}>
                  <th scope="row" className="py-2.5 px-1 text-left font-normal">
                    {cur
                      ? <span className="font-black text-amber-700">{wonLabel(a)}</span>
                      : !SALARY_AMOUNTS.includes(a)
                      ? <span className="text-stone-600">{wonLabel(a)}</span>
                      : <Link href={salaryPath(a)} className="text-stone-600 underline underline-offset-2 hover:text-amber-600">{wonLabel(a)}</Link>}
                  </th>
                  <td className={`py-2.5 px-1 text-right ${cur ? 'font-black text-amber-700' : 'text-stone-600'}`}>{won(x.netSalary)}</td>
                  <td className={`py-2.5 px-1 text-right ${cur ? 'font-black text-amber-700' : 'text-stone-600'}`}>{man(x.annualNet)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
        {next && (
          <p className="mt-3 text-xs text-stone-500 leading-relaxed break-keep">
            연봉이 {wonLabel(amount)}에서 {wonLabel(next)}으로 오르면 월 실수령액은 {won(nextR.netSalary - r.netSalary)},
            1년에 {won(nextR.annualNet - r.annualNet)} 늘어납니다.
          </p>
        )}
        <Link href="/cal/salary/table/" className="block mt-4 text-center text-xs font-bold text-stone-600 border border-stone-200 rounded-xl py-2.5 hover:border-amber-300 hover:text-amber-600">
          2026 연봉 실수령액 표 전체 보기
        </Link>
      </section>

      {/* 다른 연봉 페이지 */}
      <section className={CARD}>
        <h2 className={`${H2} border-violet-400`}>다른 연봉 실수령액 보기</h2>
        <ul className="grid grid-cols-2 sm:grid-cols-5 gap-2 list-none p-0">
          {SALARY_AMOUNTS.map(a => (
            <li key={a}>
              {a === amount
                ? <span aria-current="true" className="block text-center bg-amber-50 border border-amber-300 text-xs font-black text-amber-700 rounded-xl py-2.5">연봉 {shortLabel(a)}</span>
                : <Link href={salaryPath(a)} className="block text-center bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 text-xs font-bold text-stone-600 hover:text-amber-600 rounded-xl py-2.5 transition-all">연봉 {shortLabel(a)}</Link>}
            </li>
          ))}
        </ul>
      </section>

      <Link href={calcLink}
        className="block w-full text-center bg-amber-400 hover:bg-amber-500 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
        부양가족·월급 조건을 바꿔 다시 계산하기
      </Link>

      <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
        <h3 className="font-bold text-stone-600 mb-1.5">💡 계산 기준 안내 (2026년)</h3>
        <p>연봉을 12로 나눈 월급에 국민연금 4.75%(월 소득 659만 원까지), 건강보험 3.595%, 장기요양 건강보험료의 13.14%, 고용보험 0.9%를 적용했습니다. 소득세는 2026년 근로소득 간이세액표 100% 기준입니다. 식대 등 비과세 수당과 8~20세 자녀 추가 공제는 반영하지 않았고, 실제 1년 세금은 연말정산 결과에 따라 달라질 수 있습니다.</p>
        <SalaryBasis />
      </aside>
    </div>
  )
}
