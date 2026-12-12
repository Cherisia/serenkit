import ToolLayout from '@/components/color/ToolLayout'
import TailwindPalette from '@/components/color/TailwindPalette'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/color/tailwind-palette/',
  name: 'Tailwind 색상표',
  title: 'Tailwind 색상표 - 테일윈드 CSS 컬러 팔레트',
  description: 'Tailwind CSS 기본 색상을 모두 볼 수 있는 테일윈드 색상표입니다. slate부터 rose까지 50에서 950 단계의 색을 비교하고, 원하는 색의 클래스명이나 HEX 코드를 바로 복사할 수 있습니다.',
  intro: '테일윈드 CSS의 기본 색상을 한눈에 비교하고 클래스명이나 HEX 코드를 바로 복사할 수 있습니다.',
  keywords: ['Tailwind 색상표', '테일윈드 색상', '테일윈드 색상표', 'Tailwind color', 'Tailwind CSS 색상', 'Tailwind 컬러 팔레트', 'Tailwind HEX'],
  alternateName: ['테일윈드 색상표', 'Tailwind CSS Colors'],
  features: ['Tailwind 기본 색상 보기', '클래스명 복사', 'HEX 코드 복사'],
  category: 'DesignApplication',
  modified: '2026-12-12',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: 'Tailwind CSS 색상 클래스는 어떻게 사용하나요?', a: 'bg-emerald-500, text-teal-600 처럼 색상 이름과 숫자를 조합해 사용합니다. 숫자가 클수록 색상이 어두워집니다.' },
  { q: '클래스명 복사와 HEX 복사의 차이는?', a: '클래스명 복사는 emerald-500 같은 Tailwind 클래스명을, HEX 복사는 #10b981 같은 6자리 색상 코드를 클립보드에 저장합니다.' },
  { q: 'Tailwind v4에서도 동일한 색상을 사용하나요?', a: '네, 이 색상표는 Tailwind CSS v3/v4 모두에서 동일하게 사용할 수 있는 기본 팔레트를 제공합니다.' },
  { q: 'Tailwind 기본 색상은 몇 가지인가요?', a: 'slate, gray, zinc, neutral, stone, red, orange, amber, yellow, lime, green, emerald, teal, cyan, sky, blue, indigo, violet, purple, fuchsia, pink, rose 등 22가지 색상 계열이 있으며, 각 계열은 50~950 단계로 구성됩니다.' },
  { q: '숫자가 높을수록 어두워지는 이유는 무엇인가요?', a: 'Tailwind의 색상 스케일은 50(가장 밝음)부터 950(가장 어두움)까지 명도 기반으로 설계됐습니다. 배경에는 밝은 계열(50~200), 텍스트에는 어두운 계열(700~900)을 주로 사용합니다.' },
  { q: '커스텀 색상을 Tailwind에 추가하려면 어떻게 하나요?', a: 'tailwind.config.js의 theme.extend.colors에 색상 이름과 HEX 값을 추가하면 됩니다. Tailwind v4에서는 CSS 변수로 @theme 블록에 직접 정의할 수 있습니다.' },
  { q: 'Tailwind 색상 중 어떤 계열이 가장 많이 쓰이나요?', a: '실무에서는 slate(어두운 회색 계열), gray, blue, emerald, violet이 자주 쓰입니다. neutral과 stone은 따뜻한 느낌의 무채색이 필요할 때, sky와 cyan은 밝고 생동감 있는 파란색 계열이 필요할 때 활용됩니다.' },
  { q: '색 이름으로 원하는 계열만 볼 수 있나요?', a: '네. 검색창에 blue나 파랑처럼 영어 또는 한글 이름을 넣으면 그 계열만 보여줍니다. 검색어와 복사 방식은 주소에 남아 링크로 공유할 수 있습니다.' },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <ToolLayout title={seo.name} desc={seo.intro} toolKey="tailwind-palette" faqs={faqs}>
        <TailwindPalette />
      </ToolLayout>
    </>
  )
}
