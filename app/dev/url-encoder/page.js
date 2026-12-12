import DevLayout from '@/components/dev/DevLayout'
import UrlEncoderDecoder from '@/components/dev/UrlEncoderDecoder'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/dev/url-encoder/',
  name: 'URL 인코딩·디코딩',
  title: 'URL 인코딩·URL 디코딩 변환기 - 한글 주소 변환',
  description: '한글 주소와 특수문자를 안전한 형식으로 바꾸는 URL 인코딩 변환기입니다. 퍼센트(%) 기호로 깨져 보이는 주소를 원래 한글로 디코딩할 수 있고, 입력하는 즉시 결과를 보여줍니다.',
  intro: '한글과 특수문자를 URL 형식으로 인코딩하거나 % 기호로 된 주소를 바로 디코딩할 수 있습니다.',
  keywords: ['URL 인코딩', 'URL 디코딩', 'URL 인코딩 변환', 'URL 디코딩 한글', 'URL 변환기', '퍼센트 인코딩', 'URL decode'],
  alternateName: ['URL 인코더', 'URL 디코더', 'URL Decode'],
  features: ['URL 인코딩', 'URL 디코딩', '한글 주소 변환', '실시간 변환', 'URL 쿼리 파라미터 분석'],
  category: 'DeveloperApplication',
  modified: '2026-12-12',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: 'URL 인코딩이란 무엇인가요?', a: 'URL에서 사용할 수 없는 문자(한글, 공백, 특수문자 등)를 %XX 형식의 16진수로 표현하는 방식입니다. 예를 들어 공백은 %20, 한글 "안"은 %EC%95%88으로 변환됩니다.' },
  { q: 'encodeURIComponent와 encodeURI의 차이는 무엇인가요?', a: 'encodeURIComponent는 /, ?, #, & 등 URL 구조 문자도 인코딩합니다. encodeURI는 URL 전체를 인코딩할 때 사용하며 이런 구조 문자는 그대로 둡니다. 이 도구는 값만 인코딩하는 encodeURIComponent 방식과 주소 전체를 인코딩하는 encodeURI 방식을 골라 쓸 수 있습니다.' },
  { q: '한글 URL은 왜 인코딩이 필요한가요?', a: 'HTTP 표준에서 URL은 ASCII 문자만 허용합니다. 한글이 URL에 포함되면 브라우저나 서버에 따라 다르게 처리될 수 있으므로, percent-encoding으로 변환하여 안전하게 전송해야 합니다.' },
  { q: '실시간 변환은 어떻게 작동하나요?', a: '텍스트를 입력하는 즉시 변환 결과가 표시됩니다. 별도로 버튼을 누를 필요 없이 입력할 때마다 자동으로 인코딩 또는 디코딩이 이루어집니다.' },
  { q: '잘못된 URL 인코딩이라고 나오는 이유는?', a: '%로 시작하는 시퀀스가 유효하지 않을 때 발생합니다. 예를 들어 %뒤에 16진수 2자리가 없거나, 중간에 잘린 경우입니다. 정상적인 percent-encoding 문자열인지 확인해 주세요.' },
  { q: 'URL의 쿼리 파라미터를 한눈에 볼 수 있나요?', a: '네. https://로 시작하는 주소를 넣으면 프로토콜, 호스트, 경로와 함께 쿼리 파라미터를 이름과 값으로 나눈 표를 보여줍니다. 값은 디코딩된 상태로 표시되어 utm 같은 추적 파라미터도 쉽게 확인할 수 있습니다.' },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <DevLayout title={seo.name} desc={seo.intro} toolKey="url-encoder" faqs={faqs}>
        <UrlEncoderDecoder />
      </DevLayout>
    </>
  )
}
