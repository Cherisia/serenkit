// 근속연수별 퇴직금: /cal/severance/3-years/
import { detailRoute } from '@/components/calculator/DetailRoute'
import { Basis, Card, CtaLink, DataTable, DetailBody, Highlights, LinkGrid, Para, SmallNote, won, manwon } from '@/components/calculator/DetailParts'
import { calcSeverance, SEVERANCE_YEARS, severanceDates, severancePath } from '@/lib/severance'

export const dynamicParams = false

const MODIFIED = '2026-12-10'
const WAGES = [200, 250, 300, 350, 400, 450, 500, 600, 700, 800]   // 월급(만원)
const BASE = 300

const sev = (y, man) => calcSeverance({ ...severanceDates(y), monthlyWage: man * 10000, annualBonus: 0, annualLeave: 0 })

function build(param) {
  const y = Number(String(param).replace(/-years$/, ''))
  if (!SEVERANCE_YEARS.includes(y) || param !== `${y}-years`) return null
  const base = sev(y, BASE)
  const { startDate, endDate } = severanceDates(y)
  const prev = y > 1 ? sev(y - 1, BASE) : null
  const per1y = sev(1, BASE).severancePay

  const seo = {
    path: severancePath(y),
    ogPath: '/cal/severance/',
    name: `${y}년 근무 퇴직금`,
    title: `퇴직금 ${y}년 근무 - 월급별 예상 퇴직금 2026`,
    description: `${y}년 근무하고 퇴직하면 퇴직금은 얼마일까요. 월급 300만 원이면 약 ${manwon(base.severancePay)}이며, 월급 200만~800만 원별 예상 퇴직금과 계산 방법을 표로 정리했습니다.`,
    intro: `${y}년 동안 일하고 퇴직할 때 받을 예상 퇴직금을 월급별로 한눈에 확인할 수 있습니다.`,
    keywords: [`퇴직금 ${y}년`, `${y}년 근무 퇴직금`, `${y}년차 퇴직금`, `근속 ${y}년 퇴직금`, `월급 300 ${y}년 퇴직금`, '퇴직금 계산', '퇴직금 표'],
    alternateName: [`${y}년 근무 퇴직금`, `퇴직금 ${y}년`],
    features: ['월급별 예상 퇴직금', '1일 평균임금 계산', '근속연수별 퇴직금 비교'],
    category: 'FinanceApplication',
    modified: MODIFIED,
  }

  const faqs = [
    { q: `월급 300만 원으로 ${y}년 일하면 퇴직금은 얼마인가요?`,
      a: `퇴직 전 3개월 동안 매달 300만 원을 받았다면 1일 평균임금은 ${won(base.dailyAvgWage)}이고, 재직일수 ${base.totalDays.toLocaleString('ko-KR')}일을 적용한 퇴직금은 ${won(base.severancePay)}입니다. 상여금과 연차수당이 없는 경우입니다.` },
    { q: `${y}년 근무 퇴직금은 어떻게 계산하나요?`,
      a: `퇴직금은 1일 평균임금 × 30일 × 재직일수 ÷ 365로 계산합니다. ${y}년을 꽉 채워 일했다면 대략 퇴직 전 한 달 치 평균임금에 ${y}를 곱한 금액과 비슷합니다.` },
    { q: '상여금이나 연차수당이 있으면 퇴직금이 늘어나나요?',
      a: '네. 퇴직 전 1년 동안 받은 상여금과 연차수당의 3개월분이 평균임금에 더해지므로 퇴직금이 늘어납니다. 계산기에서 연간 상여금과 연차수당을 넣으면 반영된 금액을 볼 수 있습니다.' },
    ...(prev ? [{ q: `${y - 1}년 근무와 ${y}년 근무의 퇴직금 차이는 얼마인가요?`,
      a: `월급 300만 원 기준으로 ${y - 1}년 근무 퇴직금은 ${won(prev.severancePay)}, ${y}년 근무 퇴직금은 ${won(base.severancePay)}으로 ${won(base.severancePay - prev.severancePay)} 차이가 납니다. 1년 더 일할 때마다 한 달 치 평균임금만큼 늘어납니다.` }] : [
      { q: '1년을 하루라도 못 채우면 퇴직금이 없나요?',
        a: '네. 계속 근로기간이 1년 이상이어야 법정 퇴직금이 생깁니다. 1년에서 하루라도 모자라면 퇴직금 지급 의무가 없으니 퇴직일을 정할 때 확인하세요.' }]),
    { q: '퇴직금에서 세금을 떼나요?',
      a: '네. 퇴직금에는 퇴직소득세와 지방소득세가 붙습니다. 이 표의 금액은 세금을 떼기 전 금액이며, IRP 계좌로 받아 연금으로 나눠 받으면 퇴직소득세를 줄일 수 있습니다.' },
  ]

  const body = (
    <DetailBody>
      <Card title={`${y}년 근무 퇴직금 요약 (월급 300만 원)`}>
        <Highlights items={[
          { label: '예상 퇴직금', value: manwon(base.severancePay), sub: won(base.severancePay) },
          { label: '1일 평균임금', value: won(base.dailyAvgWage), sub: `3개월 ${base.threeMonthDays}일 기준` },
        ]} />
        <Para>
          {startDate.slice(0, 4)}년 1월 1일에 입사해 2026년 12월 31일에 퇴직하면 재직일수는 {base.totalDays.toLocaleString('ko-KR')}일입니다.
          퇴직 전 3개월 임금 {won(base.threeMonthWage)}을 {base.threeMonthDays}일로 나눈 1일 평균임금 {won(base.dailyAvgWage)}에
          30일과 재직일수 ÷ 365를 곱하면 퇴직금은 {won(base.severancePay)}입니다.
        </Para>
      </Card>

      <Card title={`월급별 ${y}년 근무 퇴직금`} color="orange">
        <DataTable head={['월급 (세전)', '1일 평균임금', '예상 퇴직금']}
          rows={WAGES.map(m => {
            const r = sev(y, m)
            return { cells: [`${m}만 원`, won(r.dailyAvgWage), won(r.severancePay)], current: m === BASE }
          })} />
        <SmallNote>상여금과 연차수당이 없고, 퇴직 전 3개월 동안 같은 월급을 받은 경우입니다. 퇴직일은 {endDate.replace(/-/g, '. ')}. 기준입니다.</SmallNote>
      </Card>

      <Card title="근속연수별 퇴직금 비교 (월급 300만 원)" color="sky">
        <DataTable head={['근속연수', '재직일수', '예상 퇴직금']}
          rows={SEVERANCE_YEARS.filter(x => Math.abs(x - y) <= 3).map(x => {
            const r = sev(x, BASE)
            return { cells: [`${x}년`, `${r.totalDays.toLocaleString('ko-KR')}일`, won(r.severancePay)], href: severancePath(x), current: x === y }
          })} />
        <SmallNote>월급이 같다면 1년 더 일할 때마다 퇴직금이 약 {manwon(per1y)}씩 늘어납니다.</SmallNote>
      </Card>

      <Card title="다른 근속연수 퇴직금 보기" color="emerald">
        <LinkGrid cols={4} links={SEVERANCE_YEARS.filter(x => x <= 10 || x % 5 === 0).map(x => ({ href: severancePath(x), label: `${x}년`, current: x === y }))} />
      </Card>

      <CtaLink href={`/cal/severance/?startDate=${startDate}&endDate=${endDate}&monthlyWage=${BASE * 10000}`}>내 입사일과 월급으로 계산하기</CtaLink>

      <Basis title="💡 계산 기준 안내">
        근로자퇴직급여 보장법과 근로기준법에 따라 퇴직금 = 1일 평균임금 × 30일 × 재직일수 ÷ 365로 계산했습니다. 1일 평균임금은 퇴직 전 3개월 임금 총액을 그 기간의 달력 일수로 나눈 값입니다. 퇴직소득세를 떼기 전 금액이며, 평균임금이 통상임금보다 적으면 통상임금으로 계산합니다.
      </Basis>
    </DetailBody>
  )
  return { seo, faqs, body }
}

const route = detailRoute({ key: 'years', values: SEVERANCE_YEARS.map(y => `${y}-years`), build })
export const { generateStaticParams, generateMetadata } = route
export default route.Page
