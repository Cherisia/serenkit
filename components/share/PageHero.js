// 페이지 배경 무늬 + 공용 히어로. PageShell 안에서 PageHero를 첫 요소로 사용한다.

const W = 340          // 한쪽 무늬 폭(px)
const GAP = 62         // 막대 간격(px)
// 막대별로 화면 가장자리에서 안쪽으로 뻗는 길이(px)
const REACH = [50, 110, 150, 195, 205, 190, 200, 170, 140, 165, 195, 180, 150, 120, 145, 165, 140, 110, 125, 95, 70, 50]

function SideBars({ side, className }) {
  const left = side === 'left'
  return (
    <svg width={W} height={REACH.length * GAP + 320} className={`absolute top-0 ${className}`}>
      <defs>
        {[['a', '#fbbf24'], ['b', '#ea580c']].map(([k, color]) => (
          // 안쪽 끝은 진하게, 가장자리로 갈수록 옅게
          <linearGradient key={k} id={`bars-${side}-${k}`} x1={left ? 1 : 0} y1={left ? 0 : 1} x2={left ? 0 : 1} y2={left ? 1 : 0}>
            <stop offset="0" stopColor={color} />
            <stop offset="1" stopColor={color} stopOpacity="0.1" />
          </linearGradient>
        ))}
      </defs>
      {REACH.map((reach, i) => {
        const y = i * GAP + (left ? 150 : -100)   // 가장자리에서의 높이
        const len = reach + 40
        return (
          <line key={i}
            x1={left ? -40 : W + 40} y1={y}
            x2={left ? reach : W - reach} y2={left ? y - len : y + len}
            stroke={`url(#bars-${side}-${i % 2 ? 'b' : 'a'})`} strokeWidth="27" strokeLinecap="round"
            opacity={Math.max(0.08, 1 - i / REACH.length)} />
        )
      })}
    </svg>
  )
}

export function PageShell({ as: Tag = 'div', className = '', children }) {
  return (
    <Tag className={`relative isolate w-full bg-white pb-20 ${className}`}>
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden pointer-events-none opacity-15 md:opacity-25">
        <SideBars side="left" className="left-0 -translate-x-[175px] md:-translate-x-[150px] xl:-translate-x-[100px] 2xl:translate-x-0" />
        <SideBars side="right" className="right-0 translate-x-[175px] md:translate-x-[150px] xl:translate-x-[100px] 2xl:translate-x-0" />
      </div>
      {children}
    </Tag>
  )
}

// spacious: 설명 위아래 여백을 넓고 동일하게 (홈 전용, 다음 콘텐츠의 mt-10과 합쳐 위쪽 여백과 같아짐)
export default function PageHero({ title, desc, spacious = false, breadcrumb, children }) {
  return (
    <section className="w-full pt-[4.5rem]" aria-label="페이지 소개">
      <div className={`container mx-auto px-4 pt-10 ${spacious ? 'pb-4 md:pb-10' : 'pb-8'} text-center text-stone-900`}>
        {breadcrumb}
        <h1 className={`text-[6.8vw] sm:text-[2.75rem] md:text-5xl font-normal tracking-tight ${spacious ? 'mb-14 md:mb-20' : 'mb-8'} leading-tight break-keep text-balance`}>{title}</h1>
        {desc && <p className="text-sm md:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed break-keep">{desc}</p>}
        {children}
      </div>
    </section>
  )
}
