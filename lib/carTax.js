// 비영업용 승용차 자동차세 (지방세법 제127조, 2026년). 자동차세 계산기가 쓴다.

export const CC_RATES = [[1000, 80], [1600, 140], [Infinity, 200]]   // [배기량 이하, cc당 세액]
export const EV_TAX = 100000                                          // 전기·수소차 등 그 밖의 승용차 연 정액

/** 차령 경감률: 차령 3년부터 1년마다 5%, 최대 50%(12년 이상) */
export const ageReduction = (age) => Math.min(0.5, Math.max(0, (age - 2) * 0.05))

/**
 * @param fuel 'ice'(배기량 과세) | 'ev'(전기·수소 정액)
 * @param regYear 최초 등록 연도, taxYear 과세 연도 → 차령 = 과세 연도 − 최초 등록 연도 + 1
 */
export function calcCarTax({ fuel = 'ice', cc = 0, regYear, taxYear }) {
  const age = Math.max(1, taxYear - regYear + 1)
  let perCc = 0, base
  if (fuel === 'ev') {
    base = EV_TAX
  } else {
    perCc = CC_RATES.find(([limit]) => cc <= limit)[1]
    base = cc * perCc
  }
  const reduction = fuel === 'ev' ? 0 : ageReduction(age)
  const car = Math.floor(base * (1 - reduction) / 10) * 10
  const edu = Math.floor(car * 0.3 / 10) * 10      // 지방교육세 30%
  const total = car + edu
  return { age, perCc, base, reduction, car, edu, total, half: Math.floor(total / 2 / 10) * 10 }
}
