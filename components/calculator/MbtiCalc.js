'use client'
import { useState, useEffect } from 'react'
import { pushParams, readParams } from '@/lib/urlParams'
import { TYPES, calcCompat } from '@/lib/mbti'

// ===== 데이터 =====
const GROUP_META = {
  NT: {
    label: '분석가형', icon: '🧠',
    tagCls: 'bg-indigo-100 text-indigo-600',
    selCls: 'bg-indigo-50 border-2 border-indigo-500',
    cardCls: 'bg-indigo-500',
    hoverCls: 'hover:border-indigo-300 hover:bg-indigo-50',
    barCls: 'bg-indigo-400',
  },
  NF: {
    label: '외교관형', icon: '💝',
    tagCls: 'bg-pink-100 text-pink-600',
    selCls: 'bg-pink-50 border-2 border-pink-500',
    cardCls: 'bg-pink-500',
    hoverCls: 'hover:border-pink-300 hover:bg-pink-50',
    barCls: 'bg-pink-400',
  },
  SJ: {
    label: '관리자형', icon: '🏛️',
    tagCls: 'bg-amber-100 text-amber-600',
    selCls: 'bg-amber-50 border-2 border-amber-500',
    cardCls: 'bg-amber-500',
    hoverCls: 'hover:border-amber-300 hover:bg-amber-50',
    barCls: 'bg-amber-400',
  },
  SP: {
    label: '탐험가형', icon: '🌿',
    tagCls: 'bg-emerald-100 text-emerald-600',
    selCls: 'bg-emerald-50 border-2 border-emerald-500',
    cardCls: 'bg-emerald-500',
    hoverCls: 'hover:border-emerald-300 hover:bg-emerald-50',
    barCls: 'bg-emerald-400',
  },
}

// ===== 궁합 계산 =====

// ===== 서브 컴포넌트 =====
function TypeBadge({ type, label, active, onClick }) {
  const meta = type ? GROUP_META[type.group] : null
  return (
    <button onClick={onClick}
      className={`flex-1 flex flex-col items-center py-3 px-2 rounded-2xl border-2 transition-all ${
        active
          ? 'border-violet-400 bg-violet-50'
          : type
            ? 'border-stone-200 bg-white hover:border-violet-200'
            : 'border-dashed border-stone-300 bg-stone-50'
      }`}>
      <p className="text-[10px] font-bold text-stone-400 mb-1">{label}</p>
      {type ? (
        <>
          <span className="text-2xl leading-none">{type.emoji}</span>
          <span className="text-sm font-black text-stone-800 mt-1">{type.code}</span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 ${meta.tagCls}`}>{type.name}</span>
        </>
      ) : (
        <>
          <span className="text-2xl text-stone-200">?</span>
          <span className="text-[11px] text-stone-400 mt-1">선택하기</span>
        </>
      )}
    </button>
  )
}

function TypeCard({ type }) {
  const meta = GROUP_META[type.group]
  return (
    <div className="text-center">
      <div className={`w-14 h-14 rounded-2xl ${meta.selCls} flex items-center justify-center mx-auto mb-1.5 shadow-sm`}>
        <span className="text-2xl">{type.emoji}</span>
      </div>
      <p className="text-sm font-black text-stone-800">{type.code}</p>
      <p className="text-[10px] text-stone-400">{type.name}</p>
    </div>
  )
}

// ===== 메인 컴포넌트 =====
export default function MbtiCalc() {
  const [activeTab, setActiveTab] = useState('me')
  const [typeA, setTypeA] = useState(null)
  const [typeB, setTypeB] = useState(null)

  useEffect(() => {
    const p = readParams()
    if (p.typeA) {
      const a = TYPES.find(t => t.code === p.typeA)
      const b = p.typeB ? TYPES.find(t => t.code === p.typeB) : null
      if (a) setTypeA(a)
      if (b) setTypeB(b)
    }
  }, [])

  useEffect(() => {
    if (typeA && typeB) pushParams({ typeA: typeA.code, typeB: typeB.code })
  }, [typeA, typeB])

  const handleSelect = (type) => {
    if (activeTab === 'me') {
      setTypeA(type)
    } else {
      setTypeB(type)
    }
  }

  const reset = () => {
    setTypeA(null)
    setTypeB(null)
    setActiveTab('me')
  }

  const current = activeTab === 'me' ? typeA : typeB
  const result  = typeA && typeB ? calcCompat(typeA.code, typeB.code) : null

  return (
    <div className="space-y-4">

      {/* 선택 섹션 */}
      <section className="bg-white border border-stone-200 rounded-2xl p-5">

        {/* 두 타입 배지 */}
        <div className="flex items-center gap-2 mb-4">
          <TypeBadge type={typeA} label="나" active={activeTab === 'me'} onClick={() => setActiveTab('me')} />
          <div className="flex flex-col items-center gap-0.5 px-1">
            <span className="text-xl">💘</span>
            <span className="text-[9px] font-bold text-stone-300">VS</span>
          </div>
          <TypeBadge type={typeB} label="상대방" active={activeTab === 'partner'} onClick={() => setActiveTab('partner')} />
        </div>

        {/* 타입 선택 그리드 */}
        <div className="space-y-3">
          {['NT', 'NF', 'SJ', 'SP'].map(group => {
            const meta = GROUP_META[group]
            return (
              <div key={group}>
                <p className={`text-[10px] font-black mb-1.5 flex items-center gap-1 ${meta.tagCls.split(' ')[1]}`}>
                  <span>{meta.icon}</span>{meta.label}
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {TYPES.filter(t => t.group === group).map(t => {
                    const isSelected = current?.code === t.code
                    return (
                      <button key={t.code} onClick={() => handleSelect(t)}
                        className={`flex flex-col items-center py-2.5 rounded-xl transition-all duration-150 ${
                          isSelected
                            ? `${meta.selCls} shadow-sm scale-105`
                            : `border border-stone-200 bg-white ${meta.hoverCls} hover:-translate-y-0.5`
                        }`}>
                        <span className="text-xl leading-none">{t.emoji}</span>
                        <span className="text-[10px] font-black mt-0.5 leading-none text-stone-700">
                          {t.code}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

      </section>

      {/* 결과 섹션 */}
      {result && (
        <section className="bg-white border border-stone-200 rounded-2xl p-5">

          {/* 두 타입 + 스코어 */}
          <div className="flex items-center gap-3 mb-4">
            <TypeCard type={typeA} />
            <div className="flex-1 text-center">
              <p className="text-4xl mb-1">{result.tierEmoji}</p>
              <p className="text-3xl font-black text-stone-800 leading-none">{result.score}<span className="text-lg">%</span></p>
              <p className="text-[11px] font-black text-stone-500 mt-1">{result.tier}</p>
            </div>
            <TypeCard type={typeB} />
          </div>

          {/* 스코어 바 */}
          <div className="mb-4">
            <div className="h-2.5 bg-stone-100 rounded-full overflow-hidden">
              <div className={`h-full bg-gradient-to-r ${result.grad} rounded-full transition-all duration-700`}
                style={{ width: `${result.score}%` }} />
            </div>
          </div>

          {/* 메인 설명 */}
          <div className={`bg-gradient-to-br ${result.grad} rounded-2xl p-4 text-white text-xs leading-relaxed mb-4`}>
            {result.mainDesc}
          </div>

          {/* 4차원 분석 */}
          <p className="text-[11px] font-black text-stone-500 mb-2.5">4가지 차원 분석</p>
          <div className="grid grid-cols-2 gap-2 mb-4">
            {result.dims.map(dim => (
              <div key={dim.label}
                className={`rounded-xl p-3 border ${dim.good ? 'bg-violet-50 border-violet-100' : 'bg-stone-50 border-stone-100'}`}>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="text-base leading-none">{dim.icon}</span>
                  <span className="text-[10px] font-black text-stone-500">{dim.label}</span>
                  {dim.good && <span className="ml-auto text-[9px] font-black text-violet-500">+궁합</span>}
                </div>
                <p className="text-[11px] font-bold text-stone-700 leading-tight mb-0.5">{dim.result}</p>
                <p className="text-[10px] text-stone-400 leading-relaxed">{dim.desc}</p>
              </div>
            ))}
          </div>

          {/* 다시하기 */}
          <button onClick={reset}
            className="w-full py-2.5 text-xs font-bold text-stone-400 hover:text-violet-600 border border-stone-200 hover:border-violet-300 rounded-xl transition-colors">
            다시 선택하기 🔄
          </button>

        </section>
      )}

      {/* 안내 */}
      <aside className="bg-amber-50 border border-amber-100 rounded-2xl p-5 text-xs text-stone-500 leading-relaxed">
        <h2 className="font-bold text-stone-600 mb-1.5">💡 계산 기준</h2>
        <p>MBTI 4개 차원(E/I·N/S·T/F·J/P)의 조합 특성을 기반으로 분석한 참고용 결과예요. 실제 관계는 개인의 성숙도·경험·노력에 따라 달라져요. 재미로 보는 궁합이니 너무 진지하게 받아들이지 마세요 😊</p>
      </aside>

    </div>
  )
}
