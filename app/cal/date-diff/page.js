import CalcLayout from '@/components/calculator/CalcLayout'
import DateDiffCalc from '@/components/calculator/DateDiffCalc'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/cal/date-diff/',
  name: '날짜 계산기',
  title: '날짜 계산기 - 일수·개월수·기간 계산',
  description: '두 날짜 사이가 며칠인지 알려주는 날짜 계산기입니다. 시작일과 종료일을 고르면 일수와 주, 개월수, 년 단위로 기간을 계산하므로 근속 기간이나 계약 기간을 확인할 때 쓸 수 있습니다.',
  intro: '시작일과 종료일을 고르면 두 날짜 사이의 일수와 개월수, 전체 기간을 바로 계산할 수 있습니다.',
  keywords: ['날짜 계산기', '날짜 계산', '일수 계산기', '개월수 계산기', '기간 계산기', '날짜 차이 계산기', '근속기간 계산기'],
  alternateName: ['일수 계산기', '개월수 계산기', '기간 계산기'],
  features: ['두 날짜 사이 일수 계산', '주 단위 환산', '년·월·일 단위 기간 계산', '종료일 포함 여부 선택'],
  category: 'UtilitiesApplication',
  modified: '2026-12-09',
}

export const metadata = pageMetadata(seo)

const faqs = [
  {
    q: '오늘까지 경과 일수를 빠르게 확인하려면?',
    a: '시작일에 기준 날짜를 입력하고, 종료일 옆의 "오늘로 설정" 버튼을 누르면 오늘까지의 경과 일수를 즉시 계산할 수 있어요. 입사일, 시작일, 계약 시작일 등 기준이 되는 날짜만 알면 바로 사용 가능합니다.',
  },
  {
    q: '종료일 포함 옵션은 어떤 차이가 있나요?',
    a: '종료일 포함을 체크하면 시작일과 종료일 당일 모두를 포함해서 계산합니다. 예를 들어 1월 1일~1월 3일의 경우 미포함 시 2일, 포함 시 3일로 계산됩니다. 숙박 일수나 행사 기간 계산 시 포함 옵션을 사용하세요.',
  },
  {
    q: '근속 기간 계산에 활용할 수 있나요?',
    a: '시작일에 입사일을, 종료일에 오늘 날짜(또는 퇴직일)를 입력하면 정확한 근속 기간이 계산됩니다. 퇴직금·퇴직연금 산정 기준인 재직일수를 확인할 때 활용하세요.',
  },
  {
    q: '계약 만료일까지 몇 일 남았는지 계산할 수 있나요?',
    a: '시작일에 오늘 날짜를, 종료일에 계약 만료일을 입력하면 남은 기간을 정확하게 계산할 수 있습니다.',
  },
  {
    q: '년/월/일 단위 분리는 어떻게 계산되나요?',
    a: '총 일수를 기준으로 년·월·일을 자연스럽게 분리합니다. 예를 들어 400일이면 1년 1개월 4일 형태로 표시됩니다.',
  },
  {
    q: '시작일이 종료일보다 늦어도 계산이 되나요?',
    a: '네, 시작일이 종료일보다 나중이어도 자동으로 절댓값으로 계산하여 기간을 표시해요.',
  },
  {
    q: '임신 주수 계산에도 사용할 수 있나요?',
    a: '마지막 생리 시작일을 시작일로, 오늘 날짜를 종료일로 입력한 뒤 표시된 일수를 7로 나누면 임신 주수를 구할 수 있어요. 정확한 임신 주수와 출산 예정일은 산부인과 초음파 검사로 확인하세요.',
  },
  {
    q: '두 날짜의 시간 단위 차이도 알 수 있나요?',
    a: '이 계산기는 일수(day) 단위로 계산합니다. 총 일수 × 24를 하면 시간, × 1,440을 하면 분 단위로 환산할 수 있어요.',
  },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <DateDiffCalc />
      </CalcLayout>
    </>
  )
}
