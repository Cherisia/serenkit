// 평수 변환 공용 값. 평수 계산기와 평수별·면적별 페이지가 함께 쓴다.
export const SQM_PER_PYEONG = 400 / 121   // 1평 = 400/121㎡ ≈ 3.3058㎡
export const toSqm = (p) => p * SQM_PER_PYEONG
export const toPyeong = (m) => m / SQM_PER_PYEONG
export const round2 = (n) => Math.round(n * 100) / 100

// 평 → ㎡ 페이지 (/cal/pyeong/25/)
export const PYEONG_VALUES = [...Array.from({ length: 60 }, (_, i) => i + 1), 70, 80, 90, 100]
// ㎡ → 평 페이지 (/cal/pyeong/m2-84/) — 아파트·오피스텔 분양에서 자주 쓰는 전용면적
export const SQM_VALUES = [20, 25, 30, 33, 39, 40, 46, 49, 51, 59, 60, 66, 74, 76, 84, 85, 99, 101, 114, 120, 135, 150]
export const pyeongPath = (p) => `/cal/pyeong/${p}/`
export const sqmPath = (m) => `/cal/pyeong/m2-${m}/`

// 아파트 전용면적별 흔한 평형 (공급면적 기준 표기, 단지마다 다름)
export const APT_TYPES = [
  { sqm: 39, type: '15~17평형' },
  { sqm: 49, type: '19~21평형' },
  { sqm: 59, type: '24~25평형' },
  { sqm: 74, type: '29~30평형' },
  { sqm: 84, type: '33~34평형' },
  { sqm: 101, type: '38~40평형' },
  { sqm: 114, type: '43~45평형' },
  { sqm: 135, type: '50~52평형' },
]
