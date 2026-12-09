'use client'
// 출생연도별 나이 페이지에서 "오늘 기준" 나이를 브라우저 날짜로 보여준다 (정적 페이지가 해가 바뀌어도 맞도록)
import { useEffect, useState } from 'react'

export default function LiveAge({ year }) {
  const [today, setToday] = useState(null)
  useEffect(() => { setToday(new Date()) }, [])   // eslint-disable-line react-hooks/set-state-in-effect
  if (!today) return null
  const y = today.getFullYear()
  const date = `${y}. ${today.getMonth() + 1}. ${today.getDate()}.`
  return (
    <p className="mt-3 text-xs text-stone-500 bg-stone-50 border border-stone-200 rounded-xl px-3 py-2 break-keep">
      오늘({date}) 기준으로 {year}년생은 생일 전이면 만 {y - year - 1}세, 생일이 지났으면 만 {y - year}세입니다.
    </p>
  )
}
