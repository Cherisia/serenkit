// MBTI 유형별 궁합: /cal/mbti/infp/
import { detailRoute } from '@/components/calculator/DetailRoute'
import { Basis, Card, CtaLink, DataTable, DetailBody, Highlights, LinkGrid, Para, SmallNote } from '@/components/calculator/DetailParts'
import { calcCompat, TYPES } from '@/lib/mbti'

export const dynamicParams = false

const MODIFIED = '2026-12-10'
const GROUPS = { NT: '분석가형', NF: '외교관형', SJ: '관리자형', SP: '탐험가형' }
const SLUGS = TYPES.map(t => t.code.toLowerCase())
const mbtiPath = (code) => `/cal/mbti/${code.toLowerCase()}/`
const typeOf = (code) => TYPES.find(t => t.code === code)
// 받침이 있으면 '과', 없으면 '와'
const wa = (word) => ((word.charCodeAt(word.length - 1) - 0xac00) % 28 ? '과' : '와')

function build(slug) {
  const me = TYPES.find(t => t.code.toLowerCase() === slug)
  if (!me) return null
  const ranked = TYPES
    .map(t => ({ t, c: calcCompat(me.code, t.code) }))
    .sort((a, b) => b.c.score - a.c.score || a.t.code.localeCompare(b.t.code))
  const others = ranked.filter(r => r.t.code !== me.code)
  const best = others.slice(0, 3), worst = others.slice(-3).reverse()
  const golden = others.filter(r => r.c.isGolden).map(r => r.t.code)
  const self = calcCompat(me.code, me.code)
  const label = `${me.code}(${me.name})`

  const seo = {
    path: mbtiPath(me.code),
    ogPath: '/cal/mbti/',
    name: `${me.code} 궁합`,
    title: `${me.code} 궁합 - ${me.code} 잘 맞는 MBTI 순위`,
    description: `${label}${wa(me.name)} 가장 잘 맞는 MBTI는 ${best.map(b => b.t.code).join(', ')}입니다. 16가지 유형과의 궁합 점수와 관계 유형, 잘 맞는 이유와 부딪히기 쉬운 점을 정리했습니다.`,
    intro: `${me.code}와 16가지 MBTI 유형의 궁합 점수를 순위로 비교할 수 있습니다.`,
    keywords: [`${me.code} 궁합`, `${me.code} 잘 맞는 MBTI`, `${me.code} 연애 궁합`, `${me.code} 최악 궁합`, `${me.code} 소울메이트`, `${me.name} 궁합`, 'MBTI 궁합'],
    alternateName: [`${me.code} 궁합`, `${me.code} 궁합표`],
    features: ['16가지 유형과의 궁합 점수 순위', '잘 맞는 유형과 어려운 유형', '성향별 궁합 설명'],
    category: 'EntertainmentApplication',
    modified: MODIFIED,
  }

  const faqs = [
    { q: `${me.code}와 가장 잘 맞는 MBTI는 무엇인가요?`,
      a: `이 계산기 기준으로 ${me.code}와 궁합 점수가 가장 높은 유형은 ${best.map(b => `${b.t.code}(${b.c.score}점)`).join(', ')}입니다.${golden.length ? ` 특히 ${golden.join(', ')}는 인식 방식(N·S)이 같으면서 나머지 성향이 서로 반대인 황금 조합입니다.` : ''}` },
    { q: `${me.code}와 잘 안 맞는 MBTI는 무엇인가요?`,
      a: `점수가 가장 낮은 유형은 ${worst.map(w => `${w.t.code}(${w.c.score}점)`).join(', ')}입니다. 세상을 바라보는 방식(N·S)이 달라 대화의 초점이 엇갈리기 쉽지만, 서로 다른 시각을 배울 수 있는 관계이기도 합니다.` },
    { q: `${me.code}끼리 만나면 어떤가요?`,
      a: `같은 유형끼리는 ${self.score}점으로 "${self.tier}"입니다. 서로를 잘 이해하지만 같은 약점이 겹쳐 부딪힐 수 있습니다.` },
    { q: 'MBTI 궁합 점수는 어떻게 정해지나요?',
      a: '인식 방식(N·S)이 같으면 점수를 크게 더하고, 에너지 방향(E·I)과 판단 방식(T·F)은 서로 다를 때, 생활 방식(J·P)은 같을 때 점수를 더하는 방식입니다. 재미로 보는 참고 자료이며 실제 관계는 사람마다 다릅니다.' },
  ]

  const body = (
    <DetailBody>
      <Card title={`${label} 궁합 요약`} color="violet">
        <Highlights items={[
          { label: '가장 잘 맞는 유형', value: best[0].t.code, sub: `${best[0].c.score}점 · ${best[0].c.tier}` },
          { label: '가장 어려운 유형', value: worst[0].t.code, sub: `${worst[0].c.score}점 · ${worst[0].c.tier}` },
        ]} />
        <Para>
          {me.code}는 {GROUPS[me.group]}에 속하는 {me.name} 유형입니다.
          궁합 점수가 높은 순서로 {best.map(b => `${b.t.code}(${typeOf(b.t.code).name})`).join(', ')}{wa(best[2].t.name)} 잘 맞고,
          {' '}{worst.map(w => w.t.code).join(', ')}와는 서로 맞춰 가는 노력이 필요한 편입니다.
        </Para>
      </Card>

      <Card title={`${me.code} 궁합 순위 (16유형)`} color="orange">
        <DataTable head={['상대 유형', '점수', '관계']}
          rows={ranked.map(({ t, c }) => ({
            cells: [`${t.code} ${t.name}`, `${c.score}점`, c.tier],
            href: mbtiPath(t.code),
            current: t.code === me.code,
          }))} />
        <SmallNote>상대 유형을 누르면 그 유형의 궁합 순위를 볼 수 있습니다.</SmallNote>
      </Card>

      <Card title={`${me.code}와 ${best[0].t.code}가 잘 맞는 이유`} color="emerald">
        <DataTable head={['성향', '조합', '특징']}
          rows={best[0].c.dims.map(d => ({ cells: [d.label, d.result, d.desc.replace(/\s*\p{Extended_Pictographic}.*$/u, '')] }))} />
      </Card>

      <Card title="다른 MBTI 궁합 보기" color="sky">
        <LinkGrid cols={4} links={TYPES.map(t => ({ href: mbtiPath(t.code), label: t.code, current: t.code === me.code }))} />
      </Card>

      <CtaLink href={`/cal/mbti/?typeA=${me.code}&typeB=${best[0].t.code}`}>두 사람 MBTI 궁합 자세히 보기</CtaLink>

      <Basis>
        궁합 점수는 serenkit MBTI 궁합 계산기의 기준(인식 방식 N·S 일치, E·I와 T·F의 보완, J·P 일치)으로 계산했습니다. MBTI 궁합은 과학적으로 검증된 지표가 아니므로 재미로 참고하세요.
      </Basis>
    </DetailBody>
  )
  return { seo, faqs, body }
}

const route = detailRoute({ key: 'type', values: SLUGS, build })
export const { generateStaticParams, generateMetadata } = route
export default route.Page
