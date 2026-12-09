'use client'
import { useState } from 'react'
import { pushParams, useUrlRestore } from '@/lib/urlParams'
import { calcAnnualLeave, LEAVE_TABLE } from '@/lib/annualLeave'
import { todayStr } from '@/lib/dateUtils'
import { DateInput, ErrorText, Field, InfoBox, InputCard, MoneyInput, NumberInput, ResultCard, won } from '@/components/calculator/FormParts'

export default function AnnualLeaveCalc() {
  const [startDate, setStartDate] = useState('')
  const [baseDate, setBaseDate] = useState(todayStr)
  const [wage, setWage] = useState('')
  const [unused, setUnused] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const run = (v) => {
    const r = calcAnnualLeave({ startDate: v.startDate, baseDate: v.baseDate, monthlyWage: Number(v.wage) || 0, unusedDays: Number(v.unused) || 0 })
    if (!r) { setError('기준일은 입사일 이후여야 합니다.'); setResult(null); return }
    setError(''); setResult(r)
  }

  useUrlRestore(p => {
    if (!p.startDate) return
    const v = { startDate: p.startDate, baseDate: p.baseDate || todayStr(), wage: p.wage || '', unused: p.unused || '' }
    setStartDate(v.startDate); setBaseDate(v.baseDate); setWage(v.wage); setUnused(v.unused)
    run(v)
  })

  const calculate = () => {
    if (!startDate) return
    const v = { startDate, baseDate, wage, unused }
    pushParams(v)
    run(v)
  }

  return (
    <div className="space-y-4">
      <InputCard onSubmit={calculate} disabled={!startDate}>
        <Field label="입사일" required htmlFor="al-start"><DateInput id="al-start" value={startDate} onChange={setStartDate} /></Field>
        <Field label="기준일" hint="(오늘 또는 퇴사일)" htmlFor="al-base"><DateInput id="al-base" value={baseDate} onChange={setBaseDate} /></Field>
        <Field label="월 통상임금" hint="(연차수당 계산용, 선택)" htmlFor="al-wage"><MoneyInput id="al-wage" value={wage} onChange={setWage} placeholder="예) 3,000,000" /></Field>
        <Field label="남은 연차 일수" hint="(연차수당 계산용, 선택)" htmlFor="al-unused"><NumberInput id="al-unused" value={unused} onChange={setUnused} placeholder="예) 5" unit="일" /></Field>
        <ErrorText>{error}</ErrorText>
      </InputCard>

      {result && (
        <ResultCard
          mainLabel={result.underOneYear ? '지금까지 생긴 연차 (1년 미만)' : `근속 ${result.years}년차 연차`}
          main={`${result.current}일`}
          sub={result.underOneYear
            ? `1개월 개근마다 1일씩, 입사 1년이 되는 날까지 최대 11일이 생깁니다. 1년이 되면 15일이 새로 생깁니다.`
            : `만 ${result.years}년 근무 · 근속 ${result.months}개월`}
          rows={[
            ['근속 기간', `${result.years}년 ${result.months % 12}개월`],
            ['1년 미만 기간 연차 (월 1일)', `${result.monthlyLeave}일`],
            ['다음 해 발생 연차', `${LEAVE_TABLE[Math.min(20, result.years)].days}일`],
            ...(result.hourly ? [['통상시급 (월 통상임금 ÷ 209)', won(result.hourly)]] : []),
            ...(result.allowance ? [['미사용 연차수당', won(result.allowance), true]] : []),
          ]} />
      )}

      <ResultCard title="근속연수별 연차 일수" color="sky">
        <div className="grid grid-cols-3 gap-2 text-xs">
          {LEAVE_TABLE.filter(r => r.years <= 21).map(r => (
            <div key={r.years} className={`rounded-lg border px-2 py-1.5 text-center ${result && !result.underOneYear && r.years === Math.min(21, result.years) ? 'border-amber-300 bg-amber-50 font-black text-amber-700' : 'border-stone-200 text-stone-600'}`}>
              {r.years}년{r.years === 21 ? ' 이상' : ''} · {r.days}일
            </div>
          ))}
        </div>
      </ResultCard>

      <InfoBox>
        <p>근로기준법 제60조 기준입니다. 1년 동안 80% 이상 출근하면 15일, 3년 이상 근무하면 최초 1년을 넘는 2년마다 1일이 늘어 최대 25일입니다. 1년 미만이거나 80% 미만 출근한 경우 1개월 개근마다 1일이 생깁니다.</p>
        <p>연차수당은 쓰지 못한 연차 1일당 통상시급 × 8시간으로 계산했습니다. 회사가 회계연도(1월 1일) 기준으로 연차를 주는 경우 일수가 다를 수 있습니다.</p>
      </InfoBox>
    </div>
  )
}
