// 월급별 실수령액 페이지 (/cal/salary/monthly-[만원]/)
import { calcSalary, MONTHLY_AMOUNTS, monthlyPath } from '@/lib/salary'
import { Basis, Card, CtaLink, DataTable, DetailBody, Highlights, Para, SmallNote, won, manwon } from '@/components/calculator/DetailParts'

const MODIFIED = '2026-12-10'
const label = (m) => `${m.toLocaleString('ko-KR')}만 원`
const pct = (a, b) => ((a / b) * 100).toFixed(1) + '%'

export function buildMonthly(m) {
  if (!MONTHLY_AMOUNTS.includes(m)) return null
  const r = calcSalary(m * 10000, 1)
  const tax = r.breakdown[4].amount + r.breakdown[5].amount
  const ins = r.totalDeduction - tax
  const fam = [1, 2, 3, 4].map(n => ({ n, ...calcSalary(m * 10000, n) }))
  const idx = MONTHLY_AMOUNTS.indexOf(m)
  const near = MONTHLY_AMOUNTS.slice(Math.max(0, idx - 4), idx + 5)
  const next = MONTHLY_AMOUNTS[idx + 1]
  const nextR = next && calcSalary(next * 10000, 1)
  const netMan = Math.floor(r.netSalary / 10000)

  const seo = {
    path: monthlyPath(m),
    ogPath: '/cal/salary/',
    name: `월급 ${label(m)} 실수령액`,
    title: `월급 ${m} 실수령액 2026 - 세후 ${netMan}만원`,
    description: `세전 월급 ${label(m)}의 2026년 실수령액은 ${won(r.netSalary)}입니다. 4대보험과 소득세 공제 내역, 연봉 환산액, 부양가족 수별 금액을 표로 정리했습니다.`,
    intro: `세전 월급 ${label(m)}을 받으면 2026년 기준 실수령액은 약 ${manwon(r.netSalary)}입니다.`,
    keywords: [`월급 ${m} 실수령액`, `월급 ${m}만원 실수령액`, `세전 ${m} 실수령액`, `월급 ${m} 세후`, `월급 ${m} 연봉`, '2026 월급 실수령액', '월급 실수령액 표'],
    alternateName: [`월급 ${m} 실수령액`, `세전 ${m} 실수령액`],
    features: ['월급별 실수령액', '4대보험·소득세 공제 내역', '연봉 환산', '부양가족 수별 실수령액'],
    category: 'FinanceApplication',
    modified: MODIFIED,
  }

  const faqs = [
    { q: `월급 ${label(m)}이면 실수령액은 얼마인가요?`,
      a: `2026년 기준으로 세전 월급 ${label(m)}에서 4대보험 ${won(ins)}과 소득세·지방소득세 ${won(tax)}을 빼면 실수령액은 ${won(r.netSalary)}입니다. 부양가족 본인 1명, 비과세 수당이 없는 경우입니다.` },
    { q: `월급 ${label(m)}은 연봉으로 얼마인가요?`,
      a: `상여금 없이 매달 같은 금액을 받는다면 연봉은 ${won(m * 10000 * 12)}입니다. 1년 실수령액은 ${won(r.netSalary * 12)}입니다.` },
    { q: `월급 ${label(m)}의 4대보험료는 얼마인가요?`,
      a: `국민연금 ${won(r.breakdown[0].amount)}, 건강보험 ${won(r.breakdown[1].amount)}, 장기요양보험 ${won(r.breakdown[2].amount)}, 고용보험 ${won(r.breakdown[3].amount)}으로 모두 ${won(ins)}입니다.` },
    { q: '식대 같은 비과세 수당이 있으면 실수령액이 늘어나나요?',
      a: '네. 월 20만 원 이하 식대처럼 비과세인 금액은 4대보험료와 소득세를 계산할 때 빠지므로 실수령액이 늘어납니다. 이 표는 비과세 수당이 없다고 보고 계산했으니, 비과세 금액이 있다면 계산기에서 그 금액을 뺀 월급으로 다시 계산해 보세요.' },
    ...(next ? [{ q: `월급이 ${label(m)}에서 ${label(next)}으로 오르면 실수령액은 얼마나 늘어나나요?`,
      a: `실수령액이 ${won(r.netSalary)}에서 ${won(nextR.netSalary)}으로 ${won(nextR.netSalary - r.netSalary)} 늘어납니다.` }] : []),
  ]

  const body = (
    <DetailBody>
      <Card title={`월급 ${label(m)} 실수령액 요약`}>
        <Highlights items={[
          { label: '월 실수령액', value: manwon(r.netSalary), sub: won(r.netSalary) },
          { label: '월 공제액', value: manwon(r.totalDeduction), sub: `세전의 ${pct(r.totalDeduction, r.gross)}` },
        ]} />
        <Para>
          세전 월급 {won(r.gross)}에서 4대보험 {won(ins)}과 소득세·지방소득세 {won(tax)}이 빠져 매달 {won(r.netSalary)}이 들어옵니다.
          상여금 없이 12개월 같은 월급을 받으면 연봉은 {manwon(r.gross * 12)}, 1년 실수령액은 {manwon(r.netSalary * 12)}입니다.
        </Para>
      </Card>

      <Card title="공제 내역" color="orange">
        <DataTable head={['항목', '월', '연']} rows={[
          { cells: ['세전 급여', won(r.gross), won(r.gross * 12)] },
          ...r.breakdown.map(b => ({ cells: [b.label, won(b.amount), won(b.amount * 12)] })),
          { cells: ['총 공제액', won(r.totalDeduction), won(r.totalDeduction * 12)] },
          { cells: ['실수령액', won(r.netSalary), won(r.netSalary * 12)], current: true },
        ]} />
      </Card>

      <Card title="부양가족 수별 실수령액" color="emerald">
        <DataTable head={['공제대상가족 (본인 포함)', '월 소득세', '월 실수령액']}
          rows={fam.map(f => ({ cells: [`${f.n}명`, won(f.breakdown[4].amount), won(f.netSalary)] }))} />
        <SmallNote>공제대상가족이 늘면 소득세가 줄고, 4대보험료는 그대로입니다.</SmallNote>
      </Card>

      <Card title="비슷한 월급 실수령액 비교" color="sky">
        <DataTable head={['세전 월급', '실수령액', '공제액']}
          rows={near.map(a => {
            const x = calcSalary(a * 10000, 1)
            return { cells: [label(a), won(x.netSalary), won(x.totalDeduction)], href: monthlyPath(a), current: a === m }
          })} />
        {next && <SmallNote>월급이 {label(next)}으로 오르면 실수령액은 {won(nextR.netSalary - r.netSalary)} 늘어납니다.</SmallNote>}
      </Card>

      <CtaLink href={`/cal/salary/?gross=${m * 10000}&dependents=1&mode=monthly`}>부양가족 수를 바꿔 다시 계산하기</CtaLink>

      <Basis title="💡 계산 기준 안내 (2026년)">
        국민연금 4.75%(월 소득 659만 원까지), 건강보험 3.595%, 장기요양 건강보험료의 13.14%, 고용보험 0.9%와 2026년 근로소득 간이세액표 100%를 적용했습니다. 부양가족 본인 1명, 비과세 수당 없음 기준이며 8~20세 자녀 추가 공제는 반영하지 않았습니다.
      </Basis>
    </DetailBody>
  )

  return { seo, faqs, body }
}
