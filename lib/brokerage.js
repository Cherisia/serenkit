// 부동산 중개보수(복비) 상한 계산. 공인중개사법 시행규칙과 서울특별시 주택 중개보수 조례 기준(2021. 10. 19. 시행).
// 시·도 조례에 따라 일부 한도가 다를 수 있다.

// [미만 금액, 상한요율, 한도액(없으면 null)]
const HOUSE_SALE = [[5e7, 0.006, 250000], [2e8, 0.005, 800000], [9e8, 0.004, null], [12e8, 0.005, null], [15e8, 0.006, null], [Infinity, 0.007, null]]
const HOUSE_LEASE = [[5e7, 0.005, 200000], [1e8, 0.004, 300000], [6e8, 0.003, null], [12e8, 0.004, null], [15e8, 0.005, null], [Infinity, 0.006, null]]

export const PROPERTY_TYPES = [
  { key: 'house', label: '주택' },
  { key: 'officetel', label: '오피스텔 (전용 85㎡ 이하)' },
  { key: 'other', label: '토지·상가 등' },
]
export const DEAL_TYPES = [
  { key: 'sale', label: '매매' },
  { key: 'jeonse', label: '전세' },
  { key: 'monthly', label: '월세' },
]

/** 월세 거래금액 환산: 보증금 + 월세 × 100, 그 값이 5천만 원 미만이면 보증금 + 월세 × 70 */
export function monthlyBase(deposit, rent) {
  const base = deposit + rent * 100
  return base < 5e7 ? deposit + rent * 70 : base
}

export function calcBrokerage({ property = 'house', deal = 'sale', price = 0, deposit = 0, rent = 0, vat = false }) {
  const amount = deal === 'sale' ? price : deal === 'jeonse' ? deposit : monthlyBase(deposit, rent)
  let rate, cap = null
  if (property === 'house') {
    ;[, rate, cap] = (deal === 'sale' ? HOUSE_SALE : HOUSE_LEASE).find(([limit]) => amount < limit)
  } else if (property === 'officetel') {
    rate = deal === 'sale' ? 0.005 : 0.004
  } else {
    rate = 0.009
  }
  const raw = Math.floor(amount * rate)
  const fee = cap ? Math.min(raw, cap) : raw
  const vatAmount = vat ? Math.floor(fee * 0.1) : 0
  return { amount, rate, cap, raw, fee, vat: vatAmount, total: fee + vatAmount, capped: cap !== null && raw > cap }
}

export const RATE_TABLE = { sale: HOUSE_SALE, lease: HOUSE_LEASE }
