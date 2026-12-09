import CalcLayout from '@/components/calculator/CalcLayout'
import DischargeCalc from '@/components/calculator/DischargeCalc'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/cal/discharge/',
  name: "전역일 계산기",
  title: "전역일 계산기 - 군대 전역 날짜·복무율",
  description: "입대일과 군별 복무 형태를 고르면 전역일과 남은 날, 복무 진행률을 계산하는 전역일 계산기입니다. 육군·해군·공군·해병대와 사회복무요원의 복무 기간을 반영하고 25%·50%·75% 날짜도 보여줍니다.",
  intro: "입대일과 복무 형태를 고르면 전역일과 남은 날, 현재 복무 진행률을 바로 계산할 수 있습니다.",
  keywords: ["전역일 계산기", "전역일 계산", "군대 전역일", "전역 날짜", "복무율 계산", "육군 전역일", "공군 전역일", "사회복무요원 소집해제일"],
  alternateName: ["군대 전역일 계산기", "소집해제일 계산기"],
  features: ["전역일 계산", "남은 복무일 계산", "복무 진행률", "군별 복무 기간 반영"],
  category: 'UtilitiesApplication',
  modified: '2026-12-09',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: "군별 복무 기간은 얼마인가요?", a: "육군과 해병대는 18개월, 해군은 20개월, 공군은 21개월입니다. 상근예비역은 18개월, 사회복무요원은 21개월입니다." },
  { q: "전역일은 어떻게 계산하나요?", a: "입대일에 복무 개월 수를 더한 날의 전날이 전역일입니다. 2025년 1월 6일에 육군으로 입대하면 18개월 뒤인 2026년 7월 6일의 전날, 2026년 7월 5일에 전역합니다." },
  { q: "휴가를 쓰면 전역일이 바뀌나요?", a: "정기휴가와 포상휴가는 복무 기간에 포함되므로 전역일이 바뀌지 않습니다. 말년휴가를 전역일에 붙여 쓰면 부대에 머무는 마지막 날이 앞당겨질 뿐입니다." },
  { q: "복무 진행률은 어떻게 계산하나요?", a: "입대일부터 오늘까지 복무한 날수를 입대일부터 전역일까지의 전체 일수로 나눈 비율입니다. 소수점 첫째 자리까지 보여줍니다." },
  { q: "사회복무요원 소집해제일도 계산되나요?", a: "복무 형태에서 사회복무요원(21개월)을 고르면 소집일 기준으로 소집해제일을 계산합니다. 복무 연장이나 조기 해제 사유가 있으면 실제 날짜와 다를 수 있습니다." },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <DischargeCalc />
      </CalcLayout>
    </>
  )
}
