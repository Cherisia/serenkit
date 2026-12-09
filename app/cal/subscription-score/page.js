import CalcLayout from '@/components/calculator/CalcLayout'
import SubscriptionCalc from '@/components/calculator/SubscriptionCalc'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/cal/subscription-score/',
  name: "청약 가점 계산기",
  title: "청약 가점 계산기 - 무주택·부양가족 점수",
  description: "무주택 기간, 부양가족 수, 청약통장 가입 기간을 고르면 아파트 청약 가점을 계산하는 청약 가점 계산기입니다. 84점 만점 가운데 항목별로 몇 점을 받는지 막대그래프로 함께 확인할 수 있습니다.",
  intro: "무주택 기간과 부양가족 수, 청약통장 가입 기간을 고르면 84점 만점 청약 가점을 바로 계산할 수 있습니다.",
  keywords: ["청약 가점 계산기", "청약 가점 계산", "청약 점수 계산", "청약 가점", "무주택 기간 점수", "부양가족 점수", "청약통장 가입기간 점수"],
  alternateName: ["청약 점수 계산기", "청약가점 계산기"],
  features: ["청약 가점 계산", "무주택 기간 점수", "부양가족 수 점수", "청약통장 가입 기간 점수"],
  category: 'FinanceApplication',
  modified: '2026-12-09',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: "청약 가점은 몇 점 만점인가요?", a: "무주택 기간 32점, 부양가족 수 35점, 청약통장 가입 기간 17점을 더해 84점 만점입니다. 부양가족 비중이 가장 커서 가족 수에 따라 점수 차이가 크게 납니다." },
  { q: "무주택 기간은 언제부터 세나요?", a: "만 30세가 된 날부터 셉니다. 만 30세 전에 혼인했다면 혼인신고일부터 세고, 1년 미만은 2점, 이후 1년마다 2점씩 올라 15년 이상이면 32점입니다." },
  { q: "부양가족은 누구까지 인정되나요?", a: "같은 주민등록표에 오른 배우자, 3년 이상 함께 산 직계존속, 미혼 자녀가 인정됩니다. 0명은 5점이고 1명마다 5점씩 올라 6명 이상이면 35점입니다." },
  { q: "청약통장 가입 기간 점수는 어떻게 되나요?", a: "6개월 미만 1점, 6개월 이상 1년 미만 2점이고, 이후 1년마다 1점씩 올라 15년 이상이면 17점입니다." },
  { q: "3인 가족 무주택 10년이면 몇 점인가요?", a: "부양가족 2명(배우자·자녀)이면 15점, 무주택 10년 이상이면 22점이고, 청약통장 10년 이상이면 12점이라서 모두 49점입니다." },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <SubscriptionCalc />
      </CalcLayout>
    </>
  )
}
