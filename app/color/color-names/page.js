import ToolLayout from '@/components/color/ToolLayout'
import ColorNames from '@/components/color/ColorNames'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/color/color-names/',
  name: '색상 코드표·색상 이름 찾기',
  title: '색상 코드표·색상표 - HEX 코드로 색상 이름 찾기',
  description: '영어 색상 이름과 HEX 코드를 한눈에 보는 색상 코드표입니다. HEX 코드를 넣으면 가장 가까운 CSS 색상 이름과 Tailwind 색상을 찾아주고, 색상표에서 이름으로 검색할 수 있습니다.',
  intro: '색상표에서 HEX 코드와 영어 이름을 찾고, 코드를 넣어 가장 가까운 색상 이름을 확인할 수 있습니다.',
  keywords: ['색상표', '색상 코드표', '색상 코드', '컬러 코드', '색상 이름', 'HEX 코드', 'CSS 색상 이름'],
  alternateName: ['색상표', '컬러 코드표', 'CSS 색상 이름'],
  features: ['CSS 색상 이름과 HEX 코드 목록', 'HEX 코드로 색상 이름 찾기', '색상 이름 검색', '결과 링크 공유'],
  category: 'DesignApplication',
  modified: '2026-12-12',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: 'CSS 색상 이름이란?', a: 'CSS에서 색상을 HEX나 RGB 대신 영어 이름으로 표현할 수 있습니다. red, blue, tomato, cornflowerblue 등 140가지 표준 색상 이름이 있습니다.' },
  { q: '완전히 일치하지 않아도 되나요?', a: '네, 입력한 HEX 코드와 가장 가까운(RGB 색상 거리가 최소인) 이름을 찾아드립니다. 정확히 일치하면 "완전 일치" 뱃지가 표시됩니다.' },
  { q: '어떤 색상 이름이 많이 쓰이나요?', a: '개발에서는 white, black, transparent가 자주 쓰이고, 디자인에서는 tomato, coral, steelblue, goldenrod 같은 이름도 많이 활용됩니다.' },
  { q: 'CSS 색상 이름을 HEX 대신 사용하면 어떤 장점이 있나요?', a: 'CSS 색상 이름은 가독성이 높아 코드 리뷰 시 의도를 바로 파악할 수 있습니다. 다만 정확한 색상 제어가 어려워 디자인 시스템이나 정밀한 브랜드 색상에는 HEX를 사용하는 것이 일반적입니다.' },
  { q: 'transparent는 CSS 색상 이름인가요?', a: '네, transparent는 rgba(0,0,0,0)과 동일한 완전 투명 색상으로 CSS 표준 색상 이름입니다. 배경 제거, 호버 효과 전환 등에 자주 사용됩니다.' },
  { q: 'CSS 색상 이름과 Tailwind 색상 이름은 어떻게 다른가요?', a: 'CSS 표준 색상 이름(red, tomato, steelblue 등)은 W3C에서 정의한 140가지 고정 이름입니다. Tailwind 색상 이름(red-500, sky-400 등)은 Tailwind CSS 프레임워크 전용으로, 명도 단계별로 체계화된 팔레트입니다.' },
  { q: '색상 이름을 검색할 때 HEX 코드 형식은 어떻게 입력하나요?', a: '# 기호 포함(#ff6347) 또는 제외(ff6347) 모두 입력 가능합니다. 3자리 단축형(#f63)도 지원합니다.' },
  { q: 'CSS 색상 이름은 대소문자를 구분하나요?', a: '구분하지 않습니다. CSS에서 color: Red와 color: red는 같은 색으로 처리되지만, 코드를 읽기 쉽게 소문자로 쓰는 것이 일반적입니다.' },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <ToolLayout title={seo.name} desc={seo.intro} toolKey="color-names" faqs={faqs}>
        <ColorNames />
      </ToolLayout>
    </>
  )
}
