import CalcLayout from '@/components/calculator/CalcLayout'
import SocialInsuranceCalc from '@/components/calculator/SocialInsuranceCalc'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/cal/insurance/',
  name: "4대보험 계산기",
  title: "4대보험 계산기 2026 - 근로자·사업주 부담금",
  description: "월급을 넣으면 국민연금, 건강보험, 장기요양보험, 고용보험료를 근로자와 사업주 몫으로 나눠 계산하는 4대보험 계산기입니다. 2026년 요율과 회사 규모별 고용보험, 산재보험까지 반영합니다.",
  intro: "월 보수를 넣으면 2026년 요율로 근로자와 사업주가 내는 4대보험료를 항목별로 계산할 수 있습니다.",
  keywords: ["4대보험 계산기", "4대보험 계산", "4대보험료 계산", "사업주 4대보험", "국민연금 계산", "건강보험료 계산", "고용보험료 계산", "2026 4대보험 요율"],
  alternateName: ["4대보험료 계산기", "사대보험 계산기"],
  features: ["근로자 부담금 계산", "사업주 부담금 계산", "회사 규모별 고용보험 요율", "산재보험료 계산"],
  category: 'FinanceApplication',
  modified: '2026-12-09',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: "2026년 4대보험 요율은 얼마인가요?", a: "국민연금 9.5%(근로자·사업주 각 4.75%), 건강보험 7.19%(각 3.595%), 장기요양보험은 건강보험료의 13.14%, 고용보험 실업급여는 1.8%(각 0.9%)입니다. 산재보험은 업종별 요율을 사업주가 모두 냅니다." },
  { q: "월급 300만 원이면 4대보험료는 얼마인가요?", a: "근로자는 국민연금 142,500원, 건강보험 107,850원, 장기요양보험 14,170원, 고용보험 27,000원으로 모두 291,520원을 냅니다. 사업주는 150인 미만 기업 기준으로 산재보험을 빼고 299,020원을 냅니다." },
  { q: "사업주가 근로자보다 더 많이 내는 이유는 무엇인가요?", a: "고용보험 중 고용안정·직업능력개발사업 보험료(0.25~0.85%)와 산재보험료는 사업주만 내기 때문입니다. 나머지 국민연금·건강보험·장기요양·실업급여 보험료는 절반씩 나눠 냅니다." },
  { q: "국민연금에 상한액이 있나요?", a: "국민연금은 기준소득월액 상한(659만 원)과 하한(41만 원) 사이에서만 계산합니다. 월급이 1,000만 원이어도 659만 원을 기준으로 보험료를 내므로 근로자 부담은 313,020원을 넘지 않습니다." },
  { q: "비과세 식대도 4대보험에 포함되나요?", a: "월 20만 원까지의 식대처럼 비과세 소득은 보수에서 빠지므로 4대보험료 계산에 넣지 않습니다. 월 보수 칸에는 비과세를 뺀 금액을 넣으세요." },
  { q: "주 15시간 미만 아르바이트도 4대보험에 가입하나요?", a: "월 60시간(주 15시간) 미만 근로자는 국민연금·건강보험·고용보험 적용에서 원칙적으로 빠지고, 산재보험만 적용됩니다. 다만 3개월 이상 계속 일하면 고용보험은 가입할 수 있습니다." },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <SocialInsuranceCalc />
      </CalcLayout>
    </>
  )
}
