// 4대보험료 계산 (2026년, 근로자·사업주 부담분). 4대보험 계산기가 쓴다.
// 근로자 요율과 국민연금 상·하한은 연봉 계산기(lib/salary.js)와 같은 값을 쓴다.
import { floor10, NP_CAP, NP_MIN, RATES } from '@/lib/salary'

// 고용보험 중 사업주만 내는 고용안정·직업능력개발사업 요율 (상시근로자 수 기준)
export const EMPLOYER_STABILITY = [
  { key: 'u150', label: '150인 미만', rate: 0.0025 },
  { key: 'priority', label: '150인 이상 우선지원대상기업', rate: 0.0045 },
  { key: 'u1000', label: '150인 이상 1,000인 미만', rate: 0.0065 },
  { key: 'o1000', label: '1,000인 이상·국가기관', rate: 0.0085 },
]

export function calcInsurance(monthlyWage, sizeKey = 'u150', accidentRate = 0) {
  const g = Math.floor(Number(monthlyWage))
  const npBase = Math.floor(Math.min(Math.max(g, NP_MIN), NP_CAP) / 1000) * 1000
  const pension = floor10(npBase * RATES.nationalPension)
  const health = floor10(g * RATES.healthInsurance)
  const care = floor10(health * RATES.longTermCare)
  const employment = floor10(g * RATES.employmentIns)
  const stabilityRate = (EMPLOYER_STABILITY.find(s => s.key === sizeKey) ?? EMPLOYER_STABILITY[0]).rate
  const stability = floor10(g * stabilityRate)
  const accident = floor10(g * (Number(accidentRate) || 0) / 100)

  const rows = [
    { label: '국민연금', worker: pension, employer: pension },
    { label: '건강보험', worker: health, employer: health },
    { label: '장기요양보험', worker: care, employer: care },
    { label: '고용보험', worker: employment, employer: employment + stability },
    { label: '산재보험', worker: 0, employer: accident },
  ]
  const worker = rows.reduce((s, r) => s + r.worker, 0)
  const employer = rows.reduce((s, r) => s + r.employer, 0)
  return { gross: g, npBase, rows, worker, employer, total: worker + employer }
}
