import CalcLayout from '@/components/calculator/CalcLayout'
import CarTaxCalc from '@/components/calculator/CarTaxCalc'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/cal/car-tax/',
  name: "자동차세 계산기",
  title: "자동차세 계산기 2026 - 배기량·차령별 자동차세",
  description: "배기량과 최초 등록 연도를 넣으면 1년 자동차세와 지방교육세를 계산하는 자동차세 계산기입니다. 차령에 따른 경감률과 6월·12월 고지 금액, 전기차 자동차세도 함께 확인할 수 있습니다.",
  intro: "배기량과 최초 등록 연도를 넣으면 차령 경감까지 반영한 2026년 자동차세를 바로 계산할 수 있습니다.",
  keywords: ["자동차세 계산기", "자동차세 계산", "자동차세", "배기량별 자동차세", "전기차 자동차세", "차령 경감", "2026 자동차세"],
  alternateName: ["자동차세 조회 계산기", "배기량 자동차세 계산기"],
  features: ["배기량별 자동차세 계산", "차령 경감 반영", "지방교육세 계산", "전기차 자동차세"],
  category: 'FinanceApplication',
  modified: '2026-12-09',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: "2000cc 자동차세는 얼마인가요?", a: "1,998cc 승용차는 cc당 200원이라 399,600원에 지방교육세 30% 119,880원을 더해 1년에 519,480원입니다(차령 2년 이하 기준). 6월과 12월에 절반씩 259,740원이 고지됩니다." },
  { q: "차가 오래되면 자동차세가 줄어드나요?", a: "차령 3년부터 해마다 5%씩 줄어 12년 이상이면 50%까지 경감됩니다. 2020년에 등록한 1,598cc 차는 2026년 차령 7년으로 25% 경감되어 연 218,120원입니다." },
  { q: "전기차 자동차세는 얼마인가요?", a: "전기차와 수소차는 배기량과 관계없이 연 10만 원이고 지방교육세 3만 원을 더해 13만 원입니다. 정액 과세라 차령 경감은 적용되지 않습니다." },
  { q: "자동차세는 언제 내나요?", a: "1년 치를 6월(1~6월분)과 12월(7~12월분)에 나눠 냅니다. 1월에 1년 치를 한꺼번에 내는 연납을 신청하면 일부를 공제받을 수 있습니다." },
  { q: "배기량별 세율은 어떻게 되나요?", a: "비영업용 승용차는 1,000cc 이하 cc당 80원, 1,600cc 이하 140원, 1,600cc 초과 200원입니다. 여기에 자동차세의 30%가 지방교육세로 붙습니다." },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <CarTaxCalc />
      </CalcLayout>
    </>
  )
}
