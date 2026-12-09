// 출생연도별 나이 페이지 (/cal/age/[출생연도]/) 공용 값. 매년 1월에 BASE_YEAR를 올리고 페이지 modified·sitemap lastmod를 함께 갱신한다.
export const BASE_YEAR = 2026
export const BIRTH_YEARS = Array.from({ length: 86 }, (_, i) => 1940 + i)   // 1940~2025
export const agePath = (y) => `/cal/age/${y}/`

/** 국민연금 노령연금 수급 개시 나이 (출생연도별, 국민연금법 부칙) */
export function pensionAge(y) {
  if (y <= 1952) return 60
  if (y <= 1956) return 61
  if (y <= 1960) return 62
  if (y <= 1964) return 63
  if (y <= 1968) return 64
  return 65
}

const GRADES = ['초등학교 1학년', '초등학교 2학년', '초등학교 3학년', '초등학교 4학년', '초등학교 5학년', '초등학교 6학년',
  '중학교 1학년', '중학교 2학년', '중학교 3학년', '고등학교 1학년', '고등학교 2학년', '고등학교 3학년']

/** 기준 연도의 학년 (3월 입학, 1~12월생 같은 학년 기준). 해당 없으면 null */
export function schoolGrade(birthYear, year = BASE_YEAR) {
  const i = year - birthYear - 7
  return i >= 0 && i < GRADES.length ? GRADES[i] : null
}
