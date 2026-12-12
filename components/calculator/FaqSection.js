import FaqAccordion from './FaqAccordion'
import JsonLd from '@/components/share/JsonLd'
import { BASE_URL } from '@/lib/seo'

// large: 홈처럼 넓은 페이지용 큰 글씨·넓은 폭
// path: 페이지 주소. FAQPage를 그 페이지의 WebPage(#webpage)에 묶어 같은 엔티티로 읽히게 한다
export default function FaqSection({ faqs, path, className = '', large = false }) {
  if (!faqs?.length) return null

  const url = path ? `${BASE_URL}${path}` : null
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(url && { '@id': `${url}#faq`, url, isPartOf: { '@id': `${url}#webpage` } }),
    inLanguage: 'ko-KR',
    publisher: { '@id': `${BASE_URL}/#organization` },
    mainEntity: faqs.map((f, i) => ({
      '@type': 'Question',
      ...(url && { '@id': `${url}#faq-${i + 1}` }),
      name: f.q,
      inLanguage: 'ko-KR',
      acceptedAnswer: { '@type': 'Answer', text: f.a, inLanguage: 'ko-KR' },
    })),
  }

  return (
    <section className={`container mx-auto w-[92%] ${large ? 'mt-14 md:w-11/12 2xl:w-full max-w-3xl' : 'mt-10 xl:w-[560px] md:w-[600px]'} ${className}`}>
      <JsonLd data={jsonLd} />
      <h2 className={`font-bold text-stone-900 ${large ? 'mb-5 text-xl md:text-2xl' : 'mb-4 text-lg'}`}>자주 묻는 질문</h2>
      <FaqAccordion faqs={faqs} large={large} />
    </section>
  )
}
