import FaqAccordion from './FaqAccordion'

// large: 홈처럼 넓은 페이지용 큰 글씨·넓은 폭
export default function FaqSection({ faqs, className = '', large = false }) {
  if (!faqs?.length) return null

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <section className={`container mx-auto w-[92%] ${large ? 'mt-14 md:w-11/12 2xl:w-full max-w-3xl' : 'mt-10 xl:w-[560px] md:w-[600px]'} ${className}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h2 className={`font-bold text-stone-900 ${large ? 'mb-5 text-xl md:text-2xl' : 'mb-4 text-lg'}`}>자주 묻는 질문</h2>
      <FaqAccordion faqs={faqs} large={large} />
    </section>
  )
}
