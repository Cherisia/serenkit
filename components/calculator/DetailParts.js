// 값별 상세 페이지(연봉별·시급별·키별 등)가 함께 쓰는 정적 블록. 서버에서 렌더링되어 HTML에 그대로 들어간다.
import Link from 'next/link'

const BORDER = { amber: 'border-amber-400', orange: 'border-orange-400', emerald: 'border-emerald-400', sky: 'border-sky-400', violet: 'border-violet-400' }

export function Card({ title, color = 'amber', children }) {
  return (
    <section className="bg-white border border-stone-200 rounded-2xl p-6">
      <h2 className={`text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 ${BORDER[color]}`}>{title}</h2>
      {children}
    </section>
  )
}

/** 큰 숫자 두 개 (요약) */
export function Highlights({ items }) {
  return (
    <div className="grid grid-cols-2 gap-3 mb-5">
      {items.map(({ label, value, sub }, i) => (
        <div key={label} className={i === 0
          ? 'bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-xl p-4 text-center'
          : 'bg-stone-50 border border-stone-200 rounded-xl p-4 text-center'}>
          <p className="text-xs text-stone-500 mb-1">{label}</p>
          <p className={`text-2xl font-black leading-tight ${i === 0 ? 'text-amber-600' : 'text-stone-700'}`}>{value}</p>
          {sub && <p className="text-xs text-stone-500 mt-0.5">{sub}</p>}
        </div>
      ))}
    </div>
  )
}

/**
 * 표. head: 열 이름 배열, rows: [{ cells: [첫 칸, ...값], href?, current? }]
 * 첫 칸은 행 제목(th), href가 있으면 링크가 된다.
 */
export function DataTable({ head, rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="text-stone-500 border-b border-stone-200">
            {head.map((h, i) => (
              <th key={h} scope="col" className={`py-2 px-1 font-bold whitespace-nowrap ${i ? 'text-right' : 'text-left'}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ cells: [first, ...rest], href, current }) => (
            <tr key={String(first)} className={`border-b border-stone-100 last:border-none ${current ? 'bg-amber-50' : ''}`}>
              <th scope="row" className={`py-2.5 px-1 text-left whitespace-nowrap ${current ? 'font-black text-amber-700' : 'font-normal text-stone-600'}`}>
                {href && !current
                  ? <Link href={href} className="underline underline-offset-2 hover:text-amber-600">{first}</Link>
                  : first}
              </th>
              {rest.map((c, i) => (
                <td key={i} className={`py-2.5 px-1 text-right whitespace-nowrap ${current ? 'font-black text-amber-700' : 'text-stone-600'}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Para({ children }) {
  return <p className="mt-3 text-sm text-stone-600 leading-relaxed break-keep">{children}</p>
}

export function SmallNote({ children }) {
  return <p className="mt-3 text-xs text-stone-500 leading-relaxed break-keep">{children}</p>
}

export function LinkGrid({ links, cols = 3 }) {
  return (
    <ul className={`grid ${cols === 4 ? 'grid-cols-4' : cols === 2 ? 'grid-cols-2' : 'grid-cols-3'} gap-2 list-none p-0`}>
      {links.map(({ href, label, current }) => (
        <li key={href}>
          {current
            ? <span className="block text-center bg-amber-50 border border-amber-300 text-xs font-black text-amber-700 rounded-xl py-2.5">{label}</span>
            : <Link href={href}
                className="block text-center bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 text-xs font-bold text-stone-600 hover:text-amber-600 rounded-xl py-2.5 transition-all">
                {label}
              </Link>}
        </li>
      ))}
    </ul>
  )
}

export function CtaLink({ href, children }) {
  return (
    <Link href={href}
      className="block w-full text-center bg-amber-400 hover:bg-amber-500 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
      {children}
    </Link>
  )
}

export function Basis({ title = '💡 계산 기준 안내', children }) {
  return (
    <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
      <h3 className="font-bold text-stone-600 mb-1.5">{title}</h3>
      <p>{children}</p>
    </aside>
  )
}

/** 상위 계산기 페이지 아래에 붙이는 "값별 결과 바로 보기" 블록 */
export function QuickLinks({ title, links, more, cols }) {
  return (
    <section className="mt-4 bg-white border border-stone-200 rounded-2xl p-6">
      <h2 className="text-sm font-black text-stone-800 mb-4 pb-3 border-b-2 border-sky-400">{title}</h2>
      <LinkGrid links={links} cols={cols} />
      {more && (
        <Link href={more.href} className="block mt-3 text-center text-xs font-bold text-stone-600 border border-stone-200 rounded-xl py-2.5 hover:border-amber-300 hover:text-amber-600">
          {more.label}
        </Link>
      )}
    </section>
  )
}

/** 값별 페이지 공통 래퍼 */
export function DetailBody({ children }) {
  return <div className="space-y-4">{children}</div>
}

export const won = (n) => Math.round(n).toLocaleString('ko-KR') + '원'
export function manwon(n) {
  const man = Math.floor(n / 10000), eok = Math.floor(man / 10000), rest = man % 10000
  if (!eok) return `${man.toLocaleString('ko-KR')}만 원`
  return rest ? `${eok}억 ${rest.toLocaleString('ko-KR')}만 원` : `${eok}억 원`
}
