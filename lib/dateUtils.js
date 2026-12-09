// 날짜 공용 함수 (UTC 기준으로 계산해 시간대 영향을 받지 않는다)

/** 'YYYY-MM-DD' → UTC Date */
export const parseDate = (s) => {
  const [y, m, d] = String(s).split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d))
}

/** UTC Date → 'YYYY-MM-DD' */
export const formatDate = (d) => d.toISOString().slice(0, 10)

/** 오늘 날짜 'YYYY-MM-DD' (브라우저 지역 시간 기준) */
export function todayStr() {
  const t = new Date()
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`
}

/** 두 날짜 사이 일수 (b - a) */
export const daysBetween = (a, b) => Math.round((b - a) / 86400000)

/** 날짜에 일수 더하기 */
export const addDays = (d, n) => new Date(d.getTime() + n * 86400000)

/**
 * 민법 제160조 방식의 기간 만료일: 시작일로부터 n개월이 되는 날의 전날.
 * 해당 월에 같은 날짜가 없으면 그 달의 마지막 날로 만료한다. (예: 1월 31일 + 1개월 → 2월 말일)
 */
export function periodEnd(start, months) {
  const y = start.getUTCFullYear(), m = start.getUTCMonth() + months, d = start.getUTCDate()
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate()   // 대상 월의 마지막 날
  if (d > last) return new Date(Date.UTC(y, m, last))
  return addDays(new Date(Date.UTC(y, m, d)), -1)
}

/** 만 개월 수 (start부터 end까지 꽉 채운 개월) */
export function fullMonths(start, end) {
  let months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + (end.getUTCMonth() - start.getUTCMonth())
  if (end.getUTCDate() < start.getUTCDate()) months--
  return Math.max(0, months)
}
