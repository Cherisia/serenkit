// 군 복무 기간과 전역일 계산. 전역일 계산기가 쓴다.
import { addDays, daysBetween, formatDate, parseDate, periodEnd } from '@/lib/dateUtils'

// 병역법 시행령 기준 복무 기간(개월)
export const SERVICES = [
  { key: 'army', label: '육군', months: 18 },
  { key: 'marine', label: '해병대', months: 18 },
  { key: 'navy', label: '해군', months: 20 },
  { key: 'airforce', label: '공군', months: 21 },
  { key: 'reserve', label: '상근예비역', months: 18 },
  { key: 'social', label: '사회복무요원', months: 21 },
]

/** 입대일과 복무 기간으로 전역일(복무 만료일), 전체 복무일수, 기준일 진행률 계산 */
export function calcDischarge({ enlistDate, service = 'army', baseDate }) {
  const s = SERVICES.find(x => x.key === service) ?? SERVICES[0]
  const start = parseDate(enlistDate), base = parseDate(baseDate)
  const end = periodEnd(start, s.months)
  const total = daysBetween(start, end) + 1             // 입대일과 전역일 모두 포함
  const served = Math.min(total, Math.max(0, daysBetween(start, base) + 1))
  const left = Math.max(0, daysBetween(base, end))
  const milestones = [25, 50, 75, 100].map(p => ({ percent: p, date: formatDate(addDays(start, Math.ceil(total * p / 100) - 1)) }))
  return {
    service: s, end: formatDate(end), total, served, left,
    percent: base < start ? 0 : Math.min(100, Math.floor((served / total) * 1000) / 10),
    started: base >= start, done: base >= end, milestones,
  }
}
