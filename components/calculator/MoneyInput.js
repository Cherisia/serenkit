'use client'
import { INPUT_CLS } from '@/lib/constants'

/** 123456789 → '1억 2,345만 6,789원' */
export function koreanMoney(n) {
  n = Math.floor(Number(n) || 0)
  if (n <= 0) return '0원'
  const eok = Math.floor(n / 100000000)
  const man = Math.floor((n % 100000000) / 10000)
  const won = n % 10000
  const parts = []
  if (eok) parts.push(`${eok.toLocaleString('ko-KR')}억`)
  if (man) parts.push(`${man.toLocaleString('ko-KR')}만`)
  if (won) parts.push(won.toLocaleString('ko-KR'))
  return parts.join(' ') + '원'
}

/** 1000000 → '100만', 10 → '10' (버튼 라벨용) */
function shortMoney(n) {
  if (n >= 100000000) return `${n / 100000000}억`
  if (n >= 10000) return `${(n / 10000).toLocaleString('ko-KR')}만`
  return n.toLocaleString('ko-KR')
}

/**
 * 금액 입력칸 (쉼표 표시 · ↑↓ 키 증감 · 모바일 ± 버튼 · 한글 금액)
 * value/onChange는 숫자만 든 문자열('3000000')을 주고받는다.
 * ↑↓ = step만큼, Shift+↑↓ = step×10
 */
export default function MoneyInput({
  value, onChange, step = 10000, placeholder, unit = '원', id,
  showKorean = true, onEnter, ariaLabel,
}) {
  const num = Number(value) || 0
  const set = (n) => onChange(n > 0 ? String(Math.round(n)) : '')
  const bump = (dir, mult = 1) => {
    const s = step * mult
    // 단위에 맞춰 올림/내림해서 3,050,000 → ↑ → 3,100,000 처럼 깔끔한 값으로
    const next = dir > 0 ? Math.floor(num / s) * s + s : Math.ceil(num / s) * s - s
    set(Math.max(0, next))
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      bump(e.key === 'ArrowUp' ? 1 : -1, e.shiftKey ? 10 : 1)
    } else if (e.key === 'Enter' && onEnter) onEnter()
  }
  const btn = 'shrink-0 w-14 rounded-xl border border-stone-200 bg-stone-50 text-[11px] font-bold text-stone-500 hover:border-amber-300 hover:text-amber-600 active:bg-amber-50 transition-colors'

  return (
    <div>
      <div className="flex gap-1.5">
        <button type="button" onClick={() => bump(-1)} className={btn} aria-label={`${shortMoney(step)}${unit} 빼기`}>
          −{shortMoney(step)}
        </button>
        <div className="relative flex-1 min-w-0">
          <input
            id={id}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={num ? num.toLocaleString('ko-KR') : ''}
            onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, '').replace(/^0+/, ''))}
            onKeyDown={onKeyDown}
            placeholder={placeholder}
            aria-label={ariaLabel}
            className={`${INPUT_CLS} pr-9 text-right tabular-nums`}
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 pointer-events-none">{unit}</span>
        </div>
        <button type="button" onClick={() => bump(1)} className={btn} aria-label={`${shortMoney(step)}${unit} 더하기`}>
          +{shortMoney(step)}
        </button>
      </div>
      {showKorean && num > 0 && (
        <p className="mt-1 text-right text-[11px] text-amber-600 font-bold">{koreanMoney(num)}</p>
      )}
    </div>
  )
}
