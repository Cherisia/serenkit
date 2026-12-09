import CalcLayout from '@/components/calculator/CalcLayout'
import HourlyCalc from '@/components/calculator/HourlyCalc'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'
import { QuickLinks } from '@/components/calculator/DetailParts'
import { HOURLY_WAGES, hourlyPath } from '@/lib/hourly'

const seo = {
  path: '/cal/hourly/',
  name: '시급·주휴수당 계산기',
  title: '시급 계산기·주휴수당 계산기 2026 - 최저시급',
  description: '시급을 넣으면 주휴수당과 일급, 주급, 월급을 알려주는 시급 계산기입니다. 2026년 최저시급 10,320원을 기준으로 알바비와 월급이 얼마인지, 주휴수당이 나오는지 확인할 수 있습니다.',
  intro: '시급과 근무 시간을 넣으면 주휴수당을 포함한 주급과 월급을 바로 계산할 수 있습니다. 2026년 최저시급은 10,320원입니다.',
  keywords: ['시급 계산기', '주휴수당 계산기', '최저시급', '2026 최저시급', '알바비 계산기', '주급 계산기', '최저임금 계산기'],
  alternateName: ['시급 계산기', '주휴수당 계산기', '알바비 계산기'],
  features: ['주휴수당 계산', '일급·주급·월급·연봉 환산', '2026년 최저시급 확인'],
  category: 'FinanceApplication',
  modified: '2026-12-10',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: '2026년 최저시급은 얼마인가요?', a: '2026년 최저시급은 10,320원입니다. 2025년(10,030원) 대비 290원(약 2.9%) 인상됐어요. 주 40시간(5일) 기준으로 환산하면 월 약 2,156,880원(209시간)이에요.' },
  { q: '주휴수당이란 무엇인가요?', a: '주휴수당은 주 15시간 이상 근무한 근로자에게 주 1회 유급 휴일을 보장하는 수당이에요. 계산 공식은 "1주 소정근로시간 ÷ 40 × 8 × 시급"으로, 주 40시간 근무 시 8시간분 시급이 추가로 지급됩니다. 주 15시간 미만이면 주휴수당이 발생하지 않아요.' },
  { q: '시급을 월급으로 환산하는 방법은?', a: '월급 = 시급 × 월 환산 시간으로 계산해요. 월 환산 시간은 (주 근로시간 + 주휴시간) × 4.345(월 평균 주수)로 구해요. 주 40시간 근무 기준으로는 (40 + 8) × 4.345 ≈ 209시간이에요.' },
  { q: '수습기간에도 최저시급이 적용되나요?', a: '1년 이상 기간의 근로계약을 체결한 경우, 수습 시작 후 3개월 이내에는 최저임금의 90%까지 지급이 가능합니다. 단, 단순노무직(배달·청소·경비 등)은 수습 감액이 불가하고, 계약 기간이 1년 미만인 단기 알바에도 감액 적용이 안 돼요.' },
  { q: '야간근로수당은 어떻게 계산하나요?', a: '오후 10시~오전 6시 사이 근무는 야간근로에 해당해 통상임금의 50%를 가산한 수당을 지급해야 합니다. 예를 들어 시급 12,000원인 근로자가 야간에 일하면 시간당 12,000 × 1.5 = 18,000원을 받아야 해요.' },
  { q: '연장근로(초과근무) 수당은 어떻게 계산하나요?', a: '1일 8시간, 1주 40시간을 초과한 근무는 연장근로로 통상임금의 50%를 가산합니다. 법적으로 1주 12시간 이상 연장근로는 불가해요. 야간·연장·휴일이 겹칠 경우 각 수당이 중복 적용될 수 있습니다.' },
  { q: '알바(아르바이트)도 최저시급을 적용받나요?', a: '네, 아르바이트·단시간 근로자·청소년 모두 최저임금법의 적용을 받아요. 사용자가 최저시급 미만을 지급하면 최저임금법 위반으로 3년 이하 징역 또는 2천만 원 이하 벌금에 처해질 수 있어요.' },
  { q: '계산된 월급과 실수령액이 다른 이유는?', a: '이 계산기는 세전 금액을 기준으로 해요. 실제 통장에 들어오는 실수령액은 4대보험(국민연금·건강보험·고용보험·장기요양보험)과 소득세·지방소득세가 공제된 후 금액이에요. 정확한 실수령액은 연봉·월급 계산기를 함께 활용해보세요.' },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <HourlyCalc />
        <QuickLinks title="시급별 월급·주휴수당 바로 보기" cols={3} links={HOURLY_WAGES.filter(w => w % 1000 === 0 || w === HOURLY_WAGES[0]).map(w => ({ href: hourlyPath(w), label: `${w.toLocaleString('ko-KR')}원` }))} />
      </CalcLayout>
    </>
  )
}
