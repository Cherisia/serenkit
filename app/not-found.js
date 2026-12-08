import Link from 'next/link'
import PageHero, { PageShell } from '@/components/share/PageHero'

export const metadata = {
  title: '페이지를 찾을 수 없습니다',
  description: '주소가 바뀌었거나 없는 페이지입니다.',
  robots: { index: false, follow: true },
  alternates: { canonical: null },
}

export default function NotFound() {
  return (
    <PageShell as="main" className="min-h-[70vh]">
      <PageHero title="페이지를 찾을 수 없습니다" desc="주소가 바뀌었거나 없는 페이지입니다. 필요한 계산기를 아래에서 찾아보세요.">
        <div className="mt-8 flex justify-center gap-6 text-sm font-bold text-stone-700">
          <Link href="/" className="hover:underline">홈</Link>
          <Link href="/cal/" className="hover:underline">생활 계산기</Link>
          <Link href="/color/" className="hover:underline">색상 도구</Link>
          <Link href="/dev/" className="hover:underline">개발자 도구</Link>
        </div>
      </PageHero>
    </PageShell>
  )
}
