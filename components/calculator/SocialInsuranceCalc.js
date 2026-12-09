'use client'
import { useState } from 'react'
import { pushParams, useUrlRestore } from '@/lib/urlParams'
import { calcInsurance, EMPLOYER_STABILITY } from '@/lib/socialInsurance'
import { Field, InfoBox, InputCard, MoneyInput, NumberInput, ResultCard, Select, won } from '@/components/calculator/FormParts'

const PRESETS = [2156880, 2500000, 3000000, 4000000, 5000000]

export default function SocialInsuranceCalc() {
  const [wage, setWage] = useState('')
  const [size, setSize] = useState('u150')
  const [accident, setAccident] = useState('')
  const [result, setResult] = useState(null)

  useUrlRestore(p => {
    if (!p.wage) return
    setWage(p.wage); setSize(p.size || 'u150'); setAccident(p.accident || '')
    setResult(calcInsurance(Number(p.wage), p.size || 'u150', Number(p.accident) || 0))
  })

  const calculate = (w = wage) => {
    if (!Number(w)) return
    pushParams({ wage: w, size, accident })
    setResult(calcInsurance(Number(w), size, Number(accident) || 0))
  }

  return (
    <div className="space-y-4">
      <InputCard onSubmit={() => calculate()} disabled={!Number(wage)}>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map(v => (
            <button key={v} type="button" onClick={() => { setWage(String(v)); calculate(String(v)) }}
              className="flex-1 bg-stone-50 hover:bg-amber-50 border border-stone-200 hover:border-amber-300 text-xs font-bold text-stone-600 hover:text-amber-600 rounded-xl py-2 px-2 transition-all whitespace-nowrap">
              {v === 2156880 ? '최저임금' : `${v / 10000}만`}
            </button>
          ))}
        </div>
        <Field label="월 보수 (세전, 비과세 제외)" required htmlFor="si-wage"><MoneyInput id="si-wage" value={wage} onChange={setWage} placeholder="예) 3,000,000" /></Field>
        <Field label="회사 규모 (상시근로자 수)" htmlFor="si-size"><Select id="si-size" value={size} onChange={setSize} options={EMPLOYER_STABILITY} /></Field>
        <Field label="산재보험료율" hint="(업종별, 선택)" htmlFor="si-acc"><NumberInput id="si-acc" value={accident} onChange={setAccident} placeholder="예) 0.7" unit="%" step="0.01" /></Field>
      </InputCard>

      {result && (
        <ResultCard mainLabel="근로자 월 부담액" main={won(result.worker)} sub={`사업주 부담 ${won(result.employer)} · 합계 ${won(result.total)}`}>
          <table className="w-full text-xs">
            <thead>
              <tr className="text-stone-500 border-b border-stone-200">
                <th scope="col" className="py-2 text-left font-bold">항목</th>
                <th scope="col" className="py-2 text-right font-bold">근로자</th>
                <th scope="col" className="py-2 text-right font-bold">사업주</th>
              </tr>
            </thead>
            <tbody>
              {result.rows.map(r => (
                <tr key={r.label} className="border-b border-stone-100">
                  <th scope="row" className="py-2.5 text-left font-normal text-stone-500">{r.label}</th>
                  <td className="py-2.5 text-right font-bold text-stone-700">{won(r.worker)}</td>
                  <td className="py-2.5 text-right font-bold text-stone-700">{won(r.employer)}</td>
                </tr>
              ))}
              <tr className="bg-stone-50">
                <th scope="row" className="py-2.5 px-1 text-left font-black text-stone-700">합계</th>
                <td className="py-2.5 px-1 text-right font-black text-stone-800">{won(result.worker)}</td>
                <td className="py-2.5 px-1 text-right font-black text-stone-800">{won(result.employer)}</td>
              </tr>
            </tbody>
          </table>
          {result.npBase !== result.gross && (
            <p className="mt-3 text-xs text-stone-500">국민연금은 기준소득월액 상·하한에 따라 {won(result.npBase)}을 기준으로 계산했습니다.</p>
          )}
        </ResultCard>
      )}

      <InfoBox title="💡 계산 기준 안내 (2026년)">
        <p>국민연금 9.5%(근로자·사업주 각 4.75%, 기준소득월액 41만~659만 원), 건강보험 7.19%(각 3.595%), 장기요양보험 건강보험료의 13.14%, 고용보험 실업급여 1.8%(각 0.9%)를 적용했습니다.</p>
        <p>사업주는 고용안정·직업능력개발사업 보험료(0.25~0.85%)와 업종별 산재보험료를 따로 냅니다. 금액은 10원 미만을 버렸고, 실제 고지액은 보수총액 신고와 정산에 따라 다를 수 있습니다.</p>
      </InfoBox>
    </div>
  )
}
