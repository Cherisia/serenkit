'use client'
import { useState } from 'react'
import { pushParams, useUrlRestore } from '@/lib/urlParams'
import { calcCarTax, EV_TAX } from '@/lib/carTax'
import { Field, InfoBox, InputCard, NumberInput, ResultCard, Segmented, won } from '@/components/calculator/FormParts'

const FUELS = [{ key: 'ice', label: '내연기관·하이브리드' }, { key: 'ev', label: '전기·수소차' }]
const THIS_YEAR = 2026

export default function CarTaxCalc() {
  const [fuel, setFuel] = useState('ice')
  const [cc, setCc] = useState('')
  const [regYear, setRegYear] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const run = (v) => {
    const y = Number(v.regYear)
    if (!y || y < 1980 || y > THIS_YEAR) { setError(`최초 등록 연도는 1980~${THIS_YEAR} 사이로 입력해주세요.`); setResult(null); return }
    setError('')
    setResult({ fuel: v.fuel, cc: Number(v.cc), ...calcCarTax({ fuel: v.fuel, cc: Number(v.cc), regYear: y, taxYear: THIS_YEAR }) })
  }

  useUrlRestore(p => {
    if (!p.regYear) return
    const v = { fuel: p.fuel === 'ev' ? 'ev' : 'ice', cc: p.cc || '', regYear: p.regYear }
    if (v.fuel === 'ice' && !Number(v.cc)) return
    setFuel(v.fuel); setCc(v.cc); setRegYear(v.regYear)
    run(v)
  })

  const valid = regYear && (fuel === 'ev' || Number(cc) > 0)
  const calculate = () => {
    if (!valid) return
    const v = { fuel, cc: fuel === 'ev' ? '' : cc, regYear }
    pushParams(v)
    run(v)
  }

  return (
    <div className="space-y-4">
      <InputCard onSubmit={calculate} disabled={!valid}>
        <Field label="연료 종류"><Segmented options={FUELS} value={fuel} onChange={setFuel} /></Field>
        {fuel === 'ice' && (
          <Field label="배기량" required htmlFor="ct-cc"><NumberInput id="ct-cc" value={cc} onChange={setCc} placeholder="예) 1998" unit="cc" /></Field>
        )}
        <Field label="최초 등록 연도" required htmlFor="ct-year" hint="(자동차등록증 최초등록일)">
          <NumberInput id="ct-year" value={regYear} onChange={setRegYear} placeholder={`예) ${THIS_YEAR - 3}`} unit="년" />
        </Field>
        {error && <p className="text-xs text-red-500">{error}</p>}
      </InputCard>

      {result && (
        <ResultCard mainLabel={`${THIS_YEAR}년 자동차세 (연간)`} main={won(result.total)}
          sub={`6월·12월 각 ${won(result.half)}씩 고지`}
          rows={[
            ['차령', `${result.age}년`],
            ...(result.fuel === 'ev'
              ? [['기본 세액 (정액)', won(result.base)]]
              : [['기본 세액', `${result.cc.toLocaleString('ko-KR')}cc × ${result.perCc}원 = ${won(result.base)}`],
                 ['차령 경감', `${Math.round(result.reduction * 100)}%`]]),
            ['자동차세', won(result.car)],
            ['지방교육세 (30%)', won(result.edu)],
            ['연간 합계', won(result.total), true],
          ]} />
      )}

      <InfoBox title="💡 계산 기준 안내 (지방세법 제127조)">
        <p>비영업용 승용차는 배기량 1,000cc 이하 cc당 80원, 1,600cc 이하 140원, 1,600cc 초과 200원이고, 전기·수소차는 연 {EV_TAX.toLocaleString('ko-KR')}원입니다. 지방교육세는 자동차세의 30%입니다.</p>
        <p>차령이 3년 이상이면 해마다 5%씩, 최대 50%(12년 이상)까지 줄어듭니다. 차령은 과세 연도에서 최초 등록 연도를 빼고 1을 더해 셉니다.</p>
        <p>6월과 12월에 절반씩 고지되며, 1월에 1년 치를 미리 내면(연납) 일부 공제를 받을 수 있습니다. 연납 공제, 등록·이전한 해의 일할 계산, 경차·장애인 감면은 반영하지 않았습니다.</p>
      </InfoBox>
    </div>
  )
}
