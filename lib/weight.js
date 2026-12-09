// 적정 체중·BMI 계산. 적정 체중 계산기와 키별 적정 체중 페이지가 함께 쓴다.
export function calcWeight(height, weight, gender) {
  const h = Number(height)
  const w = Number(weight)
  const hm = h / 100 // cm → m

  // BMI
  const bmi = w / (hm * hm)

  // 표준 체중 (Broca 변형법)
  const standard = gender === 'male'
    ? (h - 100) * 0.9
    : (h - 100) * 0.85

  // 적정 체중 범위 (BMI 18.5 ~ 22.9)
  const minWeight = 18.5 * hm * hm
  const maxWeight = 22.9 * hm * hm

  // BMI 판정
  let category, color, bgColor, borderColor
  if (bmi < 18.5) {
    category = '저체중'; color = 'text-sky-500'; bgColor = 'bg-sky-50'; borderColor = 'border-sky-200'
  } else if (bmi < 23) {
    category = '정상'; color = 'text-emerald-500'; bgColor = 'bg-emerald-50'; borderColor = 'border-emerald-200'
  } else if (bmi < 25) {
    category = '과체중'; color = 'text-yellow-500'; bgColor = 'bg-yellow-50'; borderColor = 'border-yellow-200'
  } else if (bmi < 30) {
    category = '비만 1단계'; color = 'text-orange-500'; bgColor = 'bg-orange-50'; borderColor = 'border-orange-200'
  } else if (bmi < 35) {
    category = '비만 2단계'; color = 'text-red-500'; bgColor = 'bg-red-50'; borderColor = 'border-red-200'
  } else {
    category = '고도비만'; color = 'text-rose-600'; bgColor = 'bg-rose-50'; borderColor = 'border-rose-200'
  }

  // 현재 체중과 표준 체중 차이
  const diff = w - standard
  const diffText = diff > 0
    ? `표준 체중보다 ${diff.toFixed(1)}kg 많아요`
    : diff < 0
    ? `표준 체중보다 ${Math.abs(diff).toFixed(1)}kg 적어요`
    : '표준 체중과 같아요'

  // BMI 게이지 위치 (0~40 범위에서 백분율)
  const gaugeMax = 40
  const bmiPos = Math.min((bmi / gaugeMax) * 100, 100)

  return { bmi, category, color, bgColor, borderColor, standard, minWeight, maxWeight, diff, diffText, bmiPos }
}

// ===== 키별 적정 체중 페이지 (/cal/weight/[키]/) =====
export const HEIGHTS = Array.from({ length: 61 }, (_, i) => 140 + i)   // 140~200cm
export const weightPath = (h) => `/cal/weight/${h}/`
