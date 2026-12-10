/**
 * 하위 페이지 공용 SEO/GEO 빌더. 페이지마다 seo 객체 하나만 정의하면
 * 메타 태그·OG·구조화 데이터·h1·빵부스러기가 전부 여기서 같은 값으로 만들어진다.
 *
 * seo = { path, name(=h1), title, description, intro(h1 아래 p), keywords, modified,
 *         category, alternateName[], features[] }  ← 마지막 줄은 계산기·도구 페이지만
 */
import { CATEGORIES } from '@/lib/categories'

export const BASE_URL = 'https://serenkit.com'
const OG_VERSION = 1   // OG 이미지를 다시 만들면 올린다 (SNS 캐시 갱신)

const SECTIONS = { cal: '생활 계산기', color: '색상 도구', dev: '개발자 도구' }

// /cal/salary/ → /og/cal-salary.png  (파일은 npm run og 로 생성)
export const ogImage = (path) => `/og/${path.replace(/^\/|\/$/g, '').replace(/\//g, '-')}.png?v=${OG_VERSION}`

const pageImage = (seo) => ogImage(seo.path)

// 하위 계산기 페이지(/cal/salary/4000/)의 상위 계산기 이름
const CALC_NAMES = Object.fromEntries(CATEGORIES.flatMap(c => c.calcs).map(c => [c.url, c.name]))

// 홈 > 섹션 > (상위 계산기 >) 현재 페이지
export function breadcrumbs(path, name) {
  const [section, slug, sub] = path.split('/').filter(Boolean)
  const items = [{ name: '홈', path: '/' }]
  if (SECTIONS[section] && slug) items.push({ name: SECTIONS[section], path: `/${section}/` })
  const parent = `/${section}/${slug}/`
  if (sub && CALC_NAMES[parent]) items.push({ name: CALC_NAMES[parent], path: parent })
  items.push({ name: !slug && SECTIONS[section] || name, path })
  return items
}

export function pageMetadata(seo) {
  const fullTitle = `${seo.title} | serenkit`
  const image = pageImage(seo)
  return {
    title: seo.title,   // layout.js가 " | serenkit"을 붙인다
    description: seo.description,
    ...(seo.keywords && { keywords: seo.keywords }),
    alternates: { canonical: `${BASE_URL}${seo.path}` },
    openGraph: {
      title: fullTitle,
      description: seo.description,
      url: `${BASE_URL}${seo.path}`,
      type: 'website',
      siteName: 'serenkit',
      locale: 'ko_KR',
      images: [{ url: image, width: 1200, height: 630, type: 'image/png', alt: `${seo.name} - serenkit` }],
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description: seo.description, images: [image] },
  }
}

function webPage(seo, type, extra) {
  const url = `${BASE_URL}${seo.path}`
  return {
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: `${seo.title} | serenkit`,
    headline: seo.name,
    description: seo.description,
    inLanguage: 'ko-KR',
    dateModified: seo.modified,
    isPartOf: { '@id': `${BASE_URL}/#website` },
    publisher: { '@id': `${BASE_URL}/#organization` },
    breadcrumb: { '@id': `${url}#breadcrumb` },
    primaryImageOfPage: { '@type': 'ImageObject', url: `${BASE_URL}${pageImage(seo)}`, width: 1200, height: 630 },
    ...extra,
  }
}

function breadcrumbList(seo) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${BASE_URL}${seo.path}#breadcrumb`,
    itemListElement: breadcrumbs(seo.path, seo.name).map((b, i) => ({
      '@type': 'ListItem', position: i + 1, name: b.name, item: `${BASE_URL}${b.path}`,
    })),
  }
}

const graph = (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes })

// 계산기·도구 페이지
export function toolJsonLd(seo) {
  const url = `${BASE_URL}${seo.path}`
  return graph(
    webPage(seo, 'WebPage', { mainEntity: { '@id': `${url}#app` } }),
    {
      '@type': 'WebApplication',
      '@id': `${url}#app`,
      name: seo.name,
      ...(seo.alternateName?.length && { alternateName: seo.alternateName }),
      url,
      description: seo.intro,
      applicationCategory: seo.category,
      operatingSystem: 'Web',
      browserRequirements: 'JavaScript를 지원하는 웹 브라우저',
      inLanguage: 'ko-KR',
      isAccessibleForFree: true,
      ...(seo.features?.length && { featureList: seo.features }),
      image: `${BASE_URL}${pageImage(seo)}`,
      dateModified: seo.modified,
      publisher: { '@id': `${BASE_URL}/#organization` },
      mainEntityOfPage: { '@id': `${url}#webpage` },
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'KRW' },
    },
    breadcrumbList(seo),
  )
}

// 계산기 아래의 정보 페이지 (/cal/salary/4000/, /cal/salary/table/)
// 계산기 자체가 아니라 계산 결과를 정리한 글이므로 WebApplication을 새로 선언하지 않고,
// about으로 상위 계산기(/cal/salary/#app)를 가리키기만 한다.
export function infoJsonLd(seo) {
  const [section, slug] = seo.path.split('/').filter(Boolean)
  const parent = `${BASE_URL}/${section}/${slug}/`
  return graph(
    webPage(seo, 'WebPage', { about: { '@type': 'WebApplication', '@id': `${parent}#app`, url: parent } }),
    breadcrumbList(seo),
  )
}

// 목록 페이지 (/cal/, /color/, /dev/)
// mainEntity인 ItemList(#list)는 네이버 캐러셀 형식으로 lib/carousel.js의 carouselJsonLd가 따로 만든다.
export function listJsonLd(seo) {
  const url = `${BASE_URL}${seo.path}`
  return graph(
    webPage(seo, 'CollectionPage', { mainEntity: { '@id': `${url}#list` } }),
    breadcrumbList(seo),
  )
}

// 소개·약관 등 일반 페이지
export function pageJsonLd(seo, type = 'WebPage', extra = {}) {
  return graph(webPage(seo, type, extra), breadcrumbList(seo))
}
