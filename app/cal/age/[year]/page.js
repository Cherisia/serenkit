// 출생연도별 나이: /cal/age/1990/
import Link from 'next/link'
import { detailRoute } from '@/components/calculator/DetailRoute'
import { Basis, Card, CtaLink, DataTable, DetailBody, Highlights, LinkGrid, Para, SmallNote } from '@/components/calculator/DetailParts'
import LiveAge from '@/components/calculator/LiveAge'
import { agePath, BASE_YEAR, BIRTH_YEARS, pensionAge, schoolGrade } from '@/lib/ageYears'
import { yearGanji, zodiacPath, zodiacSlugOf } from '@/lib/zodiac'

export const dynamicParams = false

const MODIFIED = '2026-12-10'
const short = (y) => String(y).slice(2)   // 1990 → "90"

function build(param) {
  const y = Number(param)
  if (!BIRTH_YEARS.includes(y)) return null
  const after = BASE_YEAR - y, before = after - 1, yeon = after, seneun = after + 1
  const g = yearGanji(y)
  const grade = schoolGrade(y)
  const pa = pensionAge(y)
  const idx = BIRTH_YEARS.indexOf(y)
  const near = BIRTH_YEARS.slice(Math.max(0, idx - 3), idx + 4)

  const events = [
    { label: '초등학교 입학', year: y + 7, note: '3월' },
    { label: '중학교 입학', year: y + 13, note: '3월' },
    { label: '고등학교 입학', year: y + 16, note: '3월' },
    { label: '수능 응시 (재수 없이)', year: y + 18, note: '11월' },
    { label: '선거권 (만 18세)', year: y + 18, note: '생일부터' },
    { label: '술·담배 구매 가능', year: y + 19, note: '1월 1일부터' },
    { label: '민법상 성년 (만 19세)', year: y + 19, note: '생일부터' },
    { label: '정년 (만 60세)', year: y + 60, note: '생일 기준' },
    { label: `국민연금 수령 (만 ${pa}세)`, year: y + pa, note: '생일 다음 달부터' },
    { label: '기초연금·지하철 경로 우대 (만 65세)', year: y + 65, note: '생일부터' },
  ]

  const seo = {
    path: agePath(y),
    ogPath: '/cal/age/',
    name: `${y}년생 나이`,
    title: `${y}년생 나이 ${BASE_YEAR} - 만 나이 ${before}·${after}세`,
    description: `${y}년생(${short(y)}년생)은 ${BASE_YEAR}년에 생일 전 만 ${before}세, 생일 후 만 ${after}세입니다. 연 나이와 ${g.animal}띠, 학년, 입학·수능·정년·국민연금 수령 연도를 표로 정리했습니다.`,
    intro: `${y}년생은 ${BASE_YEAR}년 기준으로 생일이 지나면 만 ${after}세, 생일 전이면 만 ${before}세입니다.`,
    keywords: [`${y}년생 나이`, `${short(y)}년생 나이`, `${y}년생 만나이`, `${short(y)}년생 만 나이`, `${y}년생 띠`, `${y}년생 학번`, '만 나이 계산'],
    alternateName: [`${y}년생 나이`, `${short(y)}년생 나이`],
    features: ['출생연도별 만 나이·연 나이', '띠와 간지', '학년과 입학 연도', '정년·국민연금 수령 연도'],
    category: 'UtilitiesApplication',
    modified: MODIFIED,
  }

  const faqs = [
    { q: `${y}년생은 ${BASE_YEAR}년에 몇 살인가요?`,
      a: `만 나이로는 ${BASE_YEAR}년 생일 전까지 ${before}세, 생일이 지나면 ${after}세입니다. 연 나이는 ${yeon}세이고, 예전에 쓰던 세는 나이로는 ${seneun}살입니다.` },
    { q: `${y}년생은 무슨 띠인가요?`,
      a: `${y}년은 ${g.ganji}으로 ${g.color} ${g.animal}띠입니다. 다만 띠는 음력 설(또는 입춘)을 기준으로 바뀌므로 1월이나 2월 초에 태어났다면 전년도 띠일 수 있습니다.` },
    { q: `${y}년생은 몇 학번인가요?`,
      a: `재수 없이 대학에 들어갔다면 ${y + 19}학번입니다. 1~2월생 가운데 한 해 일찍 입학한 경우(빠른 ${short(y)})에는 ${y + 18}학번일 수 있습니다.` },
    { q: `${y}년생은 국민연금을 몇 살부터 받나요?`,
      a: `${y}년생의 노령연금 수급 개시 나이는 만 ${pa}세로, ${y + pa}년 생일이 지난 다음 달부터 받을 수 있습니다. 일찍 받는 조기노령연금은 최대 5년 앞당길 수 있지만 금액이 줄어듭니다.` },
    { q: '만 나이는 어떻게 계산하나요?',
      a: '올해 연도에서 태어난 연도를 뺀 뒤, 올해 생일이 아직 지나지 않았으면 1을 더 뺍니다. 2023년 6월 28일부터 법령과 공문서의 나이는 특별한 규정이 없으면 만 나이로 셉니다.' },
  ]

  const body = (
    <DetailBody>
      <Card title={`${y}년생 나이 요약 (${BASE_YEAR}년 기준)`}>
        <Highlights items={[
          { label: '만 나이 (생일 후)', value: `${after}세`, sub: `생일 전 ${before}세` },
          { label: '연 나이', value: `${yeon}세`, sub: `세는 나이 ${seneun}살` },
        ]} />
        <Para>
          {y}년({g.ganji})에 태어난 사람은 {g.color} {g.animal}띠입니다.
          {grade ? ` ${BASE_YEAR}년에는 ${grade}입니다.` : ''}
          {' '}{BASE_YEAR}년 생일이 지나면 만 {after}세, 생일 전에는 만 {before}세이며, 병역·청소년보호법처럼 연도로 나이를 세는 기준으로는 {yeon}세입니다.
        </Para>
        <LiveAge year={y} />
      </Card>

      <Card title={`${y}년생 주요 나이별 연도`} color="orange">
        <DataTable head={['구분', '연도', '시기']}
          rows={events.map(e => ({ cells: [e.label, `${e.year}년`, e.note], current: e.year === BASE_YEAR }))} />
        <SmallNote>학교 입학과 수능은 1~12월생이 같은 학년인 현재 제도를 기준으로 했습니다. 2008년 이전에는 1~2월생이 한 해 일찍 입학하기도 했습니다.</SmallNote>
      </Card>

      <Card title="가까운 출생연도 나이 비교" color="sky">
        <DataTable head={['출생연도', '만 나이 (생일 후)', '연 나이', '띠']}
          rows={near.map(x => {
            const gx = yearGanji(x)
            return { cells: [`${x}년생`, `${BASE_YEAR - x}세`, `${BASE_YEAR - x}세`, `${gx.animal}띠`], href: agePath(x), current: x === y }
          })} />
        <SmallNote>
          같은 {g.animal}띠의 다른 출생연도는 <Link href={zodiacPath(zodiacSlugOf(g.animal))} className="underline underline-offset-2 hover:text-amber-600">{g.animal}띠 나이</Link>에서 볼 수 있습니다.
        </SmallNote>
      </Card>

      <Card title="다른 출생연도 나이 보기" color="emerald">
        <LinkGrid cols={4} links={BIRTH_YEARS.filter(x => x % 5 === 0 || Math.abs(x - y) <= 2).map(x => ({ href: agePath(x), label: `${x}년생`, current: x === y }))} />
      </Card>

      <CtaLink href="/cal/age/">생년월일로 정확한 만 나이 계산하기</CtaLink>

      <Basis title="💡 계산 기준 안내">
        {BASE_YEAR}년을 기준으로 계산했습니다. 만 나이는 생일이 지났는지에 따라 달라지고, 연 나이는 올해 연도에서 출생연도를 뺀 값입니다. 국민연금 수급 개시 나이는 국민연금법 부칙의 출생연도별 기준을, 정년은 고령자고용법의 만 60세를 따랐습니다.
      </Basis>
    </DetailBody>
  )
  return { seo, faqs, body }
}

const route = detailRoute({ key: 'year', values: BIRTH_YEARS, build })
export const { generateStaticParams, generateMetadata } = route
export default route.Page
