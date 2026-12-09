// 프리랜서 3.3%(사업소득)·8.8%(기타소득) 원천징수 계산. 3.3% 계산기가 쓴다.

const trunc10 = (n) => Math.floor(n / 10) * 10   // 원천징수 세액은 10원 미만 버림

/**
 * 사업소득 3.3%: 소득세 3% + 지방소득세(소득세의 10%).
 * 소득세가 1,000원 미만이면 걷지 않는다(소액부징수).
 */
export function businessTax(gross) {
  const g = Math.floor(gross)
  let income = trunc10(g * 0.03)
  if (income < 1000) income = 0
  const local = trunc10(income * 0.1)
  return { gross: g, income, local, tax: income + local, net: g - income - local, taxable: g }
}

/**
 * 기타소득 8.8%(강연료·원고료 등): 필요경비 60%를 뺀 기타소득금액에 소득세 20% + 지방소득세 10%.
 * 기타소득금액이 건당 5만 원 이하(지급액 125,000원 이하)면 과세하지 않는다(과세최저한).
 */
export function otherTax(gross) {
  const g = Math.floor(gross)
  const taxable = Math.floor(g * 0.4)
  let income = taxable <= 50000 ? 0 : trunc10(taxable * 0.2)
  if (income < 1000) income = 0
  const local = trunc10(income * 0.1)
  return { gross: g, income, local, tax: income + local, net: g - income - local, taxable }
}

export const TAX_TYPES = {
  business: { label: '사업소득 3.3%', rate: 0.033, fn: businessTax },
  other: { label: '기타소득 8.8%', rate: 0.088, fn: otherTax },
}

/** 받고 싶은 실수령액(세후)에서 세전 금액 역산. 세액 절사 때문에 근처 값을 찾아 가장 가까운 금액을 고른다. */
export function grossFromNet(net, type = 'business') {
  const { rate, fn } = TAX_TYPES[type]
  const n = Math.floor(net)
  let g = Math.ceil(n / (1 - rate))
  // 과세최저한·소액부징수 구간에서는 세금이 0일 수 있다
  if (fn(n).net === n) return fn(n)
  while (fn(g).net > n && g > n) g--
  while (fn(g).net < n) g++
  return fn(g)
}
