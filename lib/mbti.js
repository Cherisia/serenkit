// MBTI 유형과 궁합 점수. MBTI 궁합 계산기와 유형별 궁합 페이지가 함께 쓴다.
export const TYPES = [
  { code: 'INTJ', emoji: '🦅', name: '전략가',     group: 'NT' },
  { code: 'INTP', emoji: '🧩', name: '논리술사',   group: 'NT' },
  { code: 'ENTJ', emoji: '👑', name: '통솔자',     group: 'NT' },
  { code: 'ENTP', emoji: '🔥', name: '변론가',     group: 'NT' },
  { code: 'INFJ', emoji: '🔮', name: '옹호자',     group: 'NF' },
  { code: 'INFP', emoji: '🌸', name: '중재자',     group: 'NF' },
  { code: 'ENFJ', emoji: '☀️', name: '선도자',     group: 'NF' },
  { code: 'ENFP', emoji: '🌈', name: '활동가',     group: 'NF' },
  { code: 'ISTJ', emoji: '📋', name: '현실주의자', group: 'SJ' },
  { code: 'ISFJ', emoji: '🛡️', name: '수호자',     group: 'SJ' },
  { code: 'ESTJ', emoji: '💼', name: '경영자',     group: 'SJ' },
  { code: 'ESFJ', emoji: '🤗', name: '집정관',     group: 'SJ' },
  { code: 'ISTP', emoji: '🔧', name: '장인',       group: 'SP' },
  { code: 'ISFP', emoji: '🎨', name: '모험가',     group: 'SP' },
  { code: 'ESTP', emoji: '⚡', name: '사업가',     group: 'SP' },
  { code: 'ESFP', emoji: '🎉', name: '연예인',     group: 'SP' },
]


export function calcCompat(codeA, codeB) {
  const a = { ei: codeA[0], ns: codeA[1], tf: codeA[2], jp: codeA[3] }
  const b = { ei: codeB[0], ns: codeB[1], tf: codeB[2], jp: codeB[3] }

  const sameType = codeA === codeB
  const sameEI   = a.ei === b.ei
  const sameNS   = a.ns === b.ns
  const sameTF   = a.tf === b.tf
  const sameJP   = a.jp === b.jp
  const isGolden = sameNS && !sameEI && !sameTF && !sameJP

  let score
  if (sameType) {
    score = 72
  } else {
    score = 50
    score += sameNS  ? 20 : -15
    score += !sameEI ? 12 : 0
    score += !sameTF ? 8  : 0
    score += sameJP  ? 5  : 0
    score += isGolden ? 15 : 0
    score = Math.max(35, Math.min(98, score))
  }

  let tier, tierEmoji, grad, mainDesc
  if (sameType) {
    tier = '거울 같은 사이';  tierEmoji = '🪞'
    grad = 'from-violet-400 to-purple-500'
    mainDesc = '나랑 똑같은 사람! 서로를 누구보다 잘 이해하지만 같은 단점이 충돌하기도 해요. 진정한 의미의 "나를 아는 친구" 같은 관계예요. 🪞'
  } else if (score >= 90) {
    tier = '황금비율 소울메이트'; tierEmoji = '💘'
    grad = 'from-pink-400 to-rose-500'
    mainDesc = '찾기 어려운 찐 황금비율이에요 ✨ 서로의 빈칸을 딱 채워주는 조합. 처음엔 달라 보여도 함께할수록 "이 사람이다" 싶을 거예요. 우주가 연결해준 사이 🌌'
  } else if (score >= 80) {
    tier = '찰떡궁합'; tierEmoji = '💖'
    grad = 'from-violet-400 to-purple-500'
    mainDesc = '케미 폭발하는 조합이에요 💥 비슷한 듯 다르고, 다른 듯 비슷한 매력적인 관계. 함께 있으면 자연스럽게 편안해져요. 오래 볼수록 더 좋아지는 사이예요.'
  } else if (score >= 70) {
    tier = '잘 맞는 편'; tierEmoji = '💛'
    grad = 'from-amber-400 to-orange-400'
    mainDesc = '나쁘지 않아요, 꽤 잘 맞아요! 서로 이해하는 부분도 많고 다름을 통해 함께 성장할 수 있는 관계예요. 서로의 다른 점이 오히려 매력이 될 수 있어요 ✨'
  } else if (score >= 60) {
    tier = '무난한 사이'; tierEmoji = '🤝'
    grad = 'from-sky-400 to-blue-500'
    mainDesc = '특별히 잘 맞는 것도, 크게 부딪히는 것도 없는 무난한 사이예요. 서로 노력하면 충분히 좋은 관계가 될 수 있어요. 첫인상보다 시간이 쌓일수록 나아져요.'
  } else if (score >= 50) {
    tier = '성장하는 관계'; tierEmoji = '🌱'
    grad = 'from-emerald-400 to-teal-500'
    mainDesc = '처음엔 서로 낯설게 느껴질 수 있어요. 하지만 다르기 때문에 서로에게서 배울 점이 많은 관계예요. 시간이 지날수록 서로를 이해하게 될 거예요 🌱'
  } else {
    tier = '도전적 관계'; tierEmoji = '⚡'
    grad = 'from-stone-500 to-stone-600'
    mainDesc = '솔직히 쉽지 않은 조합이에요 😅 하지만 세상에 안 되는 궁합은 없어요! 서로를 이해하려는 진심 어린 노력이 무엇보다 중요해요. 노력한 만큼 특별한 관계가 돼요.'
  }

  const dims = [
    {
      label: 'E · I',
      icon: sameEI ? (a.ei === 'E' ? '🗣️' : '🤫') : '⚖️',
      result: sameEI ? (a.ei === 'E' ? '외향 + 외향' : '내향 + 내향') : '외향 + 내향',
      desc: sameEI
        ? (a.ei === 'E' ? '어딜 가든 둘이 파티예요 🎉' : '조용한 둘만의 공간이 최고 🏡')
        : '사교적인 면과 신중한 면의 밸런스 ✨',
      good: !sameEI,
    },
    {
      label: 'N · S',
      icon: sameNS ? (a.ns === 'N' ? '💭' : '🌿') : '🌍',
      result: sameNS ? (a.ns === 'N' ? '직관 + 직관' : '현실 + 현실') : '직관 + 현실',
      desc: sameNS
        ? (a.ns === 'N' ? '아이디어 폭발, 끝없는 대화 🚀' : '안정적이고 현실적인 관계 🌱')
        : '이상 vs 현실, 관점 차이가 있어요 😮',
      good: sameNS,
    },
    {
      label: 'T · F',
      icon: sameTF ? (a.tf === 'T' ? '📊' : '💝') : '💫',
      result: sameTF ? (a.tf === 'T' ? '사고 + 사고' : '감정 + 감정') : '사고 + 감정',
      desc: sameTF
        ? (a.tf === 'T' ? '논리로 대화해요. 솔직 그 자체 📝' : '감정 공감 만렙 😭')
        : '논리와 감성의 황금 밸런스 💫',
      good: !sameTF,
    },
    {
      label: 'J · P',
      icon: sameJP ? (a.jp === 'J' ? '📅' : '🎲') : '🎯',
      result: sameJP ? (a.jp === 'J' ? '계획 + 계획' : '즉흥 + 즉흥') : '계획 + 즉흥',
      desc: sameJP
        ? (a.jp === 'J' ? '함께 세운 계획은 무조건 실행 ✅' : '자유로운 두 사람, 어디로 튈지 몰라 🌊')
        : '한 명은 계획, 한 명은 즉흥. 조율 필요 🔄',
      good: sameJP,
    },
  ]

  return { score, tier, tierEmoji, grad, mainDesc, dims, isGolden, sameType }
}
