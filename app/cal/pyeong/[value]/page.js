// 평수 ↔ ㎡ 변환: /cal/pyeong/25/ (평 → ㎡), /cal/pyeong/m2-84/ (㎡ → 평)
import { detailRoute } from '@/components/calculator/DetailRoute'
import { Basis, Card, CtaLink, DataTable, DetailBody, Highlights, Para, SmallNote } from '@/components/calculator/DetailParts'
import { APT_TYPES, PYEONG_VALUES, pyeongPath, round2, SQM_VALUES, sqmPath, toPyeong, toSqm } from '@/lib/pyeong'

export const dynamicParams = false

const MODIFIED = '2026-12-10'
const f = (n) => round2(n).toLocaleString('ko-KR')
const side = (sqm) => Math.sqrt(sqm).toFixed(1)
const aptOf = (sqm) => APT_TYPES.find(a => Math.abs(a.sqm - sqm) <= 1)

const COMMON_FAQ = {
  q: '1평은 몇 제곱미터인가요?',
  a: '1평은 사방 6자(약 1.818m) 정사각형의 넓이로, 400/121㎡ 즉 약 3.3058㎡입니다. 평을 ㎡로 바꿀 때는 3.3058을 곱하고, ㎡를 평으로 바꿀 때는 3.3058로 나누거나 0.3025를 곱합니다.',
}
const AREA_FAQ = {
  q: '아파트 평형과 전용면적은 어떻게 다른가요?',
  a: '분양 광고의 "34평형"은 보통 계단·복도 같은 공용 부분까지 더한 공급면적 기준입니다. 실제로 집 안에서 쓰는 전용면적은 그보다 작아, 전용 84㎡(약 25.4평)가 흔히 33~34평형으로 불립니다.',
}

function buildPyeong(p) {
  const m = toSqm(p)
  const near = PYEONG_VALUES.filter(x => Math.abs(x - p) <= 3)
  const seo = {
    path: pyeongPath(p),
    ogPath: '/cal/pyeong/',
    name: `${p}평은 몇 제곱미터`,
    title: `${p}평 몇 제곱미터 - ${p}평 ㎡ 변환 ${f(m)}㎡`,
    description: `${p}평은 약 ${f(m)}㎡(제곱미터)입니다. 평을 제곱미터로 바꾸는 계산 방법과 가까운 평수의 환산표, 아파트 전용면적과 평형 표기의 차이를 함께 정리했습니다.`,
    intro: `${p}평을 제곱미터로 바꾸면 약 ${f(m)}㎡입니다.`,
    keywords: [`${p}평 몇 제곱미터`, `${p}평 제곱미터`, `${p}평 ㎡`, `${p}평 몇 m2`, `${p}평 면적`, '평수 계산', '평 제곱미터 변환'],
    alternateName: [`${p}평 제곱미터 변환`, `${p}평 몇 ㎡`],
    features: ['평 → 제곱미터 변환', '가까운 평수 환산표', '아파트 평형과 전용면적 비교'],
    category: 'UtilitiesApplication',
    modified: MODIFIED,
  }
  const faqs = [
    { q: `${p}평은 몇 제곱미터인가요?`,
      a: `${p}평 × 3.3058 = 약 ${f(m)}㎡입니다. 정사각형이라면 한 변이 약 ${side(m)}m인 넓이입니다.` },
    COMMON_FAQ,
    AREA_FAQ,
    { q: `${p}평 아파트의 전용면적은 얼마인가요?`,
      a: `"${p}평형"이 공급면적 기준이라면 전용면적은 단지에 따라 다르지만 보통 공급면적의 75~80% 정도입니다. 정확한 전용면적은 분양 공고나 등기부등본의 ㎡ 표기를 확인하세요.` },
  ]
  const body = (
    <DetailBody>
      <Card title={`${p}평 제곱미터 변환`}>
        <Highlights items={[
          { label: `${p}평`, value: `${f(m)}㎡`, sub: `${p} × 3.3058` },
          { label: '정사각형 한 변', value: `${side(m)}m`, sub: `${side(m)}m × ${side(m)}m` },
        ]} />
        <Para>1평은 400/121㎡(약 3.3058㎡)이므로 {p}평은 {p} × 400 ÷ 121 = {f(m)}㎡입니다. 건축물대장과 등기부등본, 분양 공고는 법정 계량 단위인 ㎡로 표기합니다.</Para>
      </Card>
      <Card title="가까운 평수 제곱미터 환산표" color="sky">
        <DataTable head={['평', '제곱미터(㎡)']}
          rows={near.map(x => ({ cells: [`${x}평`, `${f(toSqm(x))}㎡`], href: pyeongPath(x), current: x === p }))} />
      </Card>
      <Card title="아파트 전용면적과 흔한 평형" color="emerald">
        <DataTable head={['전용면적', '전용 평수', '흔한 평형 표기']}
          rows={APT_TYPES.map(a => ({ cells: [`${a.sqm}㎡`, `${f(toPyeong(a.sqm))}평`, a.type], href: sqmPath(a.sqm) }))} />
        <SmallNote>평형 표기는 공용 부분을 더한 공급면적 기준이라 단지마다 다를 수 있습니다.</SmallNote>
      </Card>
      <CtaLink href={`/cal/pyeong/?pyeong=${p}&active=pyeong`}>다른 평수 바로 변환하기</CtaLink>
      <Basis>1평 = 400/121㎡(약 3.305785㎡), 1㎡ = 0.3025평으로 계산하고 소수점 둘째 자리까지 반올림했습니다.</Basis>
    </DetailBody>
  )
  return { seo, faqs, body }
}

function buildSqm(m) {
  const p = toPyeong(m)
  const apt = aptOf(m)
  const seo = {
    path: sqmPath(m),
    ogPath: '/cal/pyeong/',
    name: `${m}제곱미터는 몇 평`,
    title: `${m}㎡ 몇 평 - ${m}제곱미터 평수 변환 ${f(p)}평`,
    description: `${m}㎡(제곱미터)는 약 ${f(p)}평입니다.${apt ? ` 아파트 전용 ${m}㎡는 흔히 ${apt.type}으로 불립니다.` : ` 전용 ${m}㎡가 국민주택 규모에 해당하는지도 확인할 수 있습니다.`} 계산 방법과 자주 쓰는 전용면적의 평수 환산표를 정리했습니다.`,
    intro: `${m}제곱미터를 평으로 바꾸면 약 ${f(p)}평입니다.`,
    keywords: [`${m}제곱미터 몇 평`, `${m}㎡ 몇 평`, `${m}m2 평수`, `전용 ${m} 평수`, `${m}제곱미터 평수`, '제곱미터 평 변환', '평수 계산'],
    alternateName: [`${m}㎡ 평수 변환`, `${m}제곱미터 몇 평`],
    features: ['제곱미터 → 평 변환', '아파트 전용면적별 평형', '자주 쓰는 면적 환산표'],
    category: 'UtilitiesApplication',
    modified: MODIFIED,
  }
  const faqs = [
    { q: `${m}제곱미터는 몇 평인가요?`,
      a: `${m}㎡ × 0.3025 = 약 ${f(p)}평입니다.${apt ? ` 아파트 전용면적 ${m}㎡라면 공용 부분을 더한 공급면적 기준으로 보통 ${apt.type}이라고 부릅니다.` : ''}` },
    COMMON_FAQ,
    AREA_FAQ,
    { q: `전용 ${m}㎡는 국민주택 규모인가요?`,
      a: m <= 85
        ? `네. 국민주택 규모는 주거 전용면적 85㎡ 이하(수도권·도시지역 기준)이므로 전용 ${m}㎡는 여기에 해당합니다.`
        : `아니요. 국민주택 규모는 주거 전용면적 85㎡ 이하이므로 전용 ${m}㎡는 국민주택 규모를 넘습니다.` },
  ]
  const body = (
    <DetailBody>
      <Card title={`${m}제곱미터 평수 변환`}>
        <Highlights items={[
          { label: `${m}㎡`, value: `${f(p)}평`, sub: `${m} × 0.3025` },
          { label: apt ? '흔한 평형 표기' : '정사각형 한 변', value: apt ? apt.type : `${side(m)}m`, sub: apt ? '공급면적 기준' : `${side(m)}m × ${side(m)}m` },
        ]} />
        <Para>1㎡는 121/400평(0.3025평)이므로 {m}㎡는 {m} × 0.3025 = {f(p)}평입니다. {m <= 85 ? `전용 ${m}㎡는 국민주택 규모(85㎡ 이하)에 해당합니다.` : `전용 ${m}㎡는 국민주택 규모(85㎡ 이하)보다 큽니다.`}</Para>
      </Card>
      <Card title="자주 쓰는 면적 평수 환산표" color="sky">
        <DataTable head={['제곱미터(㎡)', '평', '흔한 평형']}
          rows={SQM_VALUES.map(x => ({ cells: [`${x}㎡`, `${f(toPyeong(x))}평`, aptOf(x)?.type ?? '-'], href: sqmPath(x), current: x === m }))} />
        <SmallNote>평형 표기는 공용 부분을 더한 공급면적 기준이라 단지마다 다를 수 있습니다.</SmallNote>
      </Card>
      <CtaLink href={`/cal/pyeong/?sqm=${m}&active=sqm`}>다른 면적 바로 변환하기</CtaLink>
      <Basis>1㎡ = 0.3025평, 1평 = 400/121㎡(약 3.305785㎡)로 계산하고 소수점 둘째 자리까지 반올림했습니다.</Basis>
    </DetailBody>
  )
  return { seo, faqs, body }
}

function build(param) {
  if (param.startsWith('m2-')) {
    const m = Number(param.slice(3))
    return SQM_VALUES.includes(m) ? buildSqm(m) : null
  }
  const p = Number(param)
  return PYEONG_VALUES.includes(p) && param === String(p) ? buildPyeong(p) : null
}

const route = detailRoute({ key: 'value', values: [...PYEONG_VALUES, ...SQM_VALUES.map(m => `m2-${m}`)], build })
export const { generateStaticParams, generateMetadata } = route
export default route.Page
