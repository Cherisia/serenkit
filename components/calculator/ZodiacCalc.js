'use client'
import { useState, useEffect } from 'react'
import { pushParams, readParams } from '@/lib/urlParams'
import { ZODIACS, STAR_SIGNS, getZodiac, getStarSign } from '@/lib/zodiac'

// 12간지 띠

const ELEMENTS = { 목: '🌳', 화: '🔥', 토: '🌍', 금: '⚙️', 수: '💧' }
const ELEMENT_COLORS = {
  목: 'from-green-400 to-emerald-500',
  화: 'from-red-400 to-orange-500',
  토: 'from-yellow-500 to-amber-600',
  금: 'from-slate-400 to-zinc-500',
  수: 'from-blue-400 to-cyan-500',
}

export default function ZodiacCalc() {
  const [birth, setBirth] = useState('')
  const [result, setResult] = useState(null)

  useEffect(() => {
    const p = readParams()
    if (p.birth) {
      setBirth(p.birth)
      setResult({ zodiac: getZodiac(p.birth), star: getStarSign(p.birth) })
    }
  }, [])

  const calculate = () => {
    if (!birth) return
    pushParams({ birth })
    const zodiac = getZodiac(birth)
    const star = getStarSign(birth)
    setResult({ zodiac, star })
  }

  return (
    <div className="space-y-4">
      {/* 입력 */}
      <section className="bg-white border border-stone-200 rounded-2xl p-6">
        <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-amber-400">생년월일 입력</h2>
        <div>
          <label className="block text-xs font-bold text-stone-600 mb-1.5">생년월일 <span className="text-red-400">*</span></label>
          <input type="date" value={birth} onChange={e => setBirth(e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 text-stone-800 text-sm rounded-xl px-3 py-2.5 focus:outline-none focus:border-amber-400 transition-colors" />
        </div>
        <button onClick={calculate} disabled={!birth}
          className="w-full mt-5 bg-amber-400 hover:bg-amber-500 disabled:bg-stone-200 disabled:text-stone-400 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
          확인하기
        </button>
      </section>

      {/* 결과 */}
      {result && (
        <>
          {/* 띠 결과 */}
          <section className="bg-white border border-stone-200 rounded-2xl p-6">
            <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-orange-400">🐾 나의 띠</h2>
            <div className={`bg-gradient-to-br ${ELEMENT_COLORS[result.zodiac.element]} rounded-2xl p-6 text-white text-center mb-4`}>
              <div className="text-6xl mb-2">{result.zodiac.emoji}</div>
              <div className="text-2xl font-black mb-1">{result.zodiac.name}띠</div>
              <div className="text-sm opacity-80">{ELEMENTS[result.zodiac.element]} {result.zodiac.element}(木火土金水) 기운</div>
            </div>
            <table className="w-full text-sm">
              <tbody>
                {[
                  ['오행', `${ELEMENTS[result.zodiac.element]} ${result.zodiac.element}`],
                  ['궁합 좋은 띠', result.zodiac.compat.join(', ')],
                ].map(([k, v]) => (
                  <tr key={k} className="border-b border-stone-100 last:border-none">
                    <td className="py-2.5 text-xs text-stone-400">{k}</td>
                    <td className="py-2.5 text-right text-xs font-bold text-stone-700">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* 별자리 결과 */}
          <section className="bg-white border border-stone-200 rounded-2xl p-6">
            <h2 className="text-sm font-black text-stone-800 mb-5 pb-3 border-b-2 border-purple-400">✨ 나의 별자리</h2>
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white text-center mb-4">
              <div className="text-6xl mb-2">{result.star.emoji}</div>
              <div className="text-2xl font-black mb-1">{result.star.name}</div>
              <div className="text-sm opacity-80">{result.star.en}</div>
            </div>
            <div className="bg-purple-50 border border-purple-100 rounded-xl p-4">
              <p className="text-xs text-stone-600 leading-relaxed">
                <span className="font-bold text-purple-600">{result.star.name}</span>인 당신은 {result.star.trait}
              </p>
            </div>
          </section>
        </>
      )}

      <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
        <h3 className="font-bold text-stone-600 mb-1.5">💡 띠 계산 기준</h3>
        <p>띠는 음력 설날(입춘, 2월 4일경)을 기준으로 바뀝니다. 1~2월 초 출생자는 전년도 띠로 계산될 수 있어요.</p>
      </aside>
    </div>
  )
}
