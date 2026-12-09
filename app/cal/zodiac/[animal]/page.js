// 띠별 나이: /cal/zodiac/horse/
import { detailRoute } from '@/components/calculator/DetailRoute'
import { Basis, Card, CtaLink, DataTable, DetailBody, Highlights, LinkGrid, Para, SmallNote } from '@/components/calculator/DetailParts'
import { agePath, BASE_YEAR, BIRTH_YEARS } from '@/lib/ageYears'
import { yearGanji, ZODIAC_SLUGS, zodiacPath } from '@/lib/zodiac'

export const dynamicParams = false

const MODIFIED = '2026-12-10'
const SLUGS = Object.keys(ZODIAC_SLUGS)

function build(slug) {
  const animal = ZODIAC_SLUGS[slug]
  if (!animal) return null
  // 1936~2047 사이 해당 띠 연도
  const years = Array.from({ length: 112 }, (_, i) => 1936 + i).filter(y => yearGanji(y).animal === animal)
  const born = years.filter(y => y <= BASE_YEAR)
  const next = years.find(y => y > BASE_YEAR)
  const g = yearGanji(years[0])
  const recent = born.slice(-6).reverse()       // 최근 출생연도 6개
  const ages = recent.map(y => BASE_YEAR - y)
  const compat = g.compat

  const seo = {
    path: zodiacPath(slug),
    ogPath: '/cal/zodiac/',
    name: `${animal}띠 나이`,
    title: `${animal}띠 나이 ${BASE_YEAR} - ${animal}띠 출생연도·만 나이 표`,
    description: `${animal}띠는 ${recent.slice(0, 4).reverse().join(', ')}년생입니다. ${BASE_YEAR}년 기준 ${animal}띠 출생연도별 만 나이와 연 나이, 간지, 잘 맞는 띠를 표로 정리했습니다.`,
    intro: `${animal}띠 출생연도와 ${BASE_YEAR}년 기준 나이를 한눈에 확인할 수 있습니다.`,
    keywords: [`${animal}띠 나이`, `${animal}띠 년생`, `${animal}띠 출생연도`, `${animal}띠 만 나이`, `${animal}띠 궁합`, '띠별 나이', '띠 계산'],
    alternateName: [`${animal}띠 나이`, `${animal}띠 출생연도`],
    features: ['띠별 출생연도와 만 나이', '간지와 색깔 띠', '잘 맞는 띠'],
    category: 'EntertainmentApplication',
    modified: MODIFIED,
  }

  const faqs = [
    { q: `${animal}띠는 몇 년생인가요?`,
      a: `${animal}띠는 12년마다 돌아오며 ${born.slice(-8).join(', ')}년생이 ${animal}띠입니다.${next ? ` 다음 ${animal}띠 해는 ${next}년입니다.` : ''}` },
    { q: `${BASE_YEAR}년에 ${animal}띠는 몇 살인가요?`,
      a: `${BASE_YEAR}년 생일이 지난 뒤 만 나이로 ${recent.map((y, i) => `${y}년생 ${ages[i]}세`).join(', ')}입니다. 생일 전이라면 각각 한 살 적습니다.` },
    { q: `${animal}띠와 잘 맞는 띠는 무엇인가요?`,
      a: `전통적으로 ${animal}띠는 ${compat.join('띠, ')}띠와 잘 맞는다고 봅니다. 띠 궁합은 재미로 보는 풍습이니 참고만 하세요.` },
    { q: '1월이나 2월 초에 태어나면 띠가 다른가요?',
      a: '띠는 양력 1월 1일이 아니라 음력 설이나 입춘(2월 4일 무렵)에 바뀝니다. 그래서 1월이나 2월 초에 태어났다면 전년도 띠일 수 있으니 생년월일로 정확히 확인하세요.' },
  ]

  const body = (
    <DetailBody>
      <Card title={`${animal}띠 나이 요약 (${BASE_YEAR}년 기준)`}>
        <Highlights items={[
          { label: '가장 최근 출생연도', value: `${born.at(-1)}년생`, sub: `만 ${BASE_YEAR - born.at(-1)}세 (생일 후)` },
          { label: `다음 ${animal}띠 해`, value: next ? `${next}년` : '-', sub: next ? yearGanji(next).ganji : '' },
        ]} />
        <Para>
          {g.emoji} {animal}띠는 12간지 가운데 {['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'].indexOf(animal) + 1}번째 띠로, 12년마다 돌아옵니다.
          같은 {animal}띠라도 천간에 따라 색이 달라 {recent.slice(0, 3).map(y => `${y}년은 ${yearGanji(y).color} ${animal}띠`).join(', ')}입니다.
        </Para>
      </Card>

      <Card title={`${animal}띠 출생연도별 나이`} color="orange">
        <DataTable head={['출생연도', '간지', '만 나이 (생일 후)', '연 나이']}
          rows={born.slice().reverse().map(y => ({
            cells: [`${y}년생`, `${yearGanji(y).ganji} (${yearGanji(y).color} ${animal})`, `${BASE_YEAR - y}세`, `${BASE_YEAR - y}세`],
            href: BIRTH_YEARS.includes(y) ? agePath(y) : undefined,
          }))} />
        <SmallNote>{BASE_YEAR}년 생일 전이라면 만 나이는 표보다 한 살 적습니다. 출생연도를 누르면 학년과 정년, 국민연금 수령 연도까지 볼 수 있습니다.</SmallNote>
      </Card>

      <Card title="다른 띠 나이 보기" color="violet">
        <LinkGrid cols={4} links={SLUGS.map(s => ({ href: zodiacPath(s), label: `${ZODIAC_SLUGS[s]}띠`, current: s === slug }))} />
        <SmallNote>{animal}띠와 잘 맞는 띠: {compat.map(c => `${c}띠`).join(', ')}</SmallNote>
      </Card>

      <CtaLink href="/cal/zodiac/">생년월일로 띠와 별자리 확인하기</CtaLink>

      <Basis title="💡 계산 기준 안내">
        {BASE_YEAR}년을 기준으로 계산했습니다. 띠는 해당 연도의 지지(12간지)로, 색은 천간(갑을 푸른, 병정 붉은, 무기 황금, 경신 흰, 임계 검은)으로 정했습니다. 띠가 바뀌는 날은 음력 설 또는 입춘으로 보는 견해가 있어 1~2월생은 생년월일로 확인하는 것이 정확합니다.
      </Basis>
    </DetailBody>
  )
  return { seo, faqs, body }
}

const route = detailRoute({ key: 'animal', values: SLUGS, build })
export const { generateStaticParams, generateMetadata } = route
export default route.Page

