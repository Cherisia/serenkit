'use client'
import { useState } from 'react'
import { pushParams, useUrlRestore } from '@/lib/urlParams'
import { calcBrokerage, DEAL_TYPES, PROPERTY_TYPES, RATE_TABLE } from '@/lib/brokerage'
import { Field, InfoBox, InputCard, MoneyInput, ResultCard, Segmented, Select, won } from '@/components/calculator/FormParts'

const pct = (r) => `${Math.round(r * 10000) / 100}%`
const eok = (n) => n >= 1e8 ? `${n / 1e8}억` : `${n / 1e4}만`

function rangeLabel(table, i) {
  const lo = i === 0 ? 0 : table[i - 1][0], hi = table[i][0]
  if (hi === Infinity) return `${eok(lo)} 원 이상`
  return lo === 0 ? `${eok(hi)} 원 미만` : `${eok(lo)} ~ ${eok(hi)} 원 미만`
}

export default function BrokerageCalc() {
  const [property, setProperty] = useState('house')
  const [deal, setDeal] = useState('sale')
  const [price, setPrice] = useState('')
  const [deposit, setDeposit] = useState('')
  const [rent, setRent] = useState('')
  const [vat, setVat] = useState(false)
  const [result, setResult] = useState(null)

  const valid = deal === 'sale' ? Number(price) > 0 : Number(deposit) > 0 || (deal === 'monthly' && Number(rent) > 0)

  const run = (v) => setResult({ deal: v.deal, x70: v.deal === 'monthly' && (Number(v.deposit) || 0) + (Number(v.rent) || 0) * 100 < 5e7, ...calcBrokerage({ property: v.property, deal: v.deal, price: Number(v.price) || 0, deposit: Number(v.deposit) || 0, rent: Number(v.rent) || 0, vat: v.vat }) })

  useUrlRestore(p => {
    if (!p.deal) return
    const v = {
      property: PROPERTY_TYPES.some(t => t.key === p.property) ? p.property : 'house',
      deal: DEAL_TYPES.some(t => t.key === p.deal) ? p.deal : 'sale',
      price: p.price || '', deposit: p.deposit || '', rent: p.rent || '', vat: p.vat === '1',
    }
    setProperty(v.property); setDeal(v.deal); setPrice(v.price); setDeposit(v.deposit); setRent(v.rent); setVat(v.vat)
    run(v)
  })

  const calculate = () => {
    if (!valid) return
    const v = { property, deal, price: deal === 'sale' ? price : '', deposit: deal === 'sale' ? '' : deposit, rent: deal === 'monthly' ? rent : '', vat }
    pushParams({ ...v, vat: vat ? '1' : '0' })
    run(v)
  }

  const table = deal === 'sale' ? RATE_TABLE.sale : RATE_TABLE.lease

  return (
    <div className="space-y-4">
      <InputCard onSubmit={calculate} disabled={!valid}>
        <Field label="매물 종류" htmlFor="bk-prop"><Select id="bk-prop" value={property} onChange={setProperty} options={PROPERTY_TYPES} /></Field>
        <Field label="거래 종류"><Segmented options={DEAL_TYPES} value={deal} onChange={setDeal} /></Field>
        {deal === 'sale' ? (
          <Field label="매매가" required htmlFor="bk-price"><MoneyInput id="bk-price" value={price} onChange={setPrice} placeholder="예) 500,000,000" /></Field>
        ) : (
          <Field label="보증금" required htmlFor="bk-dep"><MoneyInput id="bk-dep" value={deposit} onChange={setDeposit} placeholder="예) 300,000,000" /></Field>
        )}
        {deal === 'monthly' && (
          <Field label="월세" htmlFor="bk-rent"><MoneyInput id="bk-rent" value={rent} onChange={setRent} placeholder="예) 700,000" /></Field>
        )}
        <label className="flex items-center gap-2 text-xs font-bold text-stone-600">
          <input type="checkbox" checked={vat} onChange={e => setVat(e.target.checked)} className="accent-amber-500" />
          부가세 10% 포함 (일반과세자 중개사무소)
        </label>
      </InputCard>

      {result && (
        <ResultCard mainLabel="중개보수 상한액" main={won(result.total)}
          sub={`거래금액 ${won(result.amount)} × 상한요율 ${pct(result.rate)}`}
          rows={[
            ['거래금액', won(result.amount)],
            ...(result.deal === 'monthly' ? [['환산 방식', result.x70 ? '보증금 + 월세 × 70' : '보증금 + 월세 × 100']] : []),
            ['상한요율', pct(result.rate)],
            ['요율 적용 금액', won(result.raw)],
            ...(result.cap ? [['한도액', won(result.cap)]] : []),
            ['중개보수', won(result.fee)],
            ...(result.vat ? [['부가세 (10%)', won(result.vat)]] : []),
            ['합계', won(result.total), true],
          ]}>
          {result.capped && <p className="mt-3 text-xs text-stone-500">요율로 계산한 금액이 한도액을 넘어 한도액을 적용했습니다.</p>}
        </ResultCard>
      )}

      {property === 'house' && (
        <section className="bg-white border border-stone-200 rounded-2xl p-6">
          <h2 className="text-sm font-black text-stone-800 mb-4 pb-3 border-b-2 border-amber-400">주택 {deal === 'sale' ? '매매' : '임대차'} 중개보수 요율표</h2>
          <table className="w-full text-xs">
            <thead>
              <tr className="text-stone-500 border-b border-stone-200">
                <th scope="col" className="py-2 text-left font-bold">거래금액</th>
                <th scope="col" className="py-2 text-right font-bold">상한요율</th>
                <th scope="col" className="py-2 text-right font-bold">한도액</th>
              </tr>
            </thead>
            <tbody>
              {table.map(([, rate, cap], i) => (
                <tr key={i} className="border-b border-stone-100 last:border-none">
                  <th scope="row" className="py-2.5 text-left font-normal text-stone-600">{rangeLabel(table, i)}</th>
                  <td className="py-2.5 text-right font-bold text-stone-700">{pct(rate)}</td>
                  <td className="py-2.5 text-right text-stone-500">{cap ? won(cap) : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <InfoBox title="💡 계산 기준 안내">
        <p>공인중개사법 시행규칙과 서울특별시 주택 중개보수 조례(2021년 10월 19일 시행)의 상한요율을 적용했습니다. 실제 중개보수는 상한 안에서 중개사와 협의해 정하며, 시·도 조례에 따라 일부 한도가 다를 수 있습니다.</p>
        <p>월세는 보증금 + 월세 × 100을 거래금액으로 보고, 그 값이 5천만 원 미만이면 보증금 + 월세 × 70으로 계산합니다. 오피스텔(전용 85㎡ 이하, 부엌·화장실 등 갖춤)은 매매 0.5%, 임대차 0.4%, 토지·상가 등은 0.9% 이내입니다.</p>
      </InfoBox>
    </div>
  )
}
