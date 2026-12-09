import CalcLayout from '@/components/calculator/CalcLayout'
import PyeongCalc from '@/components/calculator/PyeongCalc'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'
import { QuickLinks } from '@/components/calculator/DetailParts'
import { pyeongPath, SQM_VALUES, sqmPath } from '@/lib/pyeong'

const seo = {
  path: '/cal/pyeong/',
  name: '평수 계산기',
  title: '평수 계산기·평 계산기 - 제곱미터(㎡) 평 환산',
  description: '제곱미터(㎡)를 평으로, 평을 제곱미터로 바꿔주는 평수 계산기입니다. 1평 3.3058㎡ 기준으로 아파트 전용면적이 몇 평인지 환산하고, 자주 쓰는 평형은 참고표로 확인할 수 있습니다.',
  intro: '제곱미터(㎡)나 평 중 하나만 넣으면 아파트와 땅의 평수를 바로 환산할 수 있습니다.',
  keywords: ['평수 계산기', '평 계산기', '평수 계산', '제곱미터 평', '평수 환산', '아파트 평수 계산기', '전용면적 평수'],
  alternateName: ['평 계산기', '제곱미터 평 환산기'],
  features: ['제곱미터를 평으로 환산', '평을 제곱미터로 환산', '아파트 평수 참고표'],
  category: 'UtilitiesApplication',
  modified: '2026-12-10',
}

export const metadata = pageMetadata(seo)

const faqs = [
  {
    q: '1평은 몇 m²인가요?',
    a: '1평은 약 3.3058m²(정확히는 400/121m²)입니다. 반대로 1m²는 약 0.3025평입니다.',
  },
  {
    q: '아파트 34평은 몇 m²인가요?',
    a: '34평은 약 112.4m²입니다. 한국에서 가장 인기 있는 평형으로, 거실·방 3개·화장실 2개 구성이 일반적입니다.',
  },
  {
    q: '공급면적과 전용면적의 차이는 무엇인가요?',
    a: '공급면적은 전용면적(실제 생활 공간)에 계단·복도 등 공용면적을 합산한 넓이입니다. 아파트 광고에 표기되는 "○○평"은 대부분 공급면적 기준이며, 실제 생활 공간인 전용면적은 공급면적보다 약 20~25% 작습니다.',
  },
  {
    q: '국민 평수는 몇 평인가요?',
    a: '흔히 25평(전용 59m²) 또는 32~34평(전용 84m²)을 국민 평수라고 부릅니다. 전용 84m²는 4인 가족이 살기에 적합한 크기로 가장 많이 공급되는 평형입니다.',
  },
  {
    q: '오피스텔 평수는 아파트와 같은 기준인가요?',
    a: '오피스텔은 전용면적과 공급면적 차이가 아파트보다 큽니다. 동일한 면적(m²)이라도 오피스텔은 공용면적 비율이 높아 실제 생활 공간이 더 좁게 느껴질 수 있어요.',
  },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <PyeongCalc />
        <QuickLinks title="평수별 제곱미터 바로 보기" cols={4} links={[10, 15, 20, 24, 25, 30, 32, 33, 34, 40, 45, 50].map(p => ({ href: pyeongPath(p), label: `${p}평` }))} />
        <QuickLinks title="제곱미터별 평수 바로 보기" cols={4} links={SQM_VALUES.filter(m => [33, 39, 49, 59, 74, 84, 101, 114].includes(m)).map(m => ({ href: sqmPath(m), label: `${m}㎡` }))} />
      </CalcLayout>
    </>
  )
}
