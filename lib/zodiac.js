// 띠·별자리 데이터와 계산. 띠 계산기와 띠별 나이 페이지가 함께 쓴다.
export const ZODIACS = [
  { year: 0, name: '원숭이', emoji: '🐒', element: '금', compat: ['쥐', '용'] },
  { year: 1, name: '닭',     emoji: '🐓', element: '금', compat: ['소', '뱀'] },
  { year: 2, name: '개',     emoji: '🐕', element: '토', compat: ['호랑이', '말'] },
  { year: 3, name: '돼지',   emoji: '🐖', element: '수', compat: ['토끼', '양'] },
  { year: 4, name: '쥐',     emoji: '🐭', element: '수', compat: ['용', '원숭이'] },
  { year: 5, name: '소',     emoji: '🐮', element: '토', compat: ['뱀', '닭'] },
  { year: 6, name: '호랑이', emoji: '🐯', element: '목', compat: ['말', '개'] },
  { year: 7, name: '토끼',   emoji: '🐰', element: '목', compat: ['양', '돼지'] },
  { year: 8, name: '용',     emoji: '🐲', element: '토', compat: ['쥐', '원숭이'] },
  { year: 9, name: '뱀',     emoji: '🐍', element: '화', compat: ['소', '닭'] },
  { year: 10, name: '말',    emoji: '🐴', element: '화', compat: ['호랑이', '개'] },
  { year: 11, name: '양',    emoji: '🐑', element: '토', compat: ['토끼', '돼지'] },
]

// 서양 별자리
export const STAR_SIGNS = [
  { name: '염소자리', emoji: '♑', en: 'Capricorn', start: [1,1],  end: [1,19],  trait: '책임감 있고 야망이 넘쳐요' },
  { name: '물병자리', emoji: '♒', en: 'Aquarius',  start: [1,20], end: [2,18],  trait: '독립적이고 창의적이에요' },
  { name: '물고기자리',emoji:'♓', en: 'Pisces',    start: [2,19], end: [3,20],  trait: '감수성이 풍부하고 공감 능력이 뛰어나요' },
  { name: '양자리',   emoji: '♈', en: 'Aries',     start: [3,21], end: [4,19],  trait: '열정적이고 리더십이 강해요' },
  { name: '황소자리', emoji: '♉', en: 'Taurus',    start: [4,20], end: [5,20],  trait: '안정적이고 신뢰할 수 있어요' },
  { name: '쌍둥이자리',emoji:'♊', en: 'Gemini',    start: [5,21], end: [6,21],  trait: '호기심이 많고 재치 있어요' },
  { name: '게자리',   emoji: '♋', en: 'Cancer',    start: [6,22], end: [7,22],  trait: '세심하고 가족을 소중히 여겨요' },
  { name: '사자자리', emoji: '♌', en: 'Leo',       start: [7,23], end: [8,22],  trait: '자신감 넘치고 카리스마 있어요' },
  { name: '처녀자리', emoji: '♍', en: 'Virgo',     start: [8,23], end: [9,22],  trait: '꼼꼼하고 분석적이에요' },
  { name: '천칭자리', emoji: '♎', en: 'Libra',     start: [9,23], end: [10,23], trait: '균형을 추구하고 외교적이에요' },
  { name: '전갈자리', emoji: '♏', en: 'Scorpio',   start: [10,24],end: [11,22], trait: '강렬하고 직관력이 뛰어나요' },
  { name: '사수자리', emoji: '♐', en: 'Sagittarius',start:[11,23],end: [12,21], trait: '자유롭고 모험을 즐겨요' },
  { name: '염소자리', emoji: '♑', en: 'Capricorn', start: [12,22],end: [12,31], trait: '책임감 있고 야망이 넘쳐요' },
]

// 음력 기반 띠 계산 (양력 기준, 음력 설날 이전 출생은 전년도 띠)
// 간략화: 2월 4일(입춘) 기준으로 구분
export function getZodiac(birthDate) {
  const d = new Date(birthDate)
  let year = d.getFullYear()
  // 1월~2월 3일 출생은 전년도 띠로 계산 (입춘 기준)
  if (d.getMonth() === 0 || (d.getMonth() === 1 && d.getDate() < 4)) year--
  const idx = ((year - 2004) % 12 + 12) % 12  // 2004년 = 원숭이
  return { ...ZODIACS[idx], year }
}

export function getStarSign(birthDate) {
  const d = new Date(birthDate)
  const m = d.getMonth() + 1
  const day = d.getDate()
  return STAR_SIGNS.find(s => {
    const [sm, sd] = s.start
    const [em, ed] = s.end
    return (m === sm && day >= sd) || (m === em && day <= ed)
  }) || STAR_SIGNS[0]
}

// ===== 간지(60갑자)와 띠별 페이지 =====
const STEMS = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계']
const BRANCHES = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해']
// 천간 색: 갑을 푸른, 병정 붉은, 무기 황금, 경신 흰, 임계 검은
const STEM_COLORS = ['푸른', '푸른', '붉은', '붉은', '황금', '황금', '흰', '흰', '검은', '검은']

/** 해당 연도(음력 설 이후 기준)의 간지와 띠. 예: 1990 → { ganji: '경오년', color: '흰', animal: '말' } */
export function yearGanji(year) {
  const s = ((year - 4) % 10 + 10) % 10, b = ((year - 4) % 12 + 12) % 12
  const z = ZODIACS[((year - 2004) % 12 + 12) % 12]
  return { ganji: `${STEMS[s]}${BRANCHES[b]}년`, color: STEM_COLORS[s], animal: z.name, emoji: z.emoji, compat: z.compat }
}

// 띠별 페이지 주소 (/cal/zodiac/horse/)
export const ZODIAC_SLUGS = {
  rat: '쥐', ox: '소', tiger: '호랑이', rabbit: '토끼', dragon: '용', snake: '뱀',
  horse: '말', sheep: '양', monkey: '원숭이', rooster: '닭', dog: '개', pig: '돼지',
}
export const zodiacPath = (slug) => `/cal/zodiac/${slug}/`
export const zodiacSlugOf = (name) => Object.keys(ZODIAC_SLUGS).find(k => ZODIAC_SLUGS[k] === name)
