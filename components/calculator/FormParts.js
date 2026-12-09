// 계산기 입력·결과 공용 부품 (계산기 컴포넌트 안에서 쓴다)
import { INPUT_CLS } from '@/lib/constants'

const RESULT_BORDER = { orange: 'border-orange-400', sky: 'border-sky-400', emerald: 'border-emerald-400', violet: 'border-violet-400' }

/** 입력 카드: 제목 + 입력 필드 + 계산 버튼(onSubmit이 있을 때) */
export function InputCard({ title = '조건 입력', children, onSubmit, disabled, submitLabel = '계산하기' }) {
  return (
    <section className="bg-white border border-stone-200 rounded-2xl p-6">
      <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-amber-400">{title}</h2>
      <div className="space-y-4">{children}</div>
      {onSubmit && (
        <button type="button" onClick={onSubmit} disabled={disabled}
          className="w-full mt-5 bg-amber-400 hover:bg-amber-500 disabled:bg-stone-200 disabled:text-stone-400 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
          {submitLabel}
        </button>
      )}
    </section>
  )
}

export function Field({ label, required, hint, htmlFor, children }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-xs font-bold text-stone-600 mb-1.5">
        {label} {required && <span className="text-red-400">*</span>}
        {hint && <span className="text-stone-400 font-normal"> {hint}</span>}
      </label>
      {children}
    </div>
  )
}

/** 콤마가 붙는 금액 입력. value·onChange는 숫자만 담은 문자열 */
export function MoneyInput({ id, value, onChange, placeholder, unit = '원' }) {
  return (
    <div className="relative">
      <input id={id} type="text" inputMode="numeric" placeholder={placeholder}
        value={value ? Number(value).toLocaleString('ko-KR') : ''}
        onChange={e => onChange(e.target.value.replace(/[^0-9]/g, ''))}
        className={`${INPUT_CLS} pr-8`} />
      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">{unit}</span>
    </div>
  )
}

export function NumberInput({ id, value, onChange, placeholder, unit, step }) {
  return (
    <div className="relative">
      <input id={id} type="number" inputMode="decimal" step={step} placeholder={placeholder} value={value}
        onChange={e => onChange(e.target.value)} className={`${INPUT_CLS} ${unit ? 'pr-10' : ''}`} />
      {unit && <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">{unit}</span>}
    </div>
  )
}

export function DateInput({ id, value, onChange }) {
  return <input id={id} type="date" value={value} onChange={e => onChange(e.target.value)} className={INPUT_CLS} />
}

export function Select({ id, value, onChange, options }) {
  return (
    <select id={id} value={value} onChange={e => onChange(e.target.value)} className={INPUT_CLS}>
      {options.map(o => <option key={o.value ?? o.key} value={o.value ?? o.key}>{o.label}</option>)}
    </select>
  )
}

/** 버튼형 선택 (2~4개) */
export function Segmented({ options, value, onChange }) {
  return (
    <div className="flex gap-2">
      {options.map(o => {
        const v = o.value ?? o.key
        const on = String(v) === String(value)
        return (
          <button key={v} type="button" aria-pressed={on} onClick={() => onChange(v)}
            className={`flex-1 text-xs font-bold rounded-xl py-2.5 border transition-colors ${on
              ? 'bg-stone-800 border-stone-800 text-white'
              : 'bg-white border-stone-200 text-stone-500 hover:border-stone-400'}`}>
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export function ErrorText({ children }) {
  return children ? <p className="mt-2 text-xs text-red-500">{children}</p> : null
}

/** 결과 카드: 큰 숫자(main) + 상세 표(rows: [label, value, strong?]) */
export function ResultCard({ title = '계산 결과', color = 'orange', main, sub, mainLabel, rows = [], children }) {
  return (
    <section className="bg-white border border-stone-200 rounded-2xl p-6">
      <h2 className={`text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 ${RESULT_BORDER[color]}`}>{title}</h2>
      {main !== undefined && (
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-100 rounded-xl p-5 text-center mb-4">
          {mainLabel && <p className="text-xs text-stone-500 mb-1">{mainLabel}</p>}
          <p className="text-3xl font-black text-amber-600 leading-tight break-keep">{main}</p>
          {sub && <p className="text-xs text-stone-500 mt-1 break-keep">{sub}</p>}
        </div>
      )}
      {rows.length > 0 && (
        <table className="w-full">
          <tbody>
            {rows.map(([label, value, strong]) => (
              <tr key={label} className={`border-b border-stone-100 last:border-none ${strong ? 'bg-stone-50' : ''}`}>
                <th scope="row" className={`py-2.5 px-1 text-left text-xs ${strong ? 'font-black text-stone-700' : 'font-normal text-stone-500'}`}>{label}</th>
                <td className={`py-2.5 px-1 text-right text-xs ${strong ? 'font-black text-stone-800' : 'font-bold text-stone-700'}`}>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {children}
    </section>
  )
}

/** 계산 기준 안내 박스 */
export function InfoBox({ title = '💡 계산 기준 안내', children }) {
  return (
    <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
      <h3 className="font-bold text-stone-600 mb-1.5">{title}</h3>
      <div className="space-y-1">{children}</div>
    </aside>
  )
}

export const won = (n) => Math.round(n).toLocaleString('ko-KR') + '원'
