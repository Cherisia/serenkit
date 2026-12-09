// 키별 적정 체중·표준 체중: /cal/weight/170/
import { detailRoute } from '@/components/calculator/DetailRoute'
import { Basis, Card, CtaLink, DataTable, DetailBody, Highlights, LinkGrid, Para, SmallNote } from '@/components/calculator/DetailParts'
import { calcWeight, HEIGHTS, weightPath } from '@/lib/weight'

export const dynamicParams = false

const MODIFIED = '2026-12-10'
const k = (n) => `${n.toFixed(1)}kg`
const bmiWeight = (h, bmi) => bmi * (h / 100) ** 2

function build(param) {
  const h = Number(param)
  if (!HEIGHTS.includes(h)) return null
  const male = calcWeight(h, 60, 'male'), female = calcWeight(h, 60, 'female')
  const min = male.minWeight, max = male.maxWeight
  const obese = bmiWeight(h, 25)
  const start = Math.floor((min - 8) / 5) * 5
  const weights = Array.from({ length: 10 }, (_, i) => start + i * 5)
  const near = HEIGHTS.filter(x => Math.abs(x - h) <= 3)

  const seo = {
    path: weightPath(h),
    ogPath: '/cal/weight/',
    name: `키 ${h}cm 적정 체중`,
    title: `키 ${h} 적정 체중 - 표준 체중·BMI 정상 범위`,
    description: `키 ${h}cm의 BMI 정상 체중은 ${k(min)}~${k(max)}이고, 표준 체중은 남성 ${k(male.standard)}, 여성 ${k(female.standard)}입니다. 몸무게별 BMI와 비만도 표를 정리했습니다.`,
    intro: `키 ${h}cm라면 BMI 기준 정상 체중은 ${k(min)}에서 ${k(max)} 사이입니다.`,
    keywords: [`키 ${h} 적정 체중`, `${h} 표준 체중`, `${h}cm 몸무게`, `키 ${h} 정상 체중`, `${h} 여자 표준 체중`, `${h} 남자 표준 체중`, 'BMI 계산'],
    alternateName: [`키 ${h} 적정 체중`, `${h}cm 표준 체중`],
    features: ['키별 BMI 정상 체중 범위', '남녀 표준 체중', '몸무게별 BMI·비만도 표'],
    category: 'HealthApplication',
    modified: MODIFIED,
  }

  const faqs = [
    { q: `키 ${h}cm의 적정 체중은 얼마인가요?`,
      a: `대한비만학회 기준 BMI 정상 범위(18.5 이상 23 미만)로 보면 키 ${h}cm의 정상 체중은 ${k(min)}에서 ${k(max)}입니다. 가장 가운데인 BMI 21은 ${k(bmiWeight(h, 21))}입니다.` },
    { q: `키 ${h}cm의 표준 체중은 남녀가 다른가요?`,
      a: `네. 브로카 변법으로 계산한 표준 체중은 남성 (${h} − 100) × 0.9 = ${k(male.standard)}, 여성 (${h} − 100) × 0.85 = ${k(female.standard)}입니다.` },
    { q: `키 ${h}cm는 몇 kg부터 비만인가요?`,
      a: `BMI 25 이상을 비만으로 보므로 키 ${h}cm라면 ${k(obese)} 이상부터 비만 1단계입니다. 그 사이인 BMI 23 이상 25 미만은 과체중(비만 전 단계)입니다.` },
    { q: 'BMI는 어떻게 계산하나요?',
      a: 'BMI는 몸무게(kg)를 키(m)의 제곱으로 나눈 값입니다. 근육량이 많거나 노인, 임신부는 BMI만으로 비만을 판단하기 어려우니 허리둘레와 체지방률도 함께 보세요.' },
  ]

  const body = (
    <DetailBody>
      <Card title={`키 ${h}cm 적정 체중 요약`}>
        <Highlights items={[
          { label: 'BMI 정상 체중', value: `${Math.round(min)}~${Math.round(max)}kg`, sub: `${k(min)} ~ ${k(max)}` },
          { label: '표준 체중', value: `남 ${Math.round(male.standard)} · 여 ${Math.round(female.standard)}kg`, sub: '브로카 변법' },
        ]} />
        <Para>
          키 {h}cm(={(h / 100).toFixed(2)}m)에서 BMI 18.5는 {k(min)}, BMI 22.9는 {k(max)}, BMI 25는 {k(obese)}입니다.
          {' '}{k(min)}부터 {k(max)}까지가 정상, 그보다 무겁고 {k(obese)} 미만이면 과체중, {k(obese)} 이상은 비만으로 봅니다.
        </Para>
      </Card>

      <Card title={`키 ${h}cm 몸무게별 BMI`} color="orange">
        <DataTable head={['몸무게', 'BMI', '판정']}
          rows={weights.map(w => {
            const r = calcWeight(h, w, 'male')
            return { cells: [`${w}kg`, r.bmi.toFixed(1), r.category] }
          })} />
        <SmallNote>BMI 판정은 대한비만학회 기준(18.5 미만 저체중, 23 미만 정상, 25 미만 과체중, 30 미만 비만 1단계, 35 미만 비만 2단계, 35 이상 고도비만)입니다.</SmallNote>
      </Card>

      <Card title="가까운 키 적정 체중 비교" color="sky">
        <DataTable head={['키', 'BMI 정상 체중', '남 표준', '여 표준']}
          rows={near.map(x => {
            const m = calcWeight(x, 60, 'male'), f = calcWeight(x, 60, 'female')
            return { cells: [`${x}cm`, `${m.minWeight.toFixed(1)}~${m.maxWeight.toFixed(1)}kg`, k(m.standard), k(f.standard)], href: weightPath(x), current: x === h }
          })} />
      </Card>

      <Card title="다른 키 적정 체중 보기" color="emerald">
        <LinkGrid cols={4} links={HEIGHTS.filter(x => x % 5 === 0 || Math.abs(x - h) <= 2).map(x => ({ href: weightPath(x), label: `${x}cm`, current: x === h }))} />
      </Card>

      <CtaLink href="/cal/weight/">내 몸무게로 BMI 계산하기</CtaLink>

      <Basis>
        정상 체중 범위는 BMI 18.5~22.9(대한비만학회), 표준 체중은 브로카 변법(남성 (키 − 100) × 0.9, 여성 (키 − 100) × 0.85)으로 계산했습니다. 성인 기준이며 성장기 청소년과 어린이는 성장도표로 판단해야 합니다.
      </Basis>
    </DetailBody>
  )
  return { seo, faqs, body }
}

const route = detailRoute({ key: 'height', values: HEIGHTS, build })
export const { generateStaticParams, generateMetadata } = route
export default route.Page
