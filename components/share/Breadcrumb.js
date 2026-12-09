import Link from 'next/link'
import { breadcrumbs } from '@/lib/seo'

// 히어로 위 현재 위치 (구조화 데이터 BreadcrumbList와 같은 내용)
export default function Breadcrumb({ path, name }) {
  const items = breadcrumbs(path, name)
  return (
    <nav aria-label="현재 위치" className="mb-4">
      <ol className="flex flex-wrap justify-center gap-x-1.5 text-xs text-stone-500">
        {items.map((b, i) => (
          <li key={b.path} className="flex gap-x-1.5">
            {i > 0 && <span aria-hidden="true">›</span>}
            {i < items.length - 1
              ? <Link href={b.path} className="inline-block py-1.5 -my-1.5 hover:text-stone-800">{b.name}</Link>
              : <span aria-current="page">{b.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
