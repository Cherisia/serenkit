import CalcLayout from '@/components/calculator/CalcLayout'
import AcquisitionTaxCalc from '@/components/calculator/AcquisitionTaxCalc'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/cal/acquisition-tax/',
  name: "취득세 계산기",
  title: "취득세 계산기 2026 - 아파트·주택 취득세율",
  description: "매매가와 주택 수, 조정대상지역 여부를 넣으면 주택 취득세와 지방교육세, 농어촌특별세를 계산하는 취득세 계산기입니다. 6억~9억 구간 세율과 다주택 중과세율도 반영합니다.",
  intro: "주택 매매가와 보유 주택 수를 넣으면 2026년 세율로 취득세와 부가세목 합계를 바로 계산할 수 있습니다.",
  keywords: ["취득세 계산기", "취득세 계산", "아파트 취득세", "주택 취득세율", "취득세율", "다주택 취득세 중과", "2026 취득세"],
  alternateName: ["아파트 취득세 계산기", "주택 취득세 계산기"],
  features: ["주택 취득세 계산", "6억~9억 구간 세율 계산", "다주택 중과세율 반영", "지방교육세·농어촌특별세 계산"],
  category: 'FinanceApplication',
  modified: '2026-12-09',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: "5억 원 아파트 취득세는 얼마인가요?", a: "1주택이고 전용 85㎡ 이하라면 취득세 1% 500만 원에 지방교육세 0.1% 50만 원을 더해 모두 550만 원입니다. 85㎡를 넘으면 농어촌특별세 0.2% 100만 원이 더 붙습니다." },
  { q: "6억~9억 원 주택의 취득세율은 어떻게 계산하나요?", a: "(취득가액 × 2 ÷ 3억 원 − 3)%를 소수점 넷째 자리까지 적용합니다. 7억 5천만 원이면 2%가 되어 취득세는 1,500만 원입니다." },
  { q: "2주택자도 취득세가 중과되나요?", a: "조정대상지역에 있는 주택을 사서 2주택이 되면 8%, 3주택 이상이면 12%가 적용됩니다. 조정대상지역이 아니면 2주택까지는 기본세율이고 3주택 8%, 4주택 이상 12%입니다." },
  { q: "지방교육세와 농어촌특별세는 무엇인가요?", a: "지방교육세는 취득세율의 10%(중과 시 0.4%)로 함께 내는 세금이고, 농어촌특별세는 전용 85㎡를 넘는 주택에만 0.2%(중과 시 0.6%·1.0%) 붙습니다." },
  { q: "취득세는 언제까지 내야 하나요?", a: "잔금일 등 취득일부터 60일 안에 관할 시·군·구청에 신고하고 내야 합니다. 기한을 넘기면 신고불성실 가산세와 납부지연 가산세가 붙습니다." },
  { q: "생애최초 주택 감면도 계산되나요?", a: "이 계산기는 생애최초 주택 구입 감면, 일시적 2주택 특례, 증여·상속 취득은 반영하지 않습니다. 감면 대상이라면 위택스나 관할 구청에서 정확한 세액을 확인하세요." },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <AcquisitionTaxCalc />
      </CalcLayout>
    </>
  )
}
