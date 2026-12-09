// 값별 상세 페이지 라우트 헬퍼.
// build(param) → { seo, faqs, body } | null 를 받아 generateStaticParams·generateMetadata·페이지 컴포넌트를 만든다.
import { notFound } from 'next/navigation'
import CalcLayout from '@/components/calculator/CalcLayout'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

export function detailRoute({ key, values, build }) {
  const generateStaticParams = () => values.map(v => ({ [key]: String(v) }))

  async function generateMetadata({ params }) {
    const page = build((await params)[key])
    return page ? pageMetadata(page.seo) : {}
  }

  async function Page({ params }) {
    const page = build((await params)[key])
    if (!page) notFound()
    const { seo, faqs, body } = page
    return (
      <>
        <JsonLd data={toolJsonLd(seo)} />
        <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
          {body}
        </CalcLayout>
      </>
    )
  }

  return { generateStaticParams, generateMetadata, Page }
}
