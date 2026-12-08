'use client'
import { useId, useState } from 'react'

const EASE = 'duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none'

// 답변은 닫혀 있어도 HTML에 남겨 검색엔진이 읽을 수 있게 하고, 높이만 0fr ↔ 1fr로 전환한다.
function FaqItem({ q, a, large }) {
  const [open, setOpen] = useState(false)
  const id = useId()

  return (
    <div className="border-b border-stone-200">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={() => setOpen(v => !v)}
          className={`w-full flex items-center justify-between gap-4 text-left cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-amber-400 ${large ? 'py-5' : 'py-4'}`}
        >
          <span className={`font-bold break-keep text-stone-800 ${large ? 'text-[15px] md:text-base' : 'text-sm'}`}>
            {q}
          </span>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
            className={`shrink-0 text-stone-400 ${large ? 'w-5 h-5' : 'w-[18px] h-[18px]'}`}>
            <path d={open ? 'M5 15.5l7-7 7 7' : 'M5 8.5l7 7 7-7'} />
          </svg>
        </button>
      </h3>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        inert={!open}
        className={`grid transition-[grid-template-rows] ${EASE} ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden min-h-0">
          <p className={`break-keep leading-relaxed text-stone-600 transition-[opacity,translate] ${EASE} ${large ? 'pb-6 text-sm' : 'pb-5 text-xs'} ${open ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}`}>
            {a}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function FaqAccordion({ faqs, large = false }) {
  return (
    <div className="border-t border-stone-200">
      {faqs.map(f => <FaqItem key={f.q} q={f.q} a={f.a} large={large} />)}
    </div>
  )
}
