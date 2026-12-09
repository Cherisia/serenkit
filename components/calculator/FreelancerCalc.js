'use client'
import { useState } from 'react'
import { pushParams, useUrlRestore } from '@/lib/urlParams'
import { grossFromNet, TAX_TYPES } from '@/lib/freelancer'
import { Field, InfoBox, InputCard, MoneyInput, ResultCard, Segmented, won } from '@/components/calculator/FormParts'

const TYPE_OPTIONS = Object.entries(TAX_TYPES).map(([key, t]) => ({ key, label: t.label }))
const MODE_OPTIONS = [{ key: 'gross', label: '세전 금액으로' }, { key: 'net', label: '실수령액으로 역산' }]

function compute(type, mode, amount) {
  const t = TAX_TYPES[type] ? type : 'business'
  return mode === 'net' ? grossFromNet(amount, t) : TAX_TYPES[t].fn(amount)
}

export default function FreelancerCalc() {
  const [type, setType] = useState('business')
  const [mode, setMode] = useState('gross')
  const [amount, setAmount] = useState('')
  const [result, setResult] = useState(null)

  useUrlRestore(p => {
    if (!p.amount) return
    const t = TAX_TYPES[p.type] ? p.type : 'business', m = p.mode === 'net' ? 'net' : 'gross'
    setType(t); setMode(m); setAmount(p.amount)
    setResult({ type: t, ...compute(t, m, Number(p.amount)) })
  })

  const calculate = () => {
    if (!Number(amount)) return
    pushParams({ type, mode, amount })
    setResult({ type, ...compute(type, mode, Number(amount)) })
  }

  return (
    <div className="space-y-4">
      <InputCard onSubmit={calculate} disabled={!Number(amount)}>
        <Field label="소득 종류"><Segmented options={TYPE_OPTIONS} value={type} onChange={setType} /></Field>
        <Field label="계산 방식"><Segmented options={MODE_OPTIONS} value={mode} onChange={setMode} /></Field>
        <Field label={mode === 'net' ? '받고 싶은 실수령액' : '지급액 (세전)'} required htmlFor="fl-amount">
          <MoneyInput id="fl-amount" value={amount} onChange={setAmount} placeholder="예) 1,000,000" />
        </Field>
      </InputCard>

      {result && (
        <ResultCard mainLabel="실수령액" main={won(result.net)}
          sub={`세전 ${won(result.gross)} · 원천징수 ${won(result.tax)}`}
          rows={[
            ['지급액 (세전)', won(result.gross)],
            ...(result.type === 'other' ? [['기타소득금액 (필요경비 60% 차감)', won(result.taxable)]] : []),
            [result.type === 'other' ? '소득세 (20%)' : '소득세 (3%)', won(result.income)],
            ['지방소득세 (소득세의 10%)', won(result.local)],
            ['원천징수 합계', won(result.tax)],
            ['실수령액', won(result.net), true],
          ]} />
      )}

      <InfoBox title="💡 계산 기준 안내 (소득세법 제129조)">
        <p>사업소득은 지급액의 3%를 소득세로, 그 10%를 지방소득세로 떼어 모두 3.3%를 원천징수합니다. 소득세가 1,000원 미만이면 떼지 않습니다(소액부징수).</p>
        <p>강연료·원고료 같은 일시적 기타소득은 필요경비 60%를 뺀 금액에 20%와 지방소득세 2%를 떼어 지급액의 8.8%가 됩니다. 기타소득금액이 건당 5만 원 이하(지급액 125,000원 이하)면 과세하지 않습니다.</p>
        <p>원천징수된 세금은 다음 해 5월 종합소득세 신고에서 정산되어 환급되거나 추가 납부할 수 있습니다.</p>
      </InfoBox>
    </div>
  )
}
