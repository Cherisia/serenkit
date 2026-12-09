import Link from 'next/link'
import { CATEGORIES } from '@/lib/categories'
import { COLOR_TOOLS } from '@/lib/colorTools'
import { DEV_TOOLS } from '@/lib/devTools'

export default function Footer() {
  return (
    <footer className="bg-stone-900">

      {/* 메인 푸터 */}
      <div className="container mx-auto px-5 py-14">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-[repeat(8,auto)] xl:justify-between items-start gap-x-6 gap-y-10">

          {/* 브랜드 */}
          <div className="col-span-full xl:col-span-1">
            <Link href="/" className="flex w-fit items-center gap-2 leading-none py-2 -my-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/favicon.svg" alt="" width={28} height={28} className="w-7 h-7 shrink-0" />
              <strong className="relative top-px text-2xl leading-none font-black text-white tracking-tight">
                seren<span className="text-amber-400">kit</span>
              </strong>
            </Link>
            <p className="mt-4 text-xs text-stone-400 leading-relaxed">
              디데이부터 퇴직금까지,<br />필요할 때 바로 쓰는 생활 계산기
            </p>
            <p className="mt-4 text-xs text-stone-500 leading-relaxed">
              날짜와 나이, 퇴직금, 대출 이자 등<br />
              생활 속 계산을 바로 할 수 있는 사이트입니다.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {['설치 없이', '가입 없이', '바로 계산'].map(tag => (
                <span key={tag} className="text-[10px] font-bold text-stone-400 border border-stone-700 rounded-full px-2.5 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* 카테고리별 링크 */}
          {CATEGORIES.map(cat => (
            <nav key={cat.key} className="xl:pt-1.5" aria-label={cat.label}>
              <p className="text-xs font-black text-stone-300 mb-3 whitespace-nowrap">
                {cat.icon} {cat.label}
              </p>
              <ul>
                {cat.calcs.map(c => (
                  <li key={c.url}>
                    <Link href={c.url} className="inline-block py-1.5 text-xs text-stone-500 whitespace-nowrap">
                      {c.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* 색상 도구 링크 */}
          <nav className="xl:pt-1.5" aria-label="색상 도구">
            <p className="text-xs font-black text-stone-300 mb-3 whitespace-nowrap">
              🎨 색상 도구
            </p>
            <ul>
              {COLOR_TOOLS.map(t => (
                <li key={t.url}>
                  <Link href={t.url} className="inline-block py-1.5 text-xs text-stone-500 whitespace-nowrap">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* 개발자 도구 링크 */}
          <nav className="xl:pt-1.5" aria-label="개발자 도구">
            <p className="text-xs font-black text-stone-300 mb-3 whitespace-nowrap">
              🛠️ 개발자 도구
            </p>
            <ul>
              {DEV_TOOLS.map(t => (
                <li key={t.url}>
                  <Link href={t.url} className="inline-block py-1.5 text-xs text-stone-500 whitespace-nowrap">
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

        </div>
      </div>

      {/* 하단 바 */}
      <div className="border-t border-stone-800">
        <div className="container mx-auto px-5 py-5 flex flex-col-reverse lg:flex-row items-start lg:items-center justify-between gap-3">
          <small className="text-xs text-stone-600">
            Copyright ⓒ 2026 serenkit. All rights reserved.
          </small>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-0 text-xs text-stone-600 whitespace-nowrap">
            <span>계산 결과는 참고용입니다</span>
            <Link href="/about" className="inline-block py-1.5">소개</Link>
            <Link href="/privacy" className="inline-block py-1.5">개인정보처리방침</Link>
            <Link href="/terms" className="inline-block py-1.5">이용약관</Link>
          </div>
        </div>
      </div>

    </footer>
  )
}
