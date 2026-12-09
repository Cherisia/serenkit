// 청약 가점 계산 (주택공급에 관한 규칙 별표 1, 84점 만점). 청약 가점 계산기가 쓴다.

/** 무주택 기간 점수(32점 만점). years: 만 무주택 기간(년), -1이면 유주택 */
export function homelessPoints(years) {
  if (years < 0) return 0
  return Math.min(32, 2 + 2 * Math.floor(years))   // 1년 미만 2점, 1년마다 2점, 15년 이상 32점
}

/** 부양가족 수 점수(35점 만점): 0명 5점, 1명마다 5점, 6명 이상 35점 */
export const dependentPoints = (n) => Math.min(35, 5 + 5 * Math.max(0, Math.floor(n)))

/** 청약통장 가입 기간 점수(17점 만점). months: 가입 개월 수 */
export function accountPoints(months) {
  if (months < 6) return 1
  if (months < 12) return 2
  return Math.min(17, 2 + Math.floor(months / 12))   // 1~2년 3점 … 15년 이상 17점
}

export function calcSubscription({ homelessYears, dependents, accountMonths }) {
  const h = homelessPoints(homelessYears), d = dependentPoints(dependents), a = accountPoints(accountMonths)
  return { homeless: h, dependents: d, account: a, total: h + d + a }
}

// 선택지
export const HOMELESS_OPTIONS = [{ value: -1, label: '유주택자' }, { value: 0, label: '1년 미만' },
  ...Array.from({ length: 14 }, (_, i) => ({ value: i + 1, label: `${i + 1}년 이상 ${i + 2}년 미만` })), { value: 15, label: '15년 이상' }]
export const DEPENDENT_OPTIONS = Array.from({ length: 7 }, (_, i) => ({ value: i, label: i === 6 ? '6명 이상' : `${i}명` }))
export const ACCOUNT_OPTIONS = [{ value: 0, label: '6개월 미만' }, { value: 6, label: '6개월 이상 1년 미만' },
  ...Array.from({ length: 14 }, (_, i) => ({ value: (i + 1) * 12, label: `${i + 1}년 이상 ${i + 2}년 미만` })), { value: 180, label: '15년 이상' }]
