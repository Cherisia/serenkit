import CalcLayout from '@/components/calculator/CalcLayout'
import SalaryCalc from '@/components/calculator/SalaryCalc'
import JsonLd from '@/components/share/JsonLd'
import Link from 'next/link'
import { pageMetadata, toolJsonLd } from '@/lib/seo'
import { monthlyPath, salaryPath, shortLabel } from '@/lib/salary'
import { QuickLinks } from '@/components/calculator/DetailParts'

const seo = {
  path: '/cal/salary/',
  name: '연봉·월급 실수령액 계산기',
  title: '연봉 계산기·월급 계산기 2026 - 실수령액 계산',
  description: '연봉이나 월급을 넣으면 세금과 4대보험을 뗀 실수령액을 알려주는 연봉 계산기입니다. 2026년 국민연금 4.75%, 건강보험 3.595%와 간이세액표를 반영해 공제 내역까지 볼 수 있습니다.',
  intro: '연봉이나 월급을 넣으면 2026년 4대보험과 세금을 뗀 실수령액을 바로 계산할 수 있습니다.',
  keywords: ['연봉 계산기', '월급 계산기', '실수령액 계산기', '연봉 실수령액', '월급 실수령액', '세후 계산기', '4대보험 계산기', '2026 연봉 계산기'],
  alternateName: ['연봉 계산기', '월급 계산기', '실수령액 계산기'],
  features: ['연봉·월급 실수령액 계산', '국민연금·건강보험·고용보험 공제 계산', '소득세·지방소득세 계산', '부양가족과 비과세 반영'],
  category: 'FinanceApplication',
  modified: '2026-12-10',
}

export const metadata = pageMetadata(seo)

// 자주 찾는 연봉 (연봉별 실수령액 페이지 바로가기)
const POPULAR = [2500, 3000, 3500, 4000, 4500, 5000, 5500, 6000, 7000, 8000, 9000, 10000]

const faqs = [
  { q: '월급 실수령액이란 무엇인가요?', a: '세전 월급에서 4대보험(국민연금·건강보험·장기요양보험·고용보험)과 소득세·지방소득세를 공제하고 실제로 통장에 입금되는 금액입니다. 같은 연봉이라도 부양가족 수, 비과세 수당 여부에 따라 실수령액이 달라질 수 있어요.' },
  { q: '4대보험 요율이 어떻게 되나요?', a: '2026년 기준으로 근로자가 내는 비율은 국민연금 4.75%, 건강보험 3.595%, 장기요양보험 건강보험료의 13.14%, 고용보험 0.9%입니다. 회사도 이에 해당하는 보험료를 따로 부담하므로 실제 회사가 부담하는 총비용은 세전 월급보다 훨씬 큽니다.' },
  { q: '부양가족 수가 왜 중요한가요?', a: '부양가족 수에 따라 인적공제가 달라져 소득세가 줄어듭니다. 본인만 있으면 1명, 배우자나 자녀가 있으면 해당 인원을 포함해 입력하세요. 부양가족이 많을수록 원천징수 소득세가 낮아져 월 실수령액이 늘어납니다.' },
  { q: '연봉에서 월급을 어떻게 계산하나요?', a: '연봉을 12로 나누면 세전 월급이 됩니다. 이 계산기에서 [연봉으로 계산]을 고르면 자동으로 나눠 계산해요. 예를 들어 연봉 4,000만 원이라면 세전 월급은 약 333만 원이에요. 상여금이 연봉에 포함된 경우 실제 매월 지급액은 다를 수 있으니 근로계약서를 확인하세요.' },
  { q: '비과세 수당에는 어떤 것들이 있나요?', a: '월 20만 원 이하 식대, 월 20만 원 이하 자가운전보조금, 출산·보육수당(6세 이하 자녀, 월 20만 원 이하) 등이 대표적인 비과세 항목이에요. 비과세 수당은 4대보험료와 소득세 산정 기준에서 제외되어 실수령액이 높아집니다.' },
  { q: '소득세는 어떻게 계산되나요?', a: '근로소득에서 근로소득공제를 뺀 후 인적공제·각종 특별공제를 적용해 과세표준을 구합니다. 이후 6%~45%의 누진세율을 적용하고, 근로소득세액공제를 차감해 최종 소득세가 결정됩니다. 지방소득세는 소득세의 10%가 추가로 부과됩니다.' },
  { q: '국민연금 상한액이 있나요?', a: '네, 국민연금 기준소득월액에는 상한과 하한이 있습니다. 월급이 상한액을 초과해도 국민연금은 상한액 기준으로만 계산됩니다. 2026년 7월부터 2027년 6월까지 상한액은 659만 원, 하한액은 41만 원이에요.' },
  { q: '계산 결과와 실제 급여명세서가 다른 이유는 무엇인가요?', a: '이 계산기는 표준 공제 기준으로 산출한 참고용 금액이에요. 실제 급여명세서는 회사별 공제 항목(조합비, 사내 대출 상환, 식비 공제 등)이나 근로소득 간이세액 조견표 적용 방식에 따라 차이가 날 수 있습니다.' },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <SalaryCalc />
        <section className="mt-4 bg-white border border-stone-200 rounded-2xl p-6">
          <h2 className="text-sm font-black text-stone-800 mb-4 pb-3 border-b-2 border-sky-400">연봉별 실수령액 바로 보기</h2>
          <ul className="grid grid-cols-3 gap-2 list-none p-0">
            {POPULAR.map(a => (
              <li key={a}>
                <Link href={salaryPath(a)}
                  className="block text-center bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 text-xs font-bold text-stone-600 hover:text-amber-600 rounded-xl py-2.5 transition-all">
                  연봉 {shortLabel(a)}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/cal/salary/table/" className="block mt-3 text-center text-xs font-bold text-stone-600 border border-stone-200 rounded-xl py-2.5 hover:border-amber-300 hover:text-amber-600">
            2026 연봉 실수령액 표 전체 보기
          </Link>
        </section>
        <QuickLinks title="월급별 실수령액 바로 보기" cols={4} links={[200, 250, 300, 350, 400, 450, 500, 600].map(m => ({ href: monthlyPath(m), label: `월급 ${m}` }))} />
      </CalcLayout>
    </>
  )
}
