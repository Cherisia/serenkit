import ToolLayout from '@/components/color/ToolLayout'
import GradientGenerator from '@/components/color/GradientGenerator'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/color/gradient-generator/',
  name: 'CSS 그라데이션 생성기',
  title: '그라데이션 만들기 - CSS 그라디언트 생성기',
  description: '색과 방향만 골라 배경 그라데이션을 만드는 CSS 그라디언트 생성기입니다. 선형, 방사형, 원뿔형을 미리 보면서 색을 조합하고, CSS 코드와 Tailwind 클래스를 바로 복사할 수 있습니다.',
  intro: '색과 방향을 고르면 CSS 그라데이션을 미리 보고 코드를 바로 복사할 수 있습니다.',
  keywords: ['그라데이션', '그라데이션 만들기', 'CSS 그라데이션', '그라디언트 생성기', '그라데이션 생성', 'CSS 그라데이션 코드', '그라데이션 배경'],
  alternateName: ['그라디언트 생성기', '그라데이션 만들기'],
  features: ['선형·방사형·원뿔형 그라데이션', '최대 5개 색 조합', 'CSS 코드 복사', 'Tailwind 클래스 복사', '그라데이션 링크 공유'],
  category: 'DesignApplication',
  modified: '2026-12-12',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: '선형·방사형·원뿔형 그라디언트 차이는?', a: '선형(linear)은 직선 방향으로 색상이 변하고, 방사형(radial)은 원 중심에서 바깥쪽으로 변하며, 원뿔형(conic)은 원을 따라 회전하며 색상이 변합니다.' },
  { q: '색상 포인트를 몇 개까지 추가할 수 있나요?', a: '최대 5개까지 색상 포인트를 추가할 수 있습니다. 각 포인트의 색상을 색상 선택기 또는 HEX 코드로 지정할 수 있습니다.' },
  { q: '생성된 CSS를 어떻게 사용하나요?', a: '복사 버튼을 눌러 CSS 코드를 복사한 후 CSS 파일의 background 또는 background-image 속성에 붙여넣으면 됩니다.' },
  { q: 'Tailwind CSS에서 그라디언트를 사용하는 방법은?', a: 'Tailwind에서는 bg-gradient-to-r from-blue-500 to-emerald-500 처럼 방향(to-r/to-br 등)과 from/via/to 색상 클래스를 조합합니다. 이 도구에서 생성된 Tailwind 클래스를 복사해 바로 적용할 수 있습니다.' },
  { q: '텍스트에 그라디언트를 적용하려면 어떻게 하나요?', a: 'CSS에서 텍스트 그라디언트는 background: linear-gradient(...)를 설정한 후 -webkit-background-clip: text와 -webkit-text-fill-color: transparent를 함께 적용합니다. Tailwind에서는 bg-clip-text text-transparent 클래스를 사용합니다.' },
  { q: '원뿔형(conic) 그라디언트는 어디에 활용하나요?', a: '원뿔형 그라디언트는 파이 차트, 색상환, 레이더 차트 배경, 로딩 스피너 등에 활용됩니다. CSS conic-gradient()로 생성하며, 현대 브라우저(Chrome 69+, Firefox 83+, Safari 12.1+)에서 모두 지원합니다.' },
  { q: '그라디언트 방향을 각도로 설정할 수 있나요?', a: '네, 선형 그라디언트의 방향은 0deg(아래→위), 90deg(왼쪽→오른쪽), 135deg(왼쪽 위→오른쪽 아래) 등 각도로 설정할 수 있습니다. to right, to bottom right 같은 키워드로도 표현 가능합니다.' },
  { q: '만든 그라데이션을 다른 사람에게 보낼 수 있나요?', a: '네. 종류, 방향, 색을 바꾸면 주소창의 링크에 설정이 함께 담깁니다. 그 링크를 보내면 받은 사람도 같은 그라데이션과 CSS 코드를 바로 볼 수 있습니다.' },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <ToolLayout title={seo.name} desc={seo.intro} toolKey="gradient-generator" faqs={faqs}>
        <GradientGenerator />
      </ToolLayout>
    </>
  )
}
