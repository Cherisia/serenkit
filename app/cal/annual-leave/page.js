import CalcLayout from '@/components/calculator/CalcLayout'
import AnnualLeaveCalc from '@/components/calculator/AnnualLeaveCalc'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/cal/annual-leave/',
  name: "연차 계산기",
  title: "연차 계산기 2026 - 연차 일수·연차수당 계산",
  description: "입사일을 넣으면 올해 발생한 연차 일수와 1년 미만 월차를 알려주는 연차 계산기입니다. 근속연수별 연차표와 월급으로 계산한 미사용 연차수당도 함께 확인할 수 있습니다.",
  intro: "입사일과 기준일을 넣으면 근속연수에 맞는 연차 일수와 미사용 연차수당을 바로 계산할 수 있습니다.",
  keywords: ["연차 계산기", "연차 계산", "연차수당 계산", "연차 일수", "근속연수별 연차", "1년 미만 연차", "연차수당 계산기"],
  alternateName: ["연차 일수 계산기", "연차수당 계산기"],
  features: ["근속연수별 연차 일수 계산", "1년 미만 월차 계산", "미사용 연차수당 계산", "연차 발생표"],
  category: 'FinanceApplication',
  modified: '2026-12-09',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: "연차는 며칠 생기나요?", a: "1년 동안 80% 이상 출근하면 15일이 생기고, 3년 이상 근무하면 2년마다 1일씩 늘어 최대 25일까지 받습니다(근로기준법 제60조). 예를 들어 근속 3년이면 16일, 5년이면 17일, 21년 이상이면 25일입니다." },
  { q: "입사 1년 미만이면 연차가 없나요?", a: "1년 미만 근로자도 1개월 개근할 때마다 1일씩, 최대 11일의 연차가 생깁니다. 이 11일은 입사일부터 1년 안에 써야 하고, 1년을 채우면 15일이 따로 생깁니다." },
  { q: "미사용 연차수당은 어떻게 계산하나요?", a: "통상시급 × 8시간 × 남은 연차 일수로 계산합니다. 통상시급은 월 통상임금을 209시간(주 40시간 기준)으로 나눈 값이며, 월급 300만 원에 남은 연차가 5일이면 약 57만 4천 원입니다." },
  { q: "연차는 입사일 기준인가요, 회계연도 기준인가요?", a: "법은 입사일 기준이지만, 회사가 취업규칙으로 1월 1일 같은 회계연도 기준을 쓸 수 있습니다. 회계연도 기준이라도 퇴사할 때 입사일 기준보다 적게 받았다면 그 차이를 정산해야 합니다." },
  { q: "5인 미만 사업장도 연차가 있나요?", a: "상시 근로자 5인 미만 사업장에는 연차 규정(근로기준법 제60조)이 적용되지 않아 법정 연차가 없습니다. 회사가 근로계약이나 취업규칙으로 따로 주는 경우에만 받을 수 있습니다." },
  { q: "주 15시간 미만 아르바이트도 연차가 생기나요?", a: "1주 소정근로시간이 15시간 미만인 초단시간 근로자에게는 연차가 생기지 않습니다. 15시간 이상이면 근무 시간에 비례해 연차가 생깁니다." },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <AnnualLeaveCalc />
      </CalcLayout>
    </>
  )
}
