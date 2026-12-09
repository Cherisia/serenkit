// 시급별 월급·주휴수당: /cal/hourly/12000/
import { detailRoute } from '@/components/calculator/DetailRoute'
import { Basis, Card, CtaLink, DataTable, DetailBody, Highlights, Para, SmallNote, won, manwon } from '@/components/calculator/DetailParts'
import Link from 'next/link'
import { calcHourly, HOURLY_WAGES, hourlyPath, MIN_WAGE_NOW, MIN_WAGE_YEAR } from '@/lib/hourly'
import { calcSalary, MONTHLY_AMOUNTS, monthlyPath } from '@/lib/salary'

export const dynamicParams = false

const MODIFIED = '2026-12-10'
const n = (x) => x.toLocaleString('ko-KR')
// 하루 근무 시간 × 주 5일
const PATTERNS = [3, 4, 5, 6, 7, 8].map(h => ({ h, days: 5 }))

function build(param) {
  const w = Number(param)
  if (!HOURLY_WAGES.includes(w)) return null
  const full = calcHourly({ hourlyWage: w, hoursPerDay: 8, daysPerWeek: 5 })
  const net = calcSalary(full.monthlyPay, 1)
  const isMin = w === MIN_WAGE_NOW
  const diffMin = w - MIN_WAGE_NOW
  const idx = HOURLY_WAGES.indexOf(w)
  const near = HOURLY_WAGES.slice(Math.max(0, idx - 3), idx + 4)
  const part = calcHourly({ hourlyWage: w, hoursPerDay: 4, daysPerWeek: 5 })
  const roundedMan = Math.round(full.monthlyPay / 100000) * 10
  const monthlyLink = MONTHLY_AMOUNTS.includes(roundedMan) ? roundedMan : null

  const seo = {
    path: hourlyPath(w),
    ogPath: '/cal/hourly/',
    name: `시급 ${n(w)}원 월급`,
    title: `시급 ${n(w)}원 월급 2026 - 주휴수당 포함 ${Math.floor(full.monthlyPay / 10000)}만원`,
    description: `시급 ${n(w)}원으로 주 40시간 일하면 주휴수당을 포함한 월급은 ${won(full.monthlyPay)}입니다. 근무 시간별 주급과 월급, 주휴수당, 세후 실수령액을 표로 정리했습니다.`,
    intro: `시급 ${n(w)}원을 받고 주 40시간 일하면 주휴수당을 포함해 월 ${won(full.monthlyPay)}을 받을 수 있습니다.`,
    keywords: [`시급 ${n(w)}원 월급`, `시급 ${w} 월급`, `시급 ${n(w)}원 주휴수당`, `시급 ${w} 주휴수당`, `시급 ${n(w)}원 연봉`, '시급 월급 환산', '주휴수당 계산'],
    alternateName: [`시급 ${n(w)}원 월급`, `시급 ${w} 월급 계산`],
    features: ['시급별 월급·주급·일급', '근무 시간별 주휴수당', '세후 실수령액', '연봉 환산'],
    category: 'FinanceApplication',
    modified: MODIFIED,
  }

  const faqs = [
    { q: `시급 ${n(w)}원이면 월급은 얼마인가요?`,
      a: `하루 8시간, 주 5일 일하면 주휴시간을 포함해 한 달 ${full.monthlyHours}시간으로 계산되어 월급은 ${won(full.monthlyPay)}입니다. 연봉으로는 ${won(full.annualPay)}입니다.` },
    { q: `시급 ${n(w)}원의 주휴수당은 얼마인가요?`,
      a: `주 40시간 일하면 한 주에 8시간분인 ${won(full.weeklyHolidayPay)}을 주휴수당으로 받습니다. 하루 4시간씩 주 5일(주 20시간)이면 주휴수당은 ${won(part.weeklyHolidayPay)}입니다.` },
    { q: `시급 ${n(w)}원 월급의 실수령액은 얼마인가요?`,
      a: `월급 ${won(full.monthlyPay)}에서 4대보험과 소득세를 빼면 약 ${won(net.netSalary)}을 받습니다. 4대보험에 가입하고 부양가족이 본인 1명인 경우입니다.` },
    { q: `시급 ${n(w)}원은 최저시급보다 얼마나 높나요?`,
      a: isMin
        ? `시급 ${n(w)}원은 ${MIN_WAGE_YEAR}년 최저시급과 같습니다. 이보다 적게 주면 최저임금법 위반입니다.`
        : `${MIN_WAGE_YEAR}년 최저시급 ${n(MIN_WAGE_NOW)}원보다 ${n(diffMin)}원(${((diffMin / MIN_WAGE_NOW) * 100).toFixed(1)}%) 높습니다. 주 40시간 기준 월급은 최저임금 월급보다 ${won((w - MIN_WAGE_NOW) * full.monthlyHours)} 많습니다.` },
    { q: '주 15시간 미만으로 일하면 주휴수당이 없나요?',
      a: '네. 1주 소정근로시간이 15시간 미만이면 주휴수당이 생기지 않습니다. 15시간 이상이면 근무 시간에 비례해 주휴수당을 받고, 40시간 이상이면 8시간분으로 정해집니다.' },
  ]

  const body = (
    <DetailBody>
      <Card title={`시급 ${n(w)}원 월급 요약 (주 40시간)`}>
        <Highlights items={[
          { label: '월급 (주휴수당 포함)', value: manwon(full.monthlyPay), sub: won(full.monthlyPay) },
          { label: '세후 실수령액', value: manwon(net.netSalary), sub: won(net.netSalary) },
        ]} />
        <Para>
          하루 8시간씩 주 5일 일하면 한 주 근로시간 40시간에 주휴시간 8시간이 더해져,
          한 달 {full.monthlyHours}시간분인 {won(full.monthlyPay)}을 받습니다.
          일급은 {won(full.dailyPay)}, 주급은 주휴수당 {won(full.weeklyHolidayPay)}을 포함해 {won(full.weeklyPay)}이고 연봉으로 환산하면 {manwon(full.annualPay)}입니다.
        </Para>
      </Card>

      <Card title="근무 시간별 주급·월급" color="orange">
        <DataTable head={['하루 근무 (주 5일)', '주휴수당(주)', '주급', '월급']}
          rows={PATTERNS.map(({ h, days }) => {
            const x = calcHourly({ hourlyWage: w, hoursPerDay: h, daysPerWeek: days })
            return { cells: [`${h}시간 (주 ${x.weeklyHours}시간)`, won(x.weeklyHolidayPay), won(x.weeklyPay), won(x.monthlyPay)], current: h === 8 }
          })} />
        <SmallNote>주 15시간 이상이면 근무 시간에 비례해 주휴수당이 나옵니다. 월급은 (주 근로시간 + 주휴시간) × 365 ÷ 7 ÷ 12로 계산했습니다.</SmallNote>
      </Card>

      <Card title="비슷한 시급과 비교 (주 40시간)" color="sky">
        <DataTable head={['시급', '주급', '월급', '연봉']}
          rows={near.map(x => {
            const r = calcHourly({ hourlyWage: x, hoursPerDay: 8, daysPerWeek: 5 })
            return { cells: [`${n(x)}원`, won(r.weeklyPay), won(r.monthlyPay), manwon(r.annualPay)], href: hourlyPath(x), current: x === w }
          })} />
        {monthlyLink && <SmallNote>세전 월급이 약 {monthlyLink}만 원일 때의 공제 내역은 <Link className="underline underline-offset-2 hover:text-amber-600" href={monthlyPath(monthlyLink)}>월급 {monthlyLink}만 원 실수령액</Link>에서 볼 수 있습니다.</SmallNote>}
      </Card>

      <CtaLink href={`/cal/hourly/?hourlyWage=${w}&hoursPerDay=8&daysPerWeek=5`}>근무 시간을 바꿔 다시 계산하기</CtaLink>

      <Basis title={`💡 계산 기준 안내 (${MIN_WAGE_YEAR}년)`}>
        {MIN_WAGE_YEAR}년 최저시급은 {n(MIN_WAGE_NOW)}원입니다. 주휴시간은 1주 소정근로시간 ÷ 40 × 8(최대 8시간)으로 계산했고, 금액은 세전 기준입니다. 세후 실수령액은 4대보험에 가입하고 부양가족이 본인 1명이며 비과세 수당이 없는 경우로 계산했습니다. 야간·연장·휴일 수당은 포함하지 않았습니다.
      </Basis>
    </DetailBody>
  )
  return { seo, faqs, body }
}

const route = detailRoute({ key: 'wage', values: HOURLY_WAGES, build })
export const { generateStaticParams, generateMetadata } = route
export default route.Page
