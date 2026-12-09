// 퇴직금 계산. 퇴직금 계산기와 근속연수별 퇴직금 페이지가 함께 쓴다.
// 퇴직금 계산 (근로기준법 제34조)
// 퇴직금 = 1일 평균임금 × 30일 × (재직일수 / 365)
// 1일 평균임금 = 퇴직 전 3개월 임금 총액 / 퇴직 전 3개월 총 일수
export function calcSeverance({ startDate, endDate, monthlyWage, annualBonus, annualLeave }) {
  const start = new Date(startDate)
  const end   = new Date(endDate)

  // 재직일수 (퇴직일 포함)
  const totalDays = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1

  // 퇴직 전 3개월 일수 (달력 기준)
  const threeMonthsAgo = new Date(end)
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3)
  const threeMonthDays = Math.floor((end - threeMonthsAgo) / (1000 * 60 * 60 * 24)) + 1

  // 3개월 임금 총액 = 월급×3 + 상여금×(3/12) + 연차수당×(3/12)
  const bonus3m       = (annualBonus  / 12) * 3
  const leave3m       = (annualLeave  / 12) * 3
  const threeMonthWage = monthlyWage * 3 + bonus3m + leave3m

  // 1일 평균임금
  const dailyAvgWage = threeMonthWage / threeMonthDays

  // 퇴직금
  const severancePay = Math.floor(dailyAvgWage * 30 * (totalDays / 365))

  // 근속 연·월·일
  const workYears  = Math.floor(totalDays / 365)
  const remainder  = totalDays - workYears * 365
  const workMonths = Math.floor(remainder / 30)
  const workDays   = remainder - workMonths * 30

  return {
    totalDays,
    workYears, workMonths, workDays,
    threeMonthDays,
    threeMonthWage: Math.floor(threeMonthWage),
    dailyAvgWage:   Math.floor(dailyAvgWage),
    bonus3m:        Math.floor(bonus3m),
    leave3m:        Math.floor(leave3m),
    severancePay,
    eligible: totalDays >= 365,
  }
}

// ===== 근속연수별 퇴직금 페이지 (/cal/severance/[N]-years/) =====
export const SEVERANCE_YEARS = Array.from({ length: 30 }, (_, i) => i + 1)
export const severancePath = (y) => `/cal/severance/${y}-years/`
// 퇴직일 2026-12-31, 입사일 (2027 - N)년 1월 1일로 N년을 꽉 채운 경우
export const severanceDates = (y) => ({ startDate: `${2027 - y}-01-01`, endDate: '2026-12-31' })
