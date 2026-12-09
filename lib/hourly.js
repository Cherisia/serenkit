// 시급·주휴수당 계산 (2026년 기준). 시급 계산기와 시급별 월급 페이지가 함께 쓴다.
export const MIN_WAGE = { 2024: 9860, 2025: 10030, 2026: 10320 }
export const MIN_WAGE_YEAR = 2026
export const MIN_WAGE_NOW = MIN_WAGE[MIN_WAGE_YEAR]

// 주휴시간 계산 (주당): 주 15시간 이상일 때 발생
// 공식: 주 소정근로시간 / 40 × 8 (최대 8시간)
function weeklyHolidayHours(weeklyHours) {
  if (weeklyHours < 15) return 0
  return Math.min(8, weeklyHours / 5)
}

export function calcHourly({ hourlyWage, hoursPerDay, daysPerWeek }) {
  const weeklyHours = hoursPerDay * daysPerWeek
  const holidayHours = weeklyHolidayHours(weeklyHours)
  const hasHoliday = weeklyHours >= 15

  // 월 환산 계수: 365일 / 7일 / 12개월 ≈ 4.3452
  const WEEKS_PER_MONTH = 365 / 7 / 12

  const dailyPay       = Math.floor(hourlyWage * hoursPerDay)
  const weeklyWorked   = hourlyWage * weeklyHours
  const weeklyHolidayPay = Math.floor(hourlyWage * holidayHours)
  const weeklyPay      = Math.floor(weeklyWorked + weeklyHolidayPay)

  const monthlyHours   = Math.round((weeklyHours + holidayHours) * WEEKS_PER_MONTH)
  const monthlyPay     = Math.floor(hourlyWage * monthlyHours)
  const annualPay      = monthlyPay * 12

  return {
    weeklyHours,
    holidayHours,
    hasHoliday,
    dailyPay,
    weeklyPay,
    weeklyHolidayPay,
    monthlyHours,
    monthlyPay,
    annualPay,
    meetsMinWage: hourlyWage >= MIN_WAGE_NOW,
  }
}

// ===== 시급별 월급 페이지 (/cal/hourly/[시급]/) =====
export const HOURLY_WAGES = [MIN_WAGE_NOW, 10500, ...Array.from({ length: 19 }, (_, i) => 11000 + i * 500), 25000, 30000]
export const hourlyPath = (w) => `/cal/hourly/${w}/`
