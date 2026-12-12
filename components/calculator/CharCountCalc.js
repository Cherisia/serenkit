'use client'
import { useState, useEffect } from 'react'
import { pushParams, readParams } from '@/lib/urlParams'

// EUC-KR 기준 바이트 계산 (한글 2B, 영문·숫자 1B)
function getByteLength(str) {
  let bytes = 0
  for (let i = 0; i < str.length; i++) {
    bytes += str.charCodeAt(i) > 127 ? 2 : 1
  }
  return bytes
}

const PRESETS = [
  { name: '사람인 자기소개서 (1,600자)', limit: 1600, type: 'char', tag: '사람인' },
  { name: '자기소개서 (1,000자)',         limit: 1000, type: 'char' },
  { name: '자기소개서 (500자)',           limit: 500,  type: 'char' },
  { name: '트위터 / X (280자)',           limit: 280,  type: 'char' },
  { name: '인스타그램 캡션 (2,200자)',   limit: 2200, type: 'char' },
  { name: 'SMS 단문 (90바이트)',          limit: 90,   type: 'byte' },
  { name: 'MMS 장문 (2,000바이트)',       limit: 2000, type: 'byte' },
]

// 글 정리 버튼
const CLEANERS = [
  { label: '앞뒤 공백 지우기', fn: (t) => t.split('\n').map(l => l.trim()).join('\n').trim() },
  { label: '연속 공백 하나로', fn: (t) => t.replace(/[ \t]{2,}/g, ' ') },
  { label: '빈 줄 지우기',     fn: (t) => t.replace(/\n\s*\n+/g, '\n') },
  { label: '줄바꿈 없애기',    fn: (t) => t.replace(/\s*\n+\s*/g, ' ').trim() },
]

export default function CharCountCalc() {
  const [text, setText] = useState('')
  const [customLimit, setCustomLimit] = useState('')
  const [customType, setCustomType] = useState('char')
  const [copied, setCopied] = useState(false)

  const copyText = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch {}
  }

  useEffect(() => {
    const p = readParams()
    if (p.text) setText(p.text)
  }, [])

  useEffect(() => {
    pushParams(text ? { text } : {})
  }, [text])

  // 이모지처럼 두 칸을 쓰는 문자도 한 글자로 센다
  const charCount   = Array.from(text).length
  const charNoSpace = Array.from(text.replace(/\s/g, '')).length
  const byteCount   = getByteLength(text)
  const wordCount   = text.trim() === '' ? 0 : text.trim().split(/\s+/).length
  const lineCount   = text === '' ? 0 : text.split('\n').length

  return (
    <div className="space-y-4">

      {/* 텍스트 입력 */}
      <section className="bg-white border border-stone-200 rounded-2xl p-6">
        <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-amber-400">텍스트 입력</h2>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="여기에 텍스트를 붙여넣거나 직접 입력하세요..."
          rows={8}
          className="w-full bg-stone-50 border border-stone-200 text-stone-800 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-400 transition-colors resize-none leading-relaxed overflow-y-scroll max-h-52"
        />
        <div className="flex items-center justify-between mt-2">
          <span className="text-xs text-stone-400">
            {charCount > 0 ? `${charCount.toLocaleString('ko-KR')}자 입력됨` : '텍스트를 입력하면 실시간으로 분석합니다'}
          </span>
          {text && (
            <span className="flex items-center gap-3">
              <button type="button" onClick={copyText} className="text-xs font-bold text-stone-500 hover:text-amber-600 transition-colors">
                {copied ? '복사됨 ✓' : '복사'}
              </button>
              <button type="button" onClick={() => setText('')} className="text-xs text-stone-400 hover:text-red-400 transition-colors">
                초기화
              </button>
            </span>
          )}
        </div>
        {text && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {CLEANERS.map(c => (
              <button key={c.label} type="button" onClick={() => setText(c.fn(text))}
                className="px-2.5 py-1.5 text-[11px] font-bold rounded-lg border bg-stone-50 border-stone-200 text-stone-500 hover:border-amber-300 hover:text-amber-600 transition-colors">
                {c.label}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* 글자수 분석 결과 */}
      <section className="bg-white border border-stone-200 rounded-2xl p-6">
        <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-orange-400">글자수 분석</h2>

        {/* 주요 수치 카드 */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-gradient-to-br from-sky-400 to-blue-500 rounded-2xl p-5 text-white text-center">
            <p className="text-xs font-bold opacity-80 mb-1">전체 글자수</p>
            <p className="text-4xl font-black leading-none">{charCount.toLocaleString('ko-KR')}</p>
            <p className="text-[11px] opacity-60 mt-1.5">공백 포함</p>
          </div>
          <div className="bg-gradient-to-br from-indigo-400 to-blue-400 rounded-2xl p-5 text-white text-center">
            <p className="text-xs font-bold opacity-80 mb-1">공백 제외</p>
            <p className="text-4xl font-black leading-none">{charNoSpace.toLocaleString('ko-KR')}</p>
            <p className="text-[11px] opacity-60 mt-1.5">순수 글자수</p>
          </div>
        </div>

        {/* 상세 수치 */}
        <table className="w-full">
          <tbody>
            {[
              { label: '바이트 수', value: `${byteCount.toLocaleString('ko-KR')} B`, sub: '한글 2B · 영문 1B 기준' },
              { label: '단어 수',   value: `${wordCount.toLocaleString('ko-KR')} 개` },
              { label: '줄 수',    value: `${lineCount.toLocaleString('ko-KR')} 줄` },
            ].map(({ label, value, sub }) => (
              <tr key={label} className="border-b border-stone-100 last:border-none">
                <td className="py-2.5 text-xs text-stone-500">{label}</td>
                <td className="py-2.5 text-right">
                  <span className="text-sm font-black text-stone-800">{value}</span>
                  {sub && <span className="text-[10px] text-stone-400 ml-1.5">({sub})</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* 글자 제한 확인 */}
      <section className="bg-white border border-stone-200 rounded-2xl p-6">
        <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-sky-400">글자 제한 확인</h2>
        <div className="flex gap-2 mb-5">
          <div className="relative flex-1 min-w-0">
            <input type="number" inputMode="numeric" min="1" value={customLimit} onChange={e => setCustomLimit(e.target.value)}
              placeholder="원하는 제한 (예: 700)" aria-label="원하는 글자 제한"
              className="w-full bg-stone-50 border border-stone-200 text-stone-800 text-sm rounded-xl px-3 py-2.5 pr-14 focus:outline-none focus:border-amber-400 transition-colors" />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400">{customType === 'char' ? '자' : '바이트'}</span>
          </div>
          <select value={customType} onChange={e => setCustomType(e.target.value)} aria-label="제한 단위"
            className="shrink-0 bg-stone-50 border border-stone-200 text-stone-700 text-sm rounded-xl px-2 py-2.5 focus:outline-none focus:border-amber-400">
            <option value="char">공백 포함 글자</option>
            <option value="nospace">공백 제외 글자</option>
            <option value="byte">바이트</option>
          </select>
        </div>
        <div className="space-y-4">
          {[
            ...(Number(customLimit) > 0 ? [{ name: `직접 입력 (${Number(customLimit).toLocaleString('ko-KR')}${customType === 'byte' ? '바이트' : '자'}${customType === 'nospace' ? ', 공백 제외' : ''})`, limit: Number(customLimit), type: customType, tag: '내 기준' }] : []),
            ...PRESETS,
          ].map(({ name, limit, type, tag }) => {
            const count = type === 'char' ? charCount : type === 'nospace' ? charNoSpace : byteCount
            const pct   = Math.min((count / limit) * 100, 100)
            const over  = count > limit
            const barColor = pct < 70 ? 'bg-sky-400' : pct < 90 ? 'bg-amber-400' : 'bg-red-400'
            return (
              <div key={name}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-stone-600 flex items-center gap-1.5">
                    {name}
                    {tag && <span className="text-[10px] font-bold bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full">{tag}</span>}
                  </span>
                  <span className={`shrink-0 text-xs font-black ${over ? 'text-red-500' : 'text-stone-700'}`}>
                    {count.toLocaleString('ko-KR')} / {limit.toLocaleString('ko-KR')}
                    {over && <span className="ml-1 font-normal text-[10px]">(+{(count - limit).toLocaleString('ko-KR')} 초과)</span>}
                  </span>
                </div>
                <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 안내 */}
      <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
        <h3 className="font-bold text-stone-600 mb-1.5">💡 계산 기준</h3>
        <ul className="space-y-1">
          <li>• 전체 글자수는 공백(스페이스·줄바꿈·탭)을 포함한 모든 문자를 셉니다. 이모지도 한 글자로 셉니다.</li>
          <li>• 바이트 수는 한글·특수문자 2바이트, 영문·숫자 1바이트 기준(EUC-KR)입니다.</li>
          <li>• 사람인 자기소개서는 항목당 공백 포함 1,600자 제한이 일반적입니다.</li>
          <li>• 자기소개서 글자수는 대부분 공백 포함 기준이나, 회사마다 다를 수 있어요.</li>
          <li>• SMS 단문(90바이트)은 한글 기준 약 45자까지 전송 가능합니다.</li>
        </ul>
      </aside>

    </div>
  )
}
