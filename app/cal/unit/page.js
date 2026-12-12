import CalcLayout from '@/components/calculator/CalcLayout'
import UnitCalc from '@/components/calculator/UnitCalc'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/cal/unit/',
  name: '단위 변환기',
  title: '단위 변환기 - 길이 변환·온도 변환·인치 환산',
  description: '길이, 무게, 온도, 넓이 등 단위를 한 번에 바꿔주는 단위 변환기입니다. 인치와 센티미터(cm), 파운드와 킬로그램, 섭씨와 화씨, 갤런과 리터를 값만 넣어 바로 환산할 수 있습니다.',
  intro: '길이와 무게, 온도, 넓이 등 단위를 값만 넣어 한 번에 환산할 수 있습니다.',
  keywords: ['단위 변환', '단위 변환기', '단위 환산', '길이 변환', '온도 변환', '인치 cm 변환', '파운드 kg 변환'],
  alternateName: ['단위 환산기', '길이 변환기', '온도 변환기'],
  features: ['길이 변환', '무게 변환', '넓이·부피 변환', '온도 변환', '속도·데이터 단위 변환', '자주 쓰는 변환 빠른 선택'],
  category: 'UtilitiesApplication',
  modified: '2026-12-12',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: '1인치는 몇 cm인가요?', a: '1인치(inch)는 정확히 2.54cm입니다. 반대로 1cm는 약 0.394인치입니다. 예를 들어 6인치는 15.24cm, 12인치(1피트)는 30.48cm입니다.' },
  { q: '1평은 몇 m²인가요?', a: '1평은 약 3.30579m²입니다. 반대로 1m²는 약 0.3025평입니다. 33평 아파트는 약 109m², 84m² 아파트는 약 25.4평에 해당합니다.' },
  { q: '섭씨(°C)와 화씨(°F)는 어떻게 변환하나요?', a: '°F = °C × 1.8 + 32 공식을 사용합니다. 예를 들어 체온 36.5°C는 97.7°F, 물 끓는점 100°C는 212°F, 체감온도 0°C는 32°F입니다.' },
  { q: '1kg은 몇 파운드(lb)인가요?', a: '1kg은 약 2.2046파운드(lb)입니다. 미국 등 파운드를 사용하는 나라에서 체중을 말할 때 자주 필요한 변환입니다. 반대로 1lb는 약 453.6g입니다.' },
  { q: '1갤런은 몇 리터인가요?', a: '미국식 1갤런(US gallon)은 약 3.785리터입니다. 주유소에서 갤런 단위로 표시될 때 유용합니다. 1리터는 약 0.264갤런입니다.' },
  { q: '1GB는 몇 MB인가요?', a: '1GB = 1,024MB = 1,048,576KB = 1,073,741,824byte입니다. 이 계산기는 이진수(2진법) 기준(1KB=1024byte)을 사용합니다.' },
  { q: '속도 km/h와 m/s는 어떻게 변환하나요?', a: '1km/h = 1000m ÷ 3600s = 약 0.2778m/s입니다. 반대로 1m/s = 3.6km/h입니다. 예를 들어 고속도로 제한속도 100km/h는 약 27.8m/s, 사람 걷는 속도 1.4m/s는 약 5km/h입니다.' },
  { q: '1마일은 몇 km인가요?', a: '1마일(mile)은 정확히 1.60934km입니다. 미국·영국 도로 표지판은 마일 단위를 사용하므로, 해외 여행 시 유용합니다. 반대로 1km는 약 0.6214마일입니다. 마라톤 풀코스 42.195km는 약 26.2마일입니다.' },
  { q: '1온스는 몇 그램인가요?', a: '무게 단위 1온스(oz)는 약 28.35g입니다. 음료에 쓰는 액량 온스(fl oz)는 부피 단위로 미국 기준 약 29.57mL이므로, 커피나 화장품 용량은 부피 변환에서 액량 온스를 골라 바꾸면 됩니다.' },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <UnitCalc />
      </CalcLayout>
    </>
  )
}
