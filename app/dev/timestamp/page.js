import DevLayout from '@/components/dev/DevLayout'
import TimestampConverter from '@/components/dev/TimestampConverter'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/dev/timestamp/',
  name: '타임스탬프 변환기',
  title: '타임스탬프 변환기 - 유닉스 시간(Epoch) 변환',
  description: '유닉스 시간을 날짜로 바꿔주는 타임스탬프 변환기입니다. 초나 밀리초 단위 Epoch 값을 한국 시간(KST)과 UTC로 변환하고, 날짜와 시간을 타임스탬프로 되돌릴 수도 있습니다.',
  intro: '유닉스 타임스탬프를 한국 시간과 UTC 날짜로, 날짜를 타임스탬프로 바로 변환할 수 있습니다.',
  keywords: ['타임스탬프 변환', '타임스탬프', '유닉스 시간 변환', '유닉스 시간', 'Epoch 변환', 'Unix timestamp', '타임스탬프 변환기'],
  alternateName: ['유닉스 시간 변환기', 'Epoch 변환기', 'Unix Timestamp Converter'],
  features: ['현재 타임스탬프 실시간 표시', '타임스탬프를 날짜로 변환', '날짜를 타임스탬프로 변환', '초·밀리초 자동 인식', 'KST·UTC·해외 시간대 표시'],
  category: 'DeveloperApplication',
  modified: '2026-12-12',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: 'Unix 타임스탬프란 무엇인가요?', a: 'Unix 타임스탬프는 1970년 1월 1일 00:00:00 UTC부터 경과한 시간을 초 단위로 나타낸 숫자입니다. 프로그래밍에서 날짜·시간을 저장하고 비교하는 데 가장 널리 쓰입니다.' },
  { q: '초(s)와 밀리초(ms) 타임스탬프는 어떻게 구분하나요?', a: '13자리 이상이면 밀리초(ms), 10자리면 초(s)로 자동 인식됩니다. 초 타임스탬프는 약 10자리(1709280000), 밀리초는 약 13자리(1709280000000)입니다.' },
  { q: 'KST와 UTC의 차이는 무엇인가요?', a: 'KST(한국 표준시)는 UTC(협정 세계시)보다 9시간 앞서 있습니다(UTC+9). 같은 타임스탬프를 KST로 표시하면 UTC보다 9시간 더 늦은 시각이 표시됩니다.' },
  { q: '날짜 입력 시 어떤 시간대가 적용되나요?', a: '입력란 위에서 KST, UTC, 내 기기 시간대 중 하나를 고르면 그 기준으로 읽습니다. 기본값은 KST이고, 2026-03-01T12:00:00+09:00처럼 문자열에 시간대가 적혀 있으면 그 시간대를 따릅니다.' },
  { q: '"현재 시각" 버튼은 무엇인가요?', a: '누르면 지금 시각의 밀리초 타임스탬프를 입력란에 넣고 바로 변환합니다. 화면 맨 위에는 현재 Unix 타임스탬프가 1초마다 바뀌며 표시되고, 초 단위와 밀리초 단위로 복사할 수 있습니다.' },
  { q: '2038년 문제란 무엇인가요?', a: '32비트 정수로 초 단위 타임스탬프를 저장하면 최대값 2147483647에 해당하는 2038년 1월 19일 03:14:07(UTC) 다음 순간 값이 넘쳐 날짜가 잘못 계산됩니다. 64비트 정수나 밀리초 단위 64비트 값을 쓰면 이 문제를 피할 수 있습니다.' },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <DevLayout title={seo.name} desc={seo.intro} toolKey="timestamp" faqs={faqs}>
        <TimestampConverter />
      </DevLayout>
    </>
  )
}
