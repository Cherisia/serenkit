import CalcLayout from '@/components/calculator/CalcLayout'
import FreelancerCalc from '@/components/calculator/FreelancerCalc'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/cal/freelancer/',
  name: "3.3% 계산기",
  title: "3.3% 계산기 - 프리랜서 세금·실수령액 계산",
  description: "프리랜서·알바 급여에서 떼는 3.3% 세금과 실수령액을 계산하는 3.3% 계산기입니다. 받고 싶은 금액으로 세전 금액을 역산하고, 강연료·원고료의 기타소득 8.8%도 계산할 수 있습니다.",
  intro: "지급액을 넣으면 3.3% 원천징수 세금과 실수령액을, 실수령액을 넣으면 세전 금액을 바로 계산할 수 있습니다.",
  keywords: ["3.3% 계산기", "3.3 계산기", "프리랜서 세금 계산", "3.3% 세금", "프리랜서 실수령액", "8.8% 계산기", "기타소득세 계산", "사업소득 원천징수"],
  alternateName: ["프리랜서 세금 계산기", "8.8% 계산기"],
  features: ["3.3% 원천징수 계산", "실수령액에서 세전 금액 역산", "기타소득 8.8% 계산", "소액부징수·과세최저한 반영"],
  category: 'FinanceApplication',
  modified: '2026-12-09',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: "3.3% 세금은 어떻게 계산하나요?", a: "지급액의 3%를 소득세로, 그 소득세의 10%(지급액의 0.3%)를 지방소득세로 떼어 모두 3.3%를 원천징수합니다. 100만 원을 받으면 33,000원을 떼고 967,000원을 받습니다." },
  { q: "실수령액 100만 원을 받으려면 세전으로 얼마여야 하나요?", a: "3.3% 사업소득 기준으로 세전 1,034,120원이면 세금 34,120원을 떼고 정확히 100만 원을 받습니다. 계산 방식에서 실수령액으로 역산을 고르면 원하는 금액을 바로 찾을 수 있습니다." },
  { q: "8.8%는 3.3%와 무엇이 다른가요?", a: "8.8%는 강연료·원고료처럼 일시적인 기타소득에 적용합니다. 필요경비 60%를 뺀 금액에 소득세 20%와 지방소득세를 매기므로 지급액의 8.8%가 되며, 100만 원이면 88,000원을 뗍니다." },
  { q: "떼인 3.3%는 돌려받을 수 있나요?", a: "다음 해 5월 종합소득세를 신고하면서 실제 세금을 다시 계산합니다. 소득이 적거나 경비가 많으면 미리 낸 3.3%의 일부나 전부를 환급받고, 소득이 많으면 더 낼 수도 있습니다." },
  { q: "적은 금액도 3.3%를 떼나요?", a: "사업소득은 소득세가 1,000원 미만, 즉 지급액이 약 33,000원 이하면 떼지 않습니다(소액부징수). 기타소득은 필요경비를 뺀 금액이 건당 5만 원 이하, 즉 지급액 125,000원 이하면 과세하지 않습니다." },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <FreelancerCalc />
      </CalcLayout>
    </>
  )
}
