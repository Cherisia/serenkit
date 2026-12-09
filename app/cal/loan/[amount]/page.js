// 대출 금액별 월 상환액·이자: /cal/loan/30000/ (만원 단위)
import { detailRoute } from '@/components/calculator/DetailRoute'
import { Basis, Card, CtaLink, DataTable, DetailBody, Highlights, LinkGrid, Para, SmallNote, won, manwon } from '@/components/calculator/DetailParts'
import { calcBullet, calcEqualInstallment, calcEqualPrincipal, LOAN_AMOUNTS, loanLabel, loanPath } from '@/lib/loan'

export const dynamicParams = false

const MODIFIED = '2026-12-10'
const RATES = [3, 3.5, 4, 4.5, 5, 5.5, 6, 7]
const TERMS = [10, 20, 30, 40]
const BASE_RATE = 4, BASE_TERM = 30

const m1 = (n) => `${(n / 10000).toLocaleString('ko-KR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}만`   // 좁은 표용 (만 원 단위)
const totalInterest = (schedule) => schedule.reduce((s, x) => s + x.interest, 0)
const pmt = (p, rate, years) => calcEqualInstallment(p, rate, years * 12)

function build(param) {
  const man = Number(param)
  if (!LOAN_AMOUNTS.includes(man)) return null
  const P = man * 10000
  const L = loanLabel(man)
  const eq = pmt(P, BASE_RATE, BASE_TERM)
  const eqInt = totalInterest(eq.schedule)
  const pr = calcEqualPrincipal(P, BASE_RATE, BASE_TERM * 12)
  const prInt = totalInterest(pr.schedule)
  const bu = calcBullet(P, BASE_RATE, BASE_TERM * 12)
  const at5 = pmt(P, 5, BASE_TERM)
  const short = pmt(P, BASE_RATE, 20)

  const seo = {
    path: loanPath(man),
    ogPath: '/cal/loan/',
    name: `${L} 원 대출 이자`,
    title: `${L} 대출 이자 - 금리·기간별 월 상환액 2026`,
    description: `${L} 원을 연 4%, 30년 원리금균등으로 빌리면 월 상환액은 ${won(eq.monthlyPayment)}입니다. 금리 3~7%와 상환 기간 10~40년별 월 상환액, 상환 방식별 총이자를 표로 정리했습니다.`,
    intro: `${L} 원을 빌릴 때 금리와 기간에 따라 매달 갚을 돈과 총이자가 얼마인지 한눈에 비교할 수 있습니다.`,
    keywords: [`${L} 대출 이자`, `${L} 대출 월 상환액`, `${L} 대출 이자 계산`, `${L} 주택담보대출 이자`, `${L} 대출 30년`, '대출 이자 계산', '원리금균등 상환'],
    alternateName: [`${L} 대출 이자`, `${L} 대출 월 상환액`],
    features: ['금리·기간별 월 상환액', '원리금균등·원금균등·만기일시 비교', '총이자 계산'],
    category: 'FinanceApplication',
    modified: MODIFIED,
  }

  const faqs = [
    { q: `${L} 원을 30년 동안 빌리면 한 달에 얼마를 갚나요?`,
      a: `연 4% 원리금균등상환이면 매달 ${won(eq.monthlyPayment)}을 갚고, 30년 동안 내는 이자는 모두 ${won(eqInt)}입니다. 금리가 5%라면 월 상환액은 ${won(at5.monthlyPayment)}으로 늘어납니다.` },
    { q: '원리금균등과 원금균등 중 어느 쪽이 이자가 적나요?',
      a: `원금균등상환이 이자가 더 적습니다. ${L} 원, 연 4%, 30년 기준으로 원리금균등은 총이자 ${won(eqInt)}, 원금균등은 ${won(prInt)}으로 ${won(eqInt - prInt)} 차이가 납니다. 대신 원금균등은 첫 달 상환액이 ${won(pr.firstPayment)}으로 더 큽니다.` },
    { q: `${L} 원 대출의 한 달 이자만 내면 얼마인가요?`,
      a: `만기일시상환처럼 이자만 낸다면 연 4%에서 매달 ${won(bu.monthlyInterest)}입니다. 원금은 만기에 한꺼번에 갚아야 합니다.` },
    { q: '상환 기간을 줄이면 이자가 얼마나 줄어드나요?',
      a: `연 4% 원리금균등 기준으로 30년이면 총이자 ${won(eqInt)}, 20년이면 ${won(totalInterest(short.schedule))}입니다. 월 상환액은 ${won(short.monthlyPayment)}으로 늘지만 이자는 ${won(eqInt - totalInterest(short.schedule))} 줄어듭니다.` },
    { q: '실제 은행 대출 상환액과 다를 수 있나요?',
      a: '네. 이 표는 고정금리와 매달 같은 날 상환하는 경우로 계산했습니다. 변동금리, 거치 기간, 중도상환, 은행별 일할 계산 방식에 따라 실제 금액은 달라질 수 있습니다.' },
  ]

  const body = (
    <DetailBody>
      <Card title={`${L} 원 대출 요약 (연 4%, 30년)`}>
        <Highlights items={[
          { label: '월 상환액 (원리금균등)', value: manwon(eq.monthlyPayment), sub: won(eq.monthlyPayment) },
          { label: '30년 총이자', value: manwon(eqInt), sub: won(eqInt) },
        ]} />
        <Para>
          {L} 원을 연 4%로 30년 동안 원리금균등상환하면 매달 {won(eq.monthlyPayment)}씩 360번 갚습니다.
          갚는 돈은 모두 {won(P + eqInt)}이며, 이 가운데 이자가 {won(eqInt)}으로 빌린 돈의 {Math.round((eqInt / P) * 100)}%입니다.
        </Para>
      </Card>

      <Card title="금리·기간별 월 상환액 (원리금균등)" color="orange">
        <DataTable head={['연 금리', ...TERMS.map(t => `${t}년`)]}
          rows={RATES.map(rate => ({
            cells: [`${rate}%`, ...TERMS.map(t => m1(pmt(P, rate, t).monthlyPayment))],
            current: rate === BASE_RATE,
          }))} />
        <SmallNote>단위는 만 원입니다. 금리가 1%포인트 오르면 30년 기준 월 상환액이 {won(at5.monthlyPayment - eq.monthlyPayment)}(4% → 5%) 늘어납니다.</SmallNote>
      </Card>

      <Card title="상환 방식별 비교 (연 4%, 30년)" color="emerald">
        <DataTable head={['상환 방식', '첫 달', '마지막 달', '총이자']} rows={[
          { cells: ['원리금균등', m1(eq.monthlyPayment), m1(eq.monthlyPayment), m1(eqInt)], current: true },
          { cells: ['원금균등', m1(pr.firstPayment), m1(pr.lastPayment), m1(prInt)] },
          { cells: ['만기일시', m1(bu.monthlyInterest), m1(P + bu.monthlyInterest), m1(totalInterest(bu.schedule))] },
        ]} />
        <SmallNote>단위는 만 원입니다. 원리금균등은 매달 같은 금액을, 원금균등은 원금을 똑같이 나눠 갚아 처음 부담이 크지만 총이자가 적습니다. 만기일시는 이자만 내다가 만기에 원금을 한꺼번에 갚습니다.</SmallNote>
      </Card>

      <Card title="금리별 월 이자 (이자만 낼 때)" color="sky">
        <DataTable head={['연 금리', '월 이자', '연 이자']}
          rows={RATES.map(rate => {
            const m = calcBullet(P, rate, 12).monthlyInterest
            return { cells: [`${rate}%`, won(m), won(m * 12)], current: rate === BASE_RATE }
          })} />
      </Card>

      <Card title="다른 대출 금액 보기" color="violet">
        <LinkGrid cols={3} links={LOAN_AMOUNTS.map(a => ({ href: loanPath(a), label: `${loanLabel(a)} 원`, current: a === man }))} />
      </Card>

      <CtaLink href={`/cal/loan/?principal=${P}&rate=${BASE_RATE}&years=${BASE_TERM}`}>금리와 기간을 바꿔 계산하기</CtaLink>

      <Basis title="💡 계산 기준 안내">
        고정금리, 매월 상환, 거치 기간 없음 기준입니다. 원리금균등 월 상환액은 원금 × 월 이율 × (1 + 월 이율)^개월 수 ÷ ((1 + 월 이율)^개월 수 − 1)로 계산했고, 월 이율은 연 금리 ÷ 12입니다. 중도상환수수료, 보증료, 인지세는 포함하지 않았습니다.
      </Basis>
    </DetailBody>
  )
  return { seo, faqs, body }
}

const route = detailRoute({ key: 'amount', values: LOAN_AMOUNTS, build })
export const { generateStaticParams, generateMetadata } = route
export default route.Page
