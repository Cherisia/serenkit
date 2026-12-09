import { notFound } from 'next/navigation'
import CalcLayout from '@/components/calculator/CalcLayout'
import SalaryAmountDetail, { salaryFacts } from '@/components/calculator/SalaryAmountDetail'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'
import { SALARY_AMOUNTS, shortLabel, wonLabel } from '@/lib/salary'

// 연봉별 실수령액 페이지: /cal/salary/4000/ (만원 단위). 금액 목록은 lib/salary.js의 SALARY_AMOUNTS
export const dynamicParams = false
export const generateStaticParams = () => SALARY_AMOUNTS.map(a => ({ amount: String(a) }))

const MODIFIED = '2026-12-10'
const won = (n) => n.toLocaleString('ko-KR') + '원'
const man = (n) => Math.floor(n / 10000).toLocaleString('ko-KR') + '만 원'

function build(param) {
  const amount = Number(param)
  if (!SALARY_AMOUNTS.includes(amount)) return null
  const q = shortLabel(amount), label = wonLabel(amount)
  const { r, next, nextR, tax, insurance, byFamily } = salaryFacts(amount)
  const netMan = Math.floor(r.netSalary / 10000)

  const seo = {
    path: `/cal/salary/${amount}/`,
    ogPath: '/cal/salary/',
    name: `연봉 ${label} 실수령액`,
    title: `연봉 ${q} 실수령액 2026 - 월 ${netMan}만원`,
    description: `연봉 ${label}의 2026년 월 실수령액은 ${won(r.netSalary)}입니다. 4대보험과 소득세 공제 내역, 부양가족 수별 금액, 비슷한 연봉과의 차이를 표로 정리했습니다.`,
    intro: `연봉 ${label}을 받으면 2026년 기준 월 실수령액은 약 ${man(r.netSalary)}입니다.`,
    keywords: [`연봉 ${q} 실수령액`, `연봉 ${q} 월급`, `연봉 ${q} 세후`, `연봉 ${q} 월 실수령액`, `연봉 ${q}만원 실수령액`, '2026 연봉 실수령액', '연봉 실수령액 표'],
    alternateName: [`연봉 ${q} 실수령액`, `연봉 ${q} 월급`],
    features: ['연봉별 월·연 실수령액', '4대보험·소득세 공제 내역', '부양가족 수별 실수령액', '비슷한 연봉 실수령액 비교'],
    category: 'FinanceApplication',
    modified: MODIFIED,
  }

  const faqs = [
    { q: `연봉 ${label}이면 월 실수령액은 얼마인가요?`,
      a: `2026년 기준으로 연봉 ${label}의 세전 월급은 ${won(r.gross)}이고, 공제 후 월 실수령액은 ${won(r.netSalary)}입니다. 1년으로 합치면 ${won(r.annualNet)}을 받습니다. 부양가족 본인 1명, 비과세 수당이 없는 경우로 계산했습니다.` },
    { q: `연봉 ${label}의 4대보험료는 얼마인가요?`,
      a: `국민연금 ${won(r.breakdown[0].amount)}, 건강보험 ${won(r.breakdown[1].amount)}, 장기요양보험 ${won(r.breakdown[2].amount)}, 고용보험 ${won(r.breakdown[3].amount)}으로 매달 모두 ${won(insurance)}을 냅니다.` },
    { q: `연봉 ${label}이면 세금은 얼마나 떼나요?`,
      a: `간이세액표 기준으로 매달 소득세 ${won(r.breakdown[4].amount)}과 지방소득세 ${won(r.breakdown[5].amount)}, 합계 ${won(tax)}을 원천징수합니다. 1년이면 ${won(tax * 12)}이며, 실제 세금은 연말정산에서 확정됩니다.` },
    { q: '부양가족이 있으면 실수령액이 달라지나요?',
      a: `네. 공제대상가족이 본인 1명이면 월 ${won(byFamily[0].netSalary)}, 3명이면 월 ${won(byFamily[2].netSalary)}을 받습니다. 가족 수가 늘면 소득세가 줄고, 4대보험료는 그대로입니다.` },
    ...(next ? [{ q: `연봉 ${label}에서 ${wonLabel(next)}으로 오르면 실수령액은 얼마나 늘어나나요?`,
      a: `월 실수령액이 ${won(r.netSalary)}에서 ${won(nextR.netSalary)}으로 ${won(nextR.netSalary - r.netSalary)} 늘어납니다. 1년으로는 ${won(nextR.annualNet - r.annualNet)}이 늘어납니다.` }] : []),
  ]

  return { amount, seo, faqs }
}

export async function generateMetadata({ params }) {
  const page = build((await params).amount)
  return page ? pageMetadata(page.seo) : {}
}

export default async function Page({ params }) {
  const page = build((await params).amount)
  if (!page) notFound()
  const { amount, seo, faqs } = page
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <SalaryAmountDetail amount={amount} />
      </CalcLayout>
    </>
  )
}
