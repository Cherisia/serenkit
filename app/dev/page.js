import Link from 'next/link'
import { DEV_TOOLS } from '@/lib/devTools'
import { FavoriteCardButton } from '@/components/share/FavoriteButton'
import AdUnit, { AD_SLOT_MIDDLE, AD_SLOT_SIDEBAR_L, AD_SLOT_SIDEBAR_R } from '@/components/share/AdUnit'
import PageHero, { PageShell } from '@/components/share/PageHero'
import JsonLd from '@/components/share/JsonLd'
import { listJsonLd, pageMetadata } from '@/lib/seo'
import { carouselJsonLd } from '@/lib/carousel'

const seo = {
  path: '/dev/',
  name: 'Base64부터 정규식까지, 바로 쓰는 개발자 도구',
  title: '개발자 도구 - Base64·타임스탬프·UUID·정규식',
  description: 'Base64 디코딩과 인코딩, 타임스탬프 변환, URL 인코딩, UUID 생성, 정규식 테스트까지 개발할 때 자주 쓰는 기능을 설치 없이 바로 쓸 수 있습니다. 입력한 값은 브라우저에서만 처리합니다.',
  intro: 'Base64와 URL 인코딩, 타임스탬프 변환, UUID 생성, 정규식 테스트를 설치 없이 바로 할 수 있습니다.',
  keywords: ['Base64 디코딩', '타임스탬프 변환', 'URL 인코딩', 'UUID 생성기', '정규식 테스트', '개발자 도구'],
  modified: '2026-12-09',
}

export const metadata = pageMetadata(seo)

const USE_CASES = [
  {
    icon: '🔧', title: '백엔드 개발자',
    color: 'from-violet-400 to-purple-500',
    bg: 'bg-violet-50', border: 'border-violet-100', titleColor: 'text-violet-700',
    items: [
      'Unix 타임스탬프 → 날짜 즉시 변환',
      'JWT 페이로드 Base64 디코딩',
      'API 쿼리 파라미터 인코딩 검증',
      'DB 기본키용 UUID 빠르게 생성',
      '로그 시간값 사람이 읽기 좋게 변환',
    ],
  },
  {
    icon: '🎨', title: '프론트엔드 개발자',
    color: 'from-sky-400 to-cyan-500',
    bg: 'bg-sky-50', border: 'border-sky-100', titleColor: 'text-sky-700',
    items: [
      'data URI 이미지 Base64 인코딩',
      'URL 파라미터 인코딩/디코딩 테스트',
      'React key prop용 UUID 생성',
      '타임스탬프 기반 날짜 표시 디버깅',
      '로컬스토리지 키 충돌 방지용 UUID',
    ],
  },
  {
    icon: '🛠️', title: 'DevOps · 시스템 엔지니어',
    color: 'from-indigo-400 to-blue-500',
    bg: 'bg-indigo-50', border: 'border-indigo-100', titleColor: 'text-indigo-700',
    items: [
      '서버 로그 타임스탬프 변환 확인',
      '환경변수 Base64 인코딩/디코딩',
      'Kubernetes 시크릿 인코딩 검증',
      'API 게이트웨이 요청 ID 생성',
      'cron 스케줄 타임스탬프 검증',
    ],
  },
]

const FEATURES = [
  { icon: '⚡', title: '브라우저에서 즉시 처리', desc: '서버 전송 없이 브라우저에서 모든 변환이 이루어집니다. 민감한 데이터도 안전하게 처리할 수 있어요.',
    color: 'from-violet-400 to-purple-400', bg: 'bg-violet-50', border: 'border-violet-100', titleColor: 'text-violet-700' },
  { icon: '🔒', title: '프라이버시 보호', desc: '입력한 텍스트, 키값, 토큰 등 어떤 데이터도 외부 서버로 전송되지 않습니다.',
    color: 'from-sky-400 to-cyan-400', bg: 'bg-sky-50', border: 'border-sky-100', titleColor: 'text-sky-700' },
  { icon: '📋', title: '원클릭 복사', desc: '변환 결과를 클릭 한 번으로 클립보드에 복사합니다. UUID는 개별 또는 전체 복사가 가능해요.',
    color: 'from-indigo-400 to-blue-400', bg: 'bg-indigo-50', border: 'border-indigo-100', titleColor: 'text-indigo-700' },
]

export default function DevHomePage() {
  return (
    <PageShell as="main">
      <JsonLd data={listJsonLd(seo)} />
      <JsonLd data={carouselJsonLd('dev')} />

      {/* 히어로 */}
      <PageHero title={seo.name} desc={seo.intro} />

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
      <div className="container md:w-11/12 w-[92%] 2xl:w-full mx-auto mt-10 space-y-14">

        {/* 도구 목록 */}
        <section>
          <div className="flex items-center gap-3 mb-7">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-slate-600 to-zinc-700 flex items-center justify-center text-xl shrink-0">
              🛠️
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-700">개발자 도구</h2>
              <p className="text-sm text-stone-600">필요한 기능을 골라보세요</p>
            </div>
            <div className="flex-1 h-px bg-stone-300 ml-1" />
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {DEV_TOOLS.map(tool => (
              <li key={tool.key} className="group/card relative">
                <FavoriteCardButton url={tool.url} color="slate" />
                <Link
                  href={tool.url}
                  className="group flex flex-col h-full bg-white border border-stone-300 rounded-2xl p-5 shadow-[0_1px_3px_rgb(28_25_23/0.08)] group-hover/card:shadow-[0_2px_6px_rgb(28_25_23/0.08),0_12px_28px_-6px_rgb(28_25_23/0.18)] transition-all duration-200 group-hover/card:-translate-y-1"
                >
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center text-xl mb-4`}>
                    {tool.icon}
                  </div>
                  <h3 className="text-base font-bold text-stone-800 mb-1.5">
                    {tool.name}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed flex-1">{tool.desc}</p>
                  <div className="mt-auto pt-4 self-end text-xs font-bold text-stone-700 flex items-center gap-0.5">
                    바로 사용하기 <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 text-stone-600"><path d="M9 5l7 7-7 7" /></svg>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* 광고 — 도구 목록 아래 (모든 디바이스) */}
        <AdUnit slot={AD_SLOT_MIDDLE} className="my-2" />

        {/* 활용 예시 */}
        <section>
          <div className="flex items-center gap-3 mb-7">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-slate-600 to-zinc-700 flex items-center justify-center text-xl shrink-0">
              📌
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-700">활용 예시</h2>
              <p className="text-sm text-stone-600">이럴 때 이렇게 써보세요</p>
            </div>
            <div className="flex-1 h-px bg-stone-300 ml-1" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {USE_CASES.map(({ icon, title, color, bg, border, titleColor, items }) => (
              <article key={title} className={`${bg} ${border} border rounded-2xl p-5`}>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-sm shrink-0`}>
                    {icon}
                  </div>
                  <h3 className={`text-sm font-black ${titleColor}`}>{title}</h3>
                </div>
                <ul className="space-y-1.5">
                  {items.map(item => (
                    <li key={item} className="flex items-start gap-1.5 text-xs text-stone-700">
                      <span className="text-stone-500 mt-0.5 shrink-0">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 광고 — 활용 예시 아래 (태블릿·데스크탑 전용) */}
        <AdUnit slot={AD_SLOT_MIDDLE} className="my-2 hidden md:block" />

        {/* 도구 특징 */}
        <section>
          <div className="flex items-center gap-3 mb-7">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-slate-600 to-zinc-700 flex items-center justify-center text-xl shrink-0">
              ✨
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-700">도구 특징</h2>
              <p className="text-sm text-stone-600">이런 점이 편리합니다</p>
            </div>
            <div className="flex-1 h-px bg-stone-300 ml-1" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {FEATURES.map(({ icon, title, desc, color, bg, border, titleColor }) => (
              <article key={title} className={`${bg} ${border} border rounded-2xl p-5`}>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-sm shrink-0`}>
                    {icon}
                  </div>
                  <h3 className={`text-sm font-black ${titleColor}`}>{title}</h3>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">{desc}</p>
              </article>
            ))}
          </div>
        </section>

      </div>
        </div>{/* /중앙 콘텐츠 */}

        {/* 우측 사이드바 광고 — 데스크탑(2xl+) 전용 */}
        <div className="hidden 2xl:flex justify-center pt-10">
          <div className="sticky top-24 w-[300px]">
            <AdUnit slot={AD_SLOT_SIDEBAR_R} fullWidth={false} />
          </div>
        </div>

      </div>{/* /사이드바 그리드 */}
    </PageShell>
  )
}
