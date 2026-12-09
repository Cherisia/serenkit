// 연차휴가 계산 (근로기준법 제60조). 연차 계산기가 쓴다.
import { fullMonths, parseDate } from '@/lib/dateUtils'

/** 근속 N년차(만 N년이 된 해)에 생기는 연차 일수: 15일 + 최초 1년 초과 2년마다 1일, 최대 25일 */
export function leaveForYears(years) {
  if (years < 1) return 0
  return Math.min(25, 15 + Math.floor((years - 1) / 2))
}

/**
 * 입사일 기준 연차 계산
 * @returns 근속 개월·년, 1년 미만 월차(최대 11일), 올해 발생 연차, 연차수당
 */
export function calcAnnualLeave({ startDate, baseDate, monthlyWage = 0, unusedDays = 0 }) {
  const start = parseDate(startDate), base = parseDate(baseDate)
  if (base < start) return null
  const months = fullMonths(start, base)
  const years = Math.floor(months / 12)
  const underOneYear = years < 1
  const monthlyLeave = Math.min(11, months)              // 1년 미만: 1개월 개근마다 1일
  const current = underOneYear ? monthlyLeave : leaveForYears(years)
  const hourly = monthlyWage > 0 ? monthlyWage / 209 : 0 // 통상시급 = 월 통상임금 ÷ 209시간
  const allowance = Math.floor(hourly * 8 * unusedDays)
  return { months, years, underOneYear, monthlyLeave, current, hourly: Math.floor(hourly), allowance }
}

/** 근속연수별 연차 표 (1~21년차) */
export const LEAVE_TABLE = Array.from({ length: 21 }, (_, i) => ({ years: i + 1, days: leaveForYears(i + 1) }))
