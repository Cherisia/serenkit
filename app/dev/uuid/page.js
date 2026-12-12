import DevLayout from '@/components/dev/DevLayout'
import UuidGenerator from '@/components/dev/UuidGenerator'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/dev/uuid/',
  name: 'UUID 생성기',
  title: 'UUID 생성기 - UUID v4·GUID 생성',
  description: '고유 식별자가 필요할 때 쓰는 UUID 생성기입니다. 무작위 방식의 UUID v4(GUID)를 한 번에 최대 10개까지 만들고 바로 복사할 수 있으며, 값은 서버를 거치지 않고 브라우저에서 생성됩니다.',
  intro: '무작위 방식의 UUID v4(GUID)를 한 번에 최대 10개까지 만들고 바로 복사할 수 있습니다.',
  keywords: ['UUID 생성기', 'UUID 생성', 'UUID', 'GUID', 'UUID v4', 'GUID 생성기', 'UUID generator'],
  alternateName: ['GUID 생성기', 'UUID Generator'],
  features: ['UUID v4 생성', '최대 10개 동시 생성', '결과 복사'],
  category: 'DeveloperApplication',
  modified: '2026-12-12',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: 'UUID란 무엇인가요?', a: 'UUID(Universally Unique Identifier)는 전세계적으로 고유한 128비트 식별자입니다. 8-4-4-4-12 자리의 16진수를 하이픈으로 구분한 형식(예: 550e8400-e29b-41d4-a716-446655440000)으로 표현됩니다.' },
  { q: 'UUID v4는 무엇이 다른가요?', a: 'UUID에는 v1(타임스탬프 기반), v3/v5(이름 기반), v4(난수 기반) 등 버전이 있습니다. v4는 암호학적으로 안전한 난수(crypto.randomUUID)로 생성되어 예측이 불가능하고 가장 범용적으로 사용됩니다.' },
  { q: '같은 UUID가 중복 생성될 수 있나요?', a: '이론적으로는 가능하지만 확률이 천문학적으로 낮습니다. 10억 개를 생성했을 때 충돌 확률이 약 10억 분의 1 수준이므로 실무에서는 고유하다고 봐도 무방합니다.' },
  { q: 'UUID는 어디에 사용하나요?', a: '데이터베이스 기본키(PK), API 요청 추적 ID, 세션 토큰, 파일명 충돌 방지, 분산 시스템의 객체 식별자 등에 활용됩니다. 중앙 서버 없이 고유 ID를 생성할 수 있어 분산 환경에서 특히 유용합니다.' },
  { q: 'GUID와 UUID는 같은 건가요?', a: 'GUID(Globally Unique Identifier)는 Microsoft에서 사용하는 용어로, UUID와 동일한 개념입니다. 형식도 동일하며(8-4-4-4-12), 마이크로소프트 환경에서는 GUID, 그 외에서는 UUID로 부르는 경향이 있습니다.' },
  { q: 'UUID v7은 무엇인가요?', a: 'UUID v7은 2024년 표준 RFC 9562에 정의된 형식으로, 앞부분에 생성 시각을 밀리초 단위로 넣어 만든 순서대로 정렬됩니다. 데이터베이스 기본 키에 유리하며, 이 도구는 무작위 방식인 v4를 생성합니다.' },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <DevLayout title={seo.name} desc={seo.intro} toolKey="uuid" faqs={faqs}>
        <UuidGenerator />
      </DevLayout>
    </>
  )
}
