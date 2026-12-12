import PageHero, { PageShell } from '@/components/share/PageHero'
import Link from 'next/link'
import { CATEGORIES } from '@/lib/categories'
import { COLOR_TOOLS } from '@/lib/colorTools'
import { DEV_TOOLS } from '@/lib/devTools'
import FaqSection from '@/components/calculator/FaqSection'
import JsonLd from '@/components/share/JsonLd'
import { ogImage } from '@/lib/seo'
import AdUnit, { AD_SLOT_MIDDLE, AD_SLOT_BOTTOM, AD_SLOT_SIDEBAR_L, AD_SLOT_SIDEBAR_R } from '@/components/share/AdUnit'

const BASE_URL = 'https://serenkit.com'

const totalCalcs = CATEGORIES.reduce((sum, cat) => sum + cat.calcs.length, 0)

// 카드에 보여줄 계산기 (검색량이 많은 순으로 고름)
const POPULAR_CALCS = ['dday', 'severance', 'salary', 'loan', 'date-diff', 'age', 'hourly', 'char-count']
  .map(slug => CATEGORIES.flatMap(cat => cat.calcs).find(calc => calc.url === `/cal/${slug}/`))
  .filter(Boolean)

const TITLE = '디데이부터 퇴직금까지, 바로 쓰는 생활 계산기 | serenkit'
const DESCRIPTION = '디데이부터 퇴직금까지, 필요할 때 바로 쓰는 생활 계산기 serenkit. 날짜와 나이, 연봉 실수령액, 퇴직금, 대출 이자 등 생활 속 계산을 설치나 가입 없이 바로 할 수 있습니다.'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: ['날짜 계산기', '디데이 계산기', '나이 계산기', '연봉 계산기', '퇴직금 계산기', '대출 이자 계산기', '평수 계산기', '글자수 세기'],
  alternates: { canonical: `${BASE_URL}/` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE_URL}/`,
    type: 'website',
    siteName: 'serenkit',
    locale: 'ko_KR',
    images: [{ url: '/og-image.png?v=3', width: 1200, height: 630, alt: 'serenkit - 디데이부터 퇴직금까지, 바로 쓰는 생활 계산기' }],
  },
}

const faqs = [
  { q: 'serenkit은 어떤 사이트인가요?', a: 'serenkit은 날짜와 나이, 퇴직금, 대출 이자 등 생활 속 계산을 바로 할 수 있는 한국어 계산기 사이트입니다. 색상 도구와 개발자 도구도 함께 쓸 수 있습니다.' },
  { q: '어떤 계산을 할 수 있나요?', a: '디데이, 날짜, 나이, 음력 계산부터 연봉 실수령액, 퇴직금, 실업급여, 대출 이자, 종합소득세까지 할 수 있습니다. 비만도와 배란일, 평수와 단위 변환, 글자수 세기도 있습니다.' },
  { q: '설치하거나 회원가입을 해야 하나요?', a: '아니요, 설치나 회원가입 없이 바로 쓸 수 있습니다. PC와 스마트폰 모두 웹 브라우저에서 이용하면 됩니다.' },
  { q: '급여와 세금 계산은 몇 년도 기준인가요?', a: '연봉 실수령액, 실업급여, 시급, 종합소득세는 2026년 기준으로 계산합니다. 2026년 최저시급은 10,320원이고, 실업급여 1일 상한액은 68,100원입니다.' },
  { q: '계산 결과를 그대로 믿어도 되나요?', a: '결과는 입력한 값으로 계산한 예상 금액입니다. 비과세 수당이나 개인별 공제에 따라 실제와 다를 수 있으니, 정확한 금액은 회사나 담당 기관에서 확인하세요.' },
  { q: '입력한 정보가 저장되나요?', a: '계산은 이용자의 브라우저에서 처리되며, 입력한 값을 serenkit 서버에 저장하지 않습니다. 다만 결과 링크에는 입력한 값이 들어 있으니 공유할 때 확인하세요.' },
  { q: '계산 결과를 공유할 수 있나요?', a: '네, 계산 결과 아래의 공유 버튼으로 링크를 복사하거나 이미지로 저장할 수 있습니다. 링크를 열면 입력한 값이 그대로 채워집니다.' },
  { q: '계산 기준과 출처는 어디서 확인할 수 있나요?', a: '소개 페이지에 계산마다 쓰는 공식 출처를 정리해 두었습니다. 급여·세금은 국세청 간이세액표와 4대보험 기관의 2026년 요율 고시, 음력 변환은 한국천문연구원 자료, BMI는 세계보건기구와 대한비만학회 기준을 따릅니다.' },
]

// 홈 구조화 데이터. WebSite·Organization은 layout.js가 선언하므로 @id로 참조만 한다.
const allTools = [...CATEGORIES.flatMap(cat => cat.calcs), ...COLOR_TOOLS, ...DEV_TOOLS]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${BASE_URL}/#webpage`,
  url: `${BASE_URL}/`,
  name: TITLE,
  headline: '디데이부터 퇴직금까지, 필요할 때 바로 쓰는 생활 계산기',
  description: DESCRIPTION,
  inLanguage: 'ko-KR',
  dateModified: '2026-12-12',
  isPartOf: { '@id': `${BASE_URL}/#website` },
  about: { '@id': `${BASE_URL}/#organization` },
  publisher: { '@id': `${BASE_URL}/#organization` },
  primaryImageOfPage: { '@type': 'ImageObject', url: `${BASE_URL}/og-image.png?v=3`, width: 1200, height: 630 },
  hasPart: [
    { '@type': 'CollectionPage', name: '생활 계산기', url: `${BASE_URL}/cal/` },
    { '@type': 'CollectionPage', name: '색상 도구', url: `${BASE_URL}/color/` },
    { '@type': 'CollectionPage', name: '개발자 도구', url: `${BASE_URL}/dev/` },
  ],
  mainEntity: { '@id': `${BASE_URL}/#tools` },
}

// 홈 캐러셀: 검색 수요가 가장 큰 도구 10개 (인기 카드 8개 + 평수·실업급여)
// 하위 페이지의 캐러셀(lib/carousel.js)과 같은 형식의 독립 JSON-LD로 두고 image를 넣는다.
const TOP_TOOLS = [...POPULAR_CALCS.map(c => c.url), '/cal/pyeong/', '/cal/unemployment/']
  .map(url => allTools.find(t => t.url === url))
  .filter(Boolean)

const toolListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': `${BASE_URL}/#tools`,
  name: 'serenkit 인기 계산기',
  description: '디데이와 퇴직금, 연봉 실수령액, 대출 이자, 나이, 시급, 글자수 세기처럼 가장 많이 찾는 생활 계산을 설치나 가입 없이 바로 할 수 있는 serenkit 인기 계산기입니다.',
  url: `${BASE_URL}/`,
  inLanguage: 'ko-KR',
  numberOfItems: TOP_TOOLS.length,
  itemListElement: TOP_TOOLS.map((tool, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: tool.name,
    description: tool.desc,
    image: `${BASE_URL}${ogImage(tool.url)}`,
    url: `${BASE_URL}${tool.url}`,
  })),
}

function CardArrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
      className="w-5 h-5 text-stone-400 group-hover:text-stone-800 group-hover:translate-x-1 transition duration-300">
      <path d="M9 5l7 7-7 7" />
    </svg>
  )
}

export default function Home() {
  return (
    <PageShell as="main" className="min-h-screen">
      <JsonLd data={jsonLd} />
      <JsonLd data={toolListJsonLd} />
      {/* 히어로 */}
      <PageHero spacious
        title={<>디데이부터 퇴직금까지,{' '}<br />필요할 때 바로 쓰는 생활 계산기</>}
        desc="serenkit은 날짜와 나이, 퇴직금, 대출 이자 등 생활 속 계산을 설치나 가입 없이 바로 할 수 있는 사이트입니다."
      />

      {/* 데스크탑: 좌측사이드바 | 중앙콘텐츠 | 우측사이드바 */}
      <div className="2xl:grid 2xl:grid-cols-[320px_1fr_320px] 2xl:items-start">

        {/* 좌측 사이드바 광고 — 데스크탑(2xl+) 전용 */}
        <div className="hidden 2xl:flex justify-center pt-10">
          <div className="sticky top-24 w-[300px]">
            <AdUnit slot={AD_SLOT_SIDEBAR_L} fullWidth={false} />
          </div>
        </div>

        {/* 중앙 콘텐츠 */}
        <div>
          {/* 세 카테고리 카드 */}
          <div className="container md:w-11/12 w-[92%] 2xl:w-full mx-auto mt-10">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

              {/* 계산기 */}
              <div
                className="group relative flex flex-col bg-white border border-stone-300/80 rounded-3xl overflow-hidden shadow-[0_1px_3px_rgb(28_25_23/0.06),0_6px_20px_-4px_rgb(28_25_23/0.10)] hover:shadow-[0_2px_6px_rgb(28_25_23/0.08),0_16px_36px_-8px_rgb(28_25_23/0.18)] hover:-translate-y-1 transition-all duration-300 hover:border-stone-300">
                <div className="bg-[#F5ECDA] p-8 flex items-center gap-3">
                  <span aria-hidden="true" className="text-4xl">🧮</span>
                  <div>
                    <p className="text-sm font-black text-[#443516]/70 uppercase tracking-widest">Calculators</p>
                    <h2 className="text-2xl font-black text-[#443516]"><Link href="/cal/" className="after:absolute after:inset-0">생활 계산기</Link></h2>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-sm text-stone-500 leading-relaxed mb-5 break-keep">
                    헷갈리는 날짜와 돈 계산, 값만 넣으면 답이 바로 나와요.
                  </p>
                  <ul className="grid grid-cols-2 gap-x-4 mb-6">
                    {POPULAR_CALCS.map(calc => (
                      <li key={calc.url} className="min-w-0">
                        <Link href={calc.url} className="relative z-10 flex items-center gap-1.5 py-1.5 text-sm text-stone-600">
                          <span className="shrink-0 w-4 text-center">{calc.icon}</span>
                          <span className="truncate">{calc.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between mt-auto pt-5 border-t border-stone-100">
                    <span className="text-sm text-stone-500">{totalCalcs}개 계산기</span>
                    <CardArrow />
                  </div>
                </div>
              </div>

              {/* 색상 도구 */}
              <div
                className="group relative flex flex-col bg-white border border-stone-300/80 rounded-3xl overflow-hidden shadow-[0_1px_3px_rgb(28_25_23/0.06),0_6px_20px_-4px_rgb(28_25_23/0.10)] hover:shadow-[0_2px_6px_rgb(28_25_23/0.08),0_16px_36px_-8px_rgb(28_25_23/0.18)] hover:-translate-y-1 transition-all duration-300 hover:border-stone-300">
                <div className="bg-[#F3E3E3] p-8 flex items-center gap-3">
                  <span aria-hidden="true" className="text-4xl">🎨</span>
                  <div>
                    <p className="text-sm font-black text-[#4c2328]/70 uppercase tracking-widest">Color Tools</p>
                    <h2 className="text-2xl font-black text-[#4c2328]"><Link href="/color/" className="after:absolute after:inset-0">색상 도구</Link></h2>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-sm text-stone-500 leading-relaxed mb-5 break-keep">
                    마음에 드는 색을 찾고, 어울리는 조합까지 만들어 보세요.
                  </p>
                  <ul className="grid grid-cols-2 gap-x-4 mb-6">
                    {COLOR_TOOLS.map(tool => (
                      <li key={tool.url} className="min-w-0">
                        <Link href={tool.url} className="relative z-10 flex items-center gap-1.5 py-1.5 text-sm text-stone-600">
                          <span className="shrink-0 w-4 text-center">{tool.icon}</span>
                          <span className="truncate">{tool.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between mt-auto pt-5 border-t border-stone-100">
                    <span className="text-sm text-stone-500">{COLOR_TOOLS.length}개 도구</span>
                    <CardArrow />
                  </div>
                </div>
              </div>

              {/* 개발자 도구 */}
              <div
                className="group relative flex flex-col bg-white border border-stone-300/80 rounded-3xl overflow-hidden shadow-[0_1px_3px_rgb(28_25_23/0.06),0_6px_20px_-4px_rgb(28_25_23/0.10)] hover:shadow-[0_2px_6px_rgb(28_25_23/0.08),0_16px_36px_-8px_rgb(28_25_23/0.18)] hover:-translate-y-1 transition-all duration-300 hover:border-stone-300">
                <div className="bg-[#E9EBDA] p-8 flex items-center gap-3">
                  <span aria-hidden="true" className="text-4xl">🛠️</span>
                  <div>
                    <p className="text-sm font-black text-[#343818]/70 uppercase tracking-widest">Dev Tools</p>
                    <h2 className="text-2xl font-black text-[#343818]"><Link href="/dev/" className="after:absolute after:inset-0">개발자 도구</Link></h2>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-sm text-stone-500 leading-relaxed mb-5 break-keep">
                    번거로운 변환과 테스트, 데이터 전송 없이 안전하게 끝내요.
                  </p>
                  <ul className="grid grid-cols-2 gap-x-4 mb-6">
                    {DEV_TOOLS.map(tool => (
                      <li key={tool.url} className="min-w-0">
                        <Link href={tool.url} className="relative z-10 flex items-center gap-1.5 py-1.5 text-sm text-stone-600">
                          <span className="shrink-0 w-4 text-center">{tool.icon}</span>
                          <span className="truncate">{tool.name}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between mt-auto pt-5 border-t border-stone-100">
                    <span className="text-sm text-stone-500">{DEV_TOOLS.length}개 도구</span>
                    <CardArrow />
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* 광고 B — 카드 아래 (태블릿+) */}
          <div className="container md:w-11/12 w-[92%] 2xl:w-full mx-auto mt-6 hidden md:block">
            <AdUnit slot={AD_SLOT_MIDDLE} />
          </div>
          {/* 광고 C — 하단 (태블릿+) */}
          <div className="container md:w-11/12 w-[92%] 2xl:w-full mx-auto mt-4 hidden md:block">
            <AdUnit slot={AD_SLOT_BOTTOM} />
          </div>

          <FaqSection faqs={faqs} path="/" large />
        </div>

        {/* 우측 사이드바 광고 — 데스크탑(2xl+) 전용 */}
        <div className="hidden 2xl:flex justify-center pt-10">
          <div className="sticky top-24 w-[300px]">
            <AdUnit slot={AD_SLOT_SIDEBAR_R} fullWidth={false} />
          </div>
        </div>

      </div>
    </PageShell>
  )
}
