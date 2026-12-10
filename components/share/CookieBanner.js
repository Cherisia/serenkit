'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem('cookie_consent')) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage·오늘 날짜는 하이드레이션 뒤 브라우저에서만 읽을 수 있다
      setVisible(true)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('cookie_consent', 'accepted')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem('cookie_consent', 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-2 sm:p-4">
      <div className="container mx-auto max-w-3xl">
        <div className="bg-white border border-amber-200 rounded-2xl px-4 sm:px-5 py-2.5 sm:py-4 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 shadow-xl">
          <p className="text-sm text-stone-700 leading-snug sm:leading-relaxed flex-1">
            <span className="text-base mr-1.5">🍪</span>
            서비스 개선과 맞춤 광고를 위해 쿠키를 사용합니다.{' '}
            <Link href="/privacy" className="text-amber-600 hover:text-amber-700 transition-colors">
              개인정보처리방침
            </Link>
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button onClick={decline}
              className="min-h-11 text-sm font-bold text-stone-600 px-4 rounded-xl border border-stone-200">
              거절
            </button>
            <button onClick={accept}
              className="min-h-11 text-sm font-bold text-white bg-amber-500 px-5 rounded-xl">
              동의
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
