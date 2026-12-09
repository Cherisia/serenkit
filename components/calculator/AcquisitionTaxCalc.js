'use client'
import { useState } from 'react'
import { pushParams, useUrlRestore } from '@/lib/urlParams'
import { calcAcquisitionTax, HOUSE_COUNTS } from '@/lib/acquisitionTax'
import { Field, InfoBox, InputCard, MoneyInput, ResultCard, Segmented, won } from '@/components/calculator/FormParts'

const YES_NO = [{ key: '0', label: '아니오' }, { key: '1', label: '예' }]

export default function AcquisitionTaxCalc() {
  const [price, setPrice] = useState('')
  const [houses, setHouses] = useState(1)
  const [adjusted, setAdjusted] = useState('0')
  const [over85, setOver85] = useState('0')
  const [result, setResult] = useState(null)

  const run = (v) => setResult(calcAcquisitionTax({ price: Number(v.price), houses: Number(v.houses), adjusted: v.adjusted === '1', over85: v.over85 === '1' }))

  useUrlRestore(p => {
    if (!Number(p.price)) return
    const h = Math.min(4, Math.max(1, Number(p.houses) || 1))
    const v = { price: p.price, houses: h, adjusted: p.adjusted === '1' ? '1' : '0', over85: p.over85 === '1' ? '1' : '0' }
    setPrice(v.price); setHouses(h); setAdjusted(v.adjusted); setOver85(v.over85)
    run(v)
  })

  const calculate = () => {
    if (!Number(price)) return
    const v = { price, houses, adjusted, over85 }
    pushParams(v)
    run(v)
  }

  return (
    <div className="space-y-4">
      <InputCard onSubmit={calculate} disabled={!Number(price)}>
        <Field label="취득가액 (매매가)" required htmlFor="aq-price"><MoneyInput id="aq-price" value={price} onChange={setPrice} placeholder="예) 500,000,000" /></Field>
        <Field label="취득 후 주택 수" hint="(이번 주택 포함)"><Segmented options={HOUSE_COUNTS} value={houses} onChange={v => setHouses(Number(v))} /></Field>
        <Field label="조정대상지역 주택인가요?"><Segmented options={YES_NO} value={adjusted} onChange={setAdjusted} /></Field>
        <Field label="전용면적 85㎡ 초과인가요?"><Segmented options={YES_NO} value={over85} onChange={setOver85} /></Field>
      </InputCard>

      {result && (
        <ResultCard mainLabel="납부할 세금 합계" main={won(result.total)}
          sub={`취득세율 ${result.rate}%${result.heavy ? ' (다주택 중과)' : ''}`}
          rows={[
            ['취득가액', won(result.price)],
            [`취득세 (${result.rate}%)`, won(result.tax)],
            [`지방교육세 (${result.eduRate}%)`, won(result.edu)],
            [`농어촌특별세 (${result.ruralRate}%)`, result.ruralRate ? won(result.rural) : '비과세 (85㎡ 이하)'],
            ['합계', won(result.total), true],
          ]} />
      )}

      <InfoBox title="💡 계산 기준 안내 (지방세법, 2026년)">
        <p>1주택(비조정지역은 2주택까지)은 6억 원 이하 1%, 9억 원 초과 3%이고, 그 사이는 (취득가액 × 2 ÷ 3억 원 − 3)%를 소수점 넷째 자리까지 적용합니다.</p>
        <p>조정대상지역 2주택은 8%, 3주택 이상은 12%이고, 그 밖의 지역은 3주택 8%, 4주택 이상 12%입니다. 지방교육세는 취득세율의 10%(중과 시 0.4%), 농어촌특별세는 전용 85㎡ 초과 주택에만 0.2%(중과 시 0.6%·1.0%) 붙습니다.</p>
        <p>생애최초 주택 감면, 일시적 2주택 특례, 증여·상속 취득은 반영하지 않았습니다. 정확한 세액은 관할 시·군·구청이나 위택스에서 확인하세요.</p>
      </InfoBox>
    </div>
  )
}
