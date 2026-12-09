// 주택 유상취득 취득세 계산 (지방세법 제11조·제13조의2, 2026년). 취득세 계산기가 쓴다.
// 생애최초 등 감면과 일시적 2주택 특례는 반영하지 않는다.

export const HOUSE_COUNTS = [
  { key: 1, label: '1주택' },
  { key: 2, label: '2주택' },
  { key: 3, label: '3주택' },
  { key: 4, label: '4주택 이상' },
]

/** 1~3주택 기본세율(%): 6억 이하 1%, 6억 초과 9억 이하 (취득가액 × 2/3억 − 3)%, 9억 초과 3% */
export function baseRate(price) {
  if (price <= 6e8) return 1
  if (price <= 9e8) return Math.round((price * 2 / 3e8 - 3) * 10000) / 10000   // 소수점 넷째 자리까지
  return 3
}

/** 적용 취득세율(%). 중과: 조정대상지역 2주택 8%·3주택 이상 12%, 그 밖의 지역 3주택 8%·4주택 이상 12% */
export function acquisitionRate(price, houses, adjusted) {
  if (adjusted) {
    if (houses >= 3) return 12
    if (houses === 2) return 8
  } else {
    if (houses >= 4) return 12
    if (houses === 3) return 8
  }
  return baseRate(price)
}

export function calcAcquisitionTax({ price, houses = 1, adjusted = false, over85 = false }) {
  const rate = acquisitionRate(price, houses, adjusted)
  const heavy = rate >= 8
  const eduRate = heavy ? 0.4 : rate * 0.1                     // 지방교육세: 기본세율의 10%, 중과 시 0.4%
  const ruralRate = !over85 ? 0 : rate === 12 ? 1.0 : rate === 8 ? 0.6 : 0.2   // 농어촌특별세: 전용 85㎡ 초과만
  const tax = Math.floor(price * rate / 100)
  const edu = Math.floor(price * eduRate / 100)
  const rural = Math.floor(price * ruralRate / 100)
  return { price, rate, eduRate: Math.round(eduRate * 10000) / 10000, ruralRate, tax, edu, rural, total: tax + edu + rural, heavy }
}
