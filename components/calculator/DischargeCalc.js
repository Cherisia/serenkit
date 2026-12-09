'use client'
import { useState } from 'react'
import { pushParams, useUrlRestore } from '@/lib/urlParams'
import { calcDischarge, SERVICES } from '@/lib/discharge'
import { todayStr } from '@/lib/dateUtils'
import { DateInput, Field, InfoBox, InputCard, ResultCard, Select } from '@/components/calculator/FormParts'

export default function DischargeCalc() {
  const [enlistDate, setEnlistDate] = useState('')
  const [service, setService] = useState('army')
  const [result, setResult] = useState(null)

  const run = (d, s) => setResult(calcDischarge({ enlistDate: d, service: s, baseDate: todayStr() }))

  useUrlRestore(p => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(p.enlist || '')) return
    const s = SERVICES.some(x => x.key === p.service) ? p.service : 'army'
    setEnlistDate(p.enlist); setService(s)
    run(p.enlist, s)
  })

  const calculate = () => {
    if (!enlistDate) return
    pushParams({ enlist: enlistDate, service })
    run(enlistDate, service)
  }

  const status = result && (!result.started ? '입대 전' : result.done ? '전역 완료' : `전역까지 ${result.left.toLocaleString('ko-KR')}일`)

  return (
    <div className="space-y-4">
      <InputCard onSubmit={calculate} disabled={!enlistDate}>
        <Field label="입대일" required htmlFor="dc-date"><DateInput id="dc-date" value={enlistDate} onChange={setEnlistDate} /></Field>
        <Field label="복무 형태" htmlFor="dc-svc">
          <Select id="dc-svc" value={service} onChange={setService} options={SERVICES.map(s => ({ key: s.key, label: `${s.label} (${s.months}개월)` }))} />
        </Field>
      </InputCard>

      {result && (
        <ResultCard mainLabel={`${result.service.label} 전역일`} main={result.end} sub={status}
          rows={[
            ['복무 기간', `${result.service.months}개월 (${result.total.toLocaleString('ko-KR')}일)`],
            ['오늘까지 복무', `${result.served.toLocaleString('ko-KR')}일`],
            ['남은 날', `${result.left.toLocaleString('ko-KR')}일`],
            ['진행률', `${result.percent}%`, true],
          ]}>
          <div className="mt-4">
            <div className="h-3 bg-stone-100 rounded-full overflow-hidden" role="progressbar" aria-valuenow={result.percent} aria-valuemin={0} aria-valuemax={100} aria-label="복무 진행률">
              <div className="h-full bg-gradient-to-r from-amber-400 to-orange-400 rounded-full" style={{ width: `${result.percent}%` }} />
            </div>
            <ul className="grid grid-cols-4 gap-2 mt-3 text-center">
              {result.milestones.map(m => (
                <li key={m.percent} className="bg-stone-50 rounded-xl py-2">
                  <p className="text-[11px] text-stone-400">{m.percent}%</p>
                  <p className="text-[11px] font-bold text-stone-700">{m.date.slice(2).replace(/-/g, '.')}</p>
                </li>
              ))}
            </ul>
          </div>
        </ResultCard>
      )}

      <InfoBox title="💡 계산 기준 안내 (병역법 시행령)">
        <p>현역 복무 기간은 육군·해병대 18개월, 해군 20개월, 공군 21개월이고, 상근예비역 18개월, 사회복무요원 21개월입니다.</p>
        <p>전역일은 입대일에서 복무 개월 수를 더한 날의 전날로 계산합니다(민법 제160조). 휴가 사용, 영창·징계 등으로 인한 복무 연장, 조기 전역은 반영하지 않았습니다.</p>
      </InfoBox>
    </div>
  )
}
