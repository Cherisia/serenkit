// 연봉·월급 실수령액 계산 (2026년 기준). 계산기 화면과 연봉별 실수령액 페이지가 함께 쓴다.
import { withholdingTax2026 } from '@/lib/withholdingTax2026'

// ===== 2026년 4대보험 요율 (근로자 부담분) =====
export const RATES = {
  nationalPension:  0.0475,          // 국민연금 4.75% (전체 9.5%)
  healthInsurance:  0.03595,         // 건강보험 3.595% (전체 7.19%)
  longTermCare:     0.9448 / 7.19,   // 장기요양: 건강보험료의 약 13.14%
  employmentIns:    0.009,           // 고용보험 0.9%
}
// 국민연금 기준소득월액 (2026년 7월 ~ 2027년 6월)
const NP_MIN = 410000
const NP_CAP = 6590000

// 10원 미만 버림
const floor10 = (n) => Math.floor(Math.round(n * 100) / 1000) * 10

/** 월 세전 급여(gross)와 공제대상가족 수(본인 포함)로 월 실수령액을 계산한다. */
export function calcSalary(gross, dependents) {
  const g = Math.floor(Number(gross))

  // 4대보험
  const npBase = Math.floor(Math.min(Math.max(g, NP_MIN), NP_CAP) / 1000) * 1000
  const nationalPension = floor10(npBase * RATES.nationalPension)
  const healthInsurance = floor10(g * RATES.healthInsurance)
  const longTermCare    = floor10(healthInsurance * RATES.longTermCare)
  const employmentIns   = floor10(g * RATES.employmentIns)

  // 소득세/지방소득세
  const incomeTax = withholdingTax2026(g, Number(dependents))
  const localTax = floor10(incomeTax * 0.1)

  const totalDeduction = nationalPension + healthInsurance + longTermCare + employmentIns + incomeTax + localTax
  const netSalary = g - totalDeduction

  return {
    gross: g,
    annual: Math.round(Number(gross) * 12),
    netSalary,
    totalDeduction,
    breakdown: [
      { label: '국민연금',    amount: nationalPension, color: 'text-blue-500' },
      { label: '건강보험',    amount: healthInsurance, color: 'text-green-500' },
      { label: '장기요양',    amount: longTermCare,    color: 'text-teal-500' },
      { label: '고용보험',    amount: employmentIns,   color: 'text-orange-500' },
      { label: '소득세',      amount: incomeTax,       color: 'text-red-500' },
      { label: '지방소득세',  amount: localTax,        color: 'text-rose-400' },
    ],
  }
}

/** 연봉(원)으로 계산. 연 실수령액·연 공제액까지 함께 돌려준다.
 *  연 금액은 모두 월 금액 × 12 (월 실수령액에 12를 곱한 값과 정확히 같게). */
export function calcAnnual(annual, dependents = 1) {
  const r = calcSalary(annual / 12, dependents)
  return { ...r, annualDeduction: r.totalDeduction * 12, annualNet: r.netSalary * 12 }
}

// 화면에 적는 기준일과 출처 (연봉별 실수령액 페이지·표 공용)
export const SALARY_BASIS_DATE = '2026-12-10'
export const SALARY_SOURCES = '국세청 근로소득 간이세액표, 국민연금공단 기준소득월액 고시, 국민건강보험공단 보험료율 고시, 고용노동부 고용보험료율 고시'

// ===== 연봉별 실수령액 페이지 (/cal/salary/[만원]/) =====
// 사람이 가장 많은 연봉대만 페이지로 만든다 (2024년 귀속 연말정산: 중위 약 3,420만, 평균 약 4,490만).
// 2,500만~6,000만은 500만 원 단위, 그 위는 7,000만·8,000만
export const SALARY_AMOUNTS = [
  ...Array.from({ length: 8 }, (_, i) => 2500 + i * 500),
  7000, 8000,
]

// 연봉 실수령액 표(/cal/salary/table/)의 행: 2,500만~8,000만 100만 원 단위. 페이지가 있는 금액만 링크한다
export const TABLE_AMOUNTS = Array.from({ length: 56 }, (_, i) => 2500 + i * 100)

/** 만원 단위 → 검색어 표기 (4000 → "4000", 12000 → "1억 2천", 10500 → "1억 500") */
export function shortLabel(man) {
  if (man < 10000) return String(man)
  const eok = Math.floor(man / 10000), rest = man % 10000
  if (!rest) return `${eok}억`
  return rest % 1000 ? `${eok}억 ${rest}` : `${eok}억 ${rest / 1000}천`
}

/** 만원 단위 → 본문 표기 (4000 → "4,000만 원", 12000 → "1억 2,000만 원") */
export function wonLabel(man) {
  if (man < 10000) return `${man.toLocaleString('ko-KR')}만 원`
  const eok = Math.floor(man / 10000), rest = man % 10000
  return rest ? `${eok}억 ${rest.toLocaleString('ko-KR')}만 원` : `${eok}억 원`
}

export const salaryPath = (man) => `/cal/salary/${man}/`
