import './globals.css'
import Script from 'next/script'
import Navbar from '@/components/share/Navbar'
import Footer from '@/components/share/Footer'
import CookieBanner from '@/components/share/CookieBanner'
import { FavoritesProvider } from '@/components/share/FavoritesProvider'

const BASE_URL = 'https://serenkit.com'

export const metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: '디데이부터 퇴직금까지, 바로 쓰는 생활 계산기 | serenkit',
    template: '%s | serenkit',
  },
  description: '디데이부터 퇴직금까지, 필요할 때 바로 쓰는 생활 계산기 serenkit. 날짜와 나이, 연봉 실수령액, 퇴직금, 대출 이자 등 생활 속 계산을 설치나 가입 없이 바로 할 수 있습니다.',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/icon-192.png', type: 'image/png', sizes: '192x192' }],
    shortcut: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  verification: {
    other: {
      'naver-site-verification': 'bbad3f80de8df232b88deb29abbda71d2159c1da',
      'google-adsense-account': 'ca-pub-7505734558280029',
    },
  },
  robots: { index: true, follow: true },
  alternates: { canonical: BASE_URL },
  openGraph: {
    title: '디데이부터 퇴직금까지, 바로 쓰는 생활 계산기 | serenkit',
    description: '디데이부터 퇴직금까지, 필요할 때 바로 쓰는 생활 계산기 serenkit. 날짜와 나이, 연봉 실수령액, 퇴직금, 대출 이자 등 생활 속 계산을 설치나 가입 없이 바로 할 수 있습니다.',
    url: BASE_URL,
    type: 'website',
    siteName: 'serenkit',
    locale: 'ko_KR',
    images: [{ url: '/og-image.png?v=3', width: 1200, height: 630, alt: 'serenkit - 디데이부터 퇴직금까지, 바로 쓰는 생활 계산기' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png?v=3'],
  },
}

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    name: 'serenkit',
    url: `${BASE_URL}/`,
    description: '날짜와 나이, 퇴직금, 대출 이자 등 생활 속 계산을 설치나 가입 없이 바로 할 수 있는 사이트',
    inLanguage: 'ko-KR',
    publisher: { '@id': `${BASE_URL}/#organization` },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: 'serenkit',
    url: `${BASE_URL}/`,
    logo: { '@type': 'ImageObject', '@id': `${BASE_URL}/#logo`, url: `${BASE_URL}/logo.png`, contentUrl: `${BASE_URL}/logo.png`, width: 512, height: 512, caption: 'serenkit' },
    image: { '@id': `${BASE_URL}/#logo` },
    email: 'admin@serenkit.com',
    description: '생활 계산기와 색상 도구, 개발자 도구를 제공하는 한국어 웹 서비스',
    foundingDate: '2026',
    areaServed: { '@type': 'Country', name: '대한민국' },
    knowsAbout: ['생활 계산기', '날짜 계산', '나이 계산', '연봉 실수령액', '퇴직금', '실업급여', '대출 이자', '종합소득세', '비만도', '단위 변환', '색상 도구', '개발자 도구'],
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'admin@serenkit.com',
      contactType: 'customer support',
      availableLanguage: 'ko',
    },
  },
]

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <head />
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <FavoritesProvider>
          <Navbar />
          {children}
          <Footer />
          <CookieBanner />
        </FavoritesProvider>
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7505734558280029"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
      </body>
    </html>
  )
}
