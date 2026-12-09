'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { useFavorites } from '@/components/share/FavoritesProvider'
import { HeartIcon } from '@/components/share/FavoriteButton'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [favOpen, setFavOpen] = useState(false)

  const favRef = useRef(null)
  const { favCalcs, toggle } = useFavorites()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 0)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // 드롭다운 외부 클릭 시 닫기
  useEffect(() => {
    const handler = (e) => {
      if (favRef.current && !favRef.current.contains(e.target)) setFavOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const atTop = !scrolled && !favOpen

  const btnCls = (active) => `relative flex items-center gap-2 px-3.5 py-2 min-h-11 -my-1.5 rounded-xl border transition-all duration-200 ${
    active
      ? 'border-amber-300 text-amber-500 bg-amber-50'
      : 'bg-white border-stone-200 text-stone-500 hover:border-amber-200 hover:text-amber-500 hover:bg-amber-50'
  }`

  return (
    <header className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 border-b
      ${!atTop ? 'bg-white border-stone-100 shadow-sm' : 'bg-transparent border-transparent'}`}>
      <div className={`container mx-auto px-5 flex justify-between items-center transition-all duration-300
        ${scrolled ? 'py-3' : 'py-4'}`}>

        {/* 로고 */}
        <Link href="/" className="flex items-center gap-2 py-1.5 -my-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/favicon.svg" alt="" width={32} height={32} className="w-8 h-8 shrink-0" />
          <span className="relative top-px text-2xl leading-none font-black tracking-tight text-stone-800">
            seren<span className="text-amber-500">kit</span>
          </span>
        </Link>

        <div className="flex items-center gap-2">

          {/* 즐겨찾기 버튼 */}
          <div className="relative" ref={favRef}>
            <button
              onClick={() => setFavOpen(v => !v)}
              aria-label="즐겨찾기"
              className={btnCls(favOpen)}
            >
              <HeartIcon filled={favCalcs.length > 0} />
              <span className="hidden sm:inline text-xs font-bold">즐겨찾기</span>
              {favCalcs.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] bg-amber-400 text-white text-[10px] font-black rounded-full flex items-center justify-center px-1 leading-none">
                  {favCalcs.length}
                </span>
              )}
            </button>

            {favOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 bg-white border border-stone-200 rounded-2xl shadow-xl overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-stone-100 flex items-center justify-between">
                  <span className="text-xs font-black text-stone-700">즐겨찾기</span>
                  {favCalcs.length > 0 && (
                    <span className="text-[10px] font-bold text-stone-400">{favCalcs.length}개</span>
                  )}
                </div>

                {favCalcs.length === 0 ? (
                  <div className="px-4 py-8 text-center">
                    <p className="text-2xl mb-2">🤍</p>
                    <p className="text-xs font-bold text-stone-500 mb-1">아직 즐겨찾기가 없어요</p>
                    <p className="text-[11px] text-stone-300 leading-relaxed">
                      계산기 카드의 ♡ 버튼을 눌러<br />자주 쓰는 계산기를 추가해보세요
                    </p>
                  </div>
                ) : (
                  <ul className="max-h-80 overflow-y-auto">
                    {favCalcs.map(c => (
                      <li key={c.url} className="border-b border-stone-50 last:border-none">
                        <Link
                          href={c.url}
                          onClick={() => setFavOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-amber-50 transition-colors group"
                        >
                          <span className={`w-8 h-8 rounded-lg bg-gradient-to-br ${c.color} flex items-center justify-center text-sm shrink-0`}>
                            {c.icon}
                          </span>
                          <span className="text-xs font-bold text-stone-600 group-hover:text-amber-600 flex-1 transition-colors">
                            {c.name}
                          </span>
                          <button
                            onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(c.url) }}
                            aria-label="즐겨찾기 해제"
                            className="text-stone-200 hover:text-red-400 transition-colors p-1 rounded-md hover:bg-red-50"
                          >
                            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                              <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                          </button>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  )
}
