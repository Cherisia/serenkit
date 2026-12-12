/**
 * 날짜 문자열 유틸 (한국 시간 기준)
 * toISOString()은 UTC라서 한국 시간 0~9시에 하루 전 날짜가 나온다. 날짜 문자열은 반드시 이 함수로 만든다.
 */
const pad = (n) => String(n).padStart(2, '0')

/** Date → 'YYYY-MM-DD' (브라우저 현지 날짜) */
export function toStr(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/** 오늘 'YYYY-MM-DD' */
export function todayStr() {
  return toStr(new Date())
}

/** 'YYYY-MM-DD' → 현지 0시 Date (new Date(str)는 UTC 0시로 읽는다) */
export function parseYmd(s) {
  const [y, m, d] = String(s).split('-').map(Number)
  return new Date(y, m - 1, d)
}
