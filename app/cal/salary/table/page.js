import Link from 'next/link'
import CalcLayout from '@/components/calculator/CalcLayout'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, infoJsonLd } from '@/lib/seo'
import { SalaryBasis } from '@/components/calculator/SalaryAmountDetail'
import { calcAnnual, SALARY_AMOUNTS, TABLE_AMOUNTS, SALARY_BASIS_DATE, salaryPath, wonLabel } from '@/lib/salary'

const seo = {
  path: '/cal/salary/table/',
  name: '2026 연봉 실수령액 표',
  title: '연봉 실수령액 표 2026 - 연봉별 월급 세후 금액',
  description: '연봉 2,500만 원부터 8,000만 원까지 2026년 월 실수령액과 연 실수령액, 월 공제액을 한 표로 정리했습니다. 4대보험 요율과 간이세액표를 반영했습니다.',
  intro: '연봉 2,500만 원부터 8,000만 원까지 2026년 월 실수령액을 한눈에 비교할 수 있습니다.',
  keywords: ['연봉 실수령액 표', '2026 연봉 실수령액 표', '연봉별 실수령액', '연봉 월급 환산표', '세후 연봉 표', '연봉 실수령액'],
  modified: SALARY_BASIS_DATE,
}

export const metadata = pageMetadata(seo)

const won = (n) => n.toLocaleString('ko-KR') + '원'
const ROWS = TABLE_AMOUNTS.map(a => ({ a, ...calcAnnual(a * 10000, 1) }))
const row = (a) => ROWS.find(r => r.a === a)

const GROUPS = [
  ['2,500만~3,900만 원', 2500, 3900],
  ['4,000만~5,900만 원', 4000, 5900],
  ['6,000만~8,000만 원', 6000, 8000],
]

const faqs = [
  { q: '연봉 실수령액 표는 어떤 기준으로 계산했나요?',
    a: '연봉을 12로 나눈 세전 월급에 2026년 4대보험 근로자 부담 요율(국민연금 4.75%, 건강보험 3.595%, 장기요양 건강보험료의 13.14%, 고용보험 0.9%)과 2026년 근로소득 간이세액표를 적용했습니다. 부양가족은 본인 1명, 비과세 수당은 없는 것으로 계산했습니다.' },
  { q: '연봉 3,000만 원, 4,000만 원, 5,000만 원의 월 실수령액은 얼마인가요?',
    a: `2026년 기준으로 연봉 3,000만 원은 월 ${won(row(3000).netSalary)}, 4,000만 원은 월 ${won(row(4000).netSalary)}, 5,000만 원은 월 ${won(row(5000).netSalary)}을 받습니다.` },
  { q: '연봉 6,000만 원과 8,000만 원의 월 실수령액은 얼마인가요?',
    a: `2026년 기준으로 연봉 6,000만 원은 월 ${won(row(6000).netSalary)}, 8,000만 원은 월 ${won(row(8000).netSalary)}을 받습니다. 1년 실수령액은 각각 ${won(row(6000).annualNet)}, ${won(row(8000).annualNet)}입니다.` },
  { q: '연봉이 오를수록 공제 비율이 커지는 이유는 무엇인가요?',
    a: '소득세는 소득이 많을수록 높은 세율이 적용되는 누진 구조이기 때문입니다. 반대로 국민연금은 월 소득 659만 원까지만 부과되므로, 고소득 구간에서는 소득세 비중이 커집니다.' },
  { q: '내 연봉이 표에 없으면 어떻게 계산하나요?',
    a: '연봉·월급 실수령액 계산기에 금액을 직접 넣으면 원 단위로 계산할 수 있습니다. 부양가족 수도 바꿔서 계산해 볼 수 있습니다.' },
]

export default function Page() {
  return (
    <>
      <JsonLd data={infoJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <div className="space-y-4">
          {GROUPS.map(([label, min, max]) => (
            <section key={label} className="bg-white border border-stone-200 rounded-2xl p-6">
              <h2 className="text-sm font-black text-stone-800 mb-4 pb-3 border-b-2 border-amber-400">연봉 {label}</h2>
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-stone-500 border-b border-stone-200">
                    <th scope="col" className="py-2 text-left font-bold">연봉</th>
                    <th scope="col" className="py-2 text-right font-bold">월 실수령액</th>
                    <th scope="col" className="py-2 text-right font-bold">월 공제액</th>
                    <th scope="col" className="py-2 text-right font-bold">연 실수령액</th>
                  </tr>
                </thead>
                <tbody>
                  {ROWS.filter(r => r.a >= min && r.a <= max).map(r => (
                    <tr key={r.a} className="border-b border-stone-100 last:border-none">
                      <th scope="row" className="py-2 text-left font-normal">
                        {SALARY_AMOUNTS.includes(r.a)
                          ? <Link href={salaryPath(r.a)} className="font-bold text-stone-700 underline underline-offset-2 hover:text-amber-600">{wonLabel(r.a)}</Link>
                          : <span className="text-stone-600">{wonLabel(r.a)}</span>}
                      </th>
                      <td className="py-2 text-right font-bold text-amber-700">{won(r.netSalary)}</td>
                      <td className="py-2 text-right text-stone-500">{won(r.totalDeduction)}</td>
                      <td className="py-2 text-right text-stone-600">{Math.floor(r.annualNet / 10000).toLocaleString('ko-KR')}만 원</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}

          <Link href="/cal/salary/"
            className="block w-full text-center bg-amber-400 hover:bg-amber-500 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
            내 연봉으로 직접 계산하기
          </Link>

          <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
            <h3 className="font-bold text-stone-600 mb-1.5">💡 계산 기준 안내 (2026년)</h3>
            <p>부양가족 본인 1명, 비과세 수당 없음 기준입니다. 국민연금 4.75%(월 소득 659만 원까지), 건강보험 3.595%, 장기요양 건강보험료의 13.14%, 고용보험 0.9%와 2026년 근로소득 간이세액표 100%를 적용했습니다. 밑줄 친 연봉을 누르면 공제 내역과 부양가족 수별 실수령액을 볼 수 있습니다. 연 실수령액은 월 실수령액에 12를 곱한 값입니다.</p>
            <SalaryBasis />
          </aside>
        </div>
      </CalcLayout>
    </>
  )
}
