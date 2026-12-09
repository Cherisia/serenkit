'use client'
import { useState } from 'react'
import { pushParams, useUrlRestore } from '@/lib/urlParams'
import { ACCOUNT_OPTIONS, calcSubscription, DEPENDENT_OPTIONS, HOMELESS_OPTIONS } from '@/lib/subscription'
import { Field, InfoBox, InputCard, ResultCard, Select } from '@/components/calculator/FormParts'

const pick = (options, raw, fallback) => {
  const n = Number(raw)
  return raw !== undefined && options.some(o => o.value === n) ? n : fallback
}

function Bar({ label, value, max }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-stone-500">{label}</span>
        <span className="font-bold text-stone-700">{value}점 <span className="text-stone-400 font-normal">/ {max}점</span></span>
      </div>
      <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
        <div className="h-full bg-amber-400 rounded-full" style={{ width: `${(value / max) * 100}%` }} />
      </div>
    </div>
  )
}

export default function SubscriptionCalc() {
  const [homeless, setHomeless] = useState(0)
  const [dependents, setDependents] = useState(0)
  const [account, setAccount] = useState(0)
  const [result, setResult] = useState(null)

  const run = (h, d, a) => setResult(calcSubscription({ homelessYears: h, dependents: d, accountMonths: a }))

  useUrlRestore(p => {
    if (p.homeless === undefined) return
    const h = pick(HOMELESS_OPTIONS, p.homeless, 0), d = pick(DEPENDENT_OPTIONS, p.dependents, 0), a = pick(ACCOUNT_OPTIONS, p.account, 0)
    setHomeless(h); setDependents(d); setAccount(a)
    run(h, d, a)
  })

  const calculate = () => {
    pushParams({ homeless: String(homeless), dependents: String(dependents), account: String(account) })
    run(homeless, dependents, account)
  }

  return (
    <div className="space-y-4">
      <InputCard onSubmit={calculate}>
        <Field label="무주택 기간" hint="(만 30세 또는 혼인신고일부터)" htmlFor="sb-h"><Select id="sb-h" value={homeless} onChange={v => setHomeless(Number(v))} options={HOMELESS_OPTIONS} /></Field>
        <Field label="부양가족 수" hint="(본인 제외)" htmlFor="sb-d"><Select id="sb-d" value={dependents} onChange={v => setDependents(Number(v))} options={DEPENDENT_OPTIONS} /></Field>
        <Field label="청약통장 가입 기간" htmlFor="sb-a"><Select id="sb-a" value={account} onChange={v => setAccount(Number(v))} options={ACCOUNT_OPTIONS} /></Field>
      </InputCard>

      {result && (
        <ResultCard mainLabel="청약 가점" main={`${result.total}점`} sub="84점 만점">
          <div className="space-y-3">
            <Bar label="무주택 기간" value={result.homeless} max={32} />
            <Bar label="부양가족 수" value={result.dependents} max={35} />
            <Bar label="청약통장 가입 기간" value={result.account} max={17} />
          </div>
        </ResultCard>
      )}

      <InfoBox title="💡 계산 기준 안내 (주택공급에 관한 규칙 별표 1)">
        <p>무주택 기간은 32점(1년 미만 2점, 1년마다 2점), 부양가족 수는 35점(0명 5점, 1명마다 5점), 청약통장 가입 기간은 17점(6개월 미만 1점, 6개월~1년 2점, 이후 1년마다 1점)으로 모두 84점 만점입니다.</p>
        <p>무주택 기간은 만 30세가 된 날부터 세며, 그 전에 혼인했다면 혼인신고일부터 셉니다. 부양가족은 같은 주민등록표에 오른 배우자·직계존속(3년 이상)·미혼 자녀를 말하며, 실제 인정 여부는 입주자 모집공고를 확인하세요.</p>
      </InfoBox>
    </div>
  )
}
