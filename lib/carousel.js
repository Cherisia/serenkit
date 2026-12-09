/**
 * 네이버 검색 이미지 캐러셀용 ItemList (섹션별 인기 도구, 인기순)
 * 섹션 목록 페이지와 그 하위 도구 페이지 모두에 같은 ItemList를 넣는다.
 *   - 목록 페이지: app/[section]/page.js
 *   - 하위 페이지: CalcLayout · ToolLayout · DevLayout
 * name = 검색어 조합(seo.title에서 " - "를 뺀 형태), desc = "~할 수 있습니다." 한 문장
 * image는 각 도구의 OG 이미지(public/og/)를 쓴다.
 */
import { BASE_URL, ogImage } from '@/lib/seo'

export const CAROUSELS = {
  cal: {
    path: '/cal/',
    name: '날짜부터 대출 이자까지, 바로 쓰는 생활 계산기',
    desc: '디데이와 나이, 연봉 실수령액, 퇴직금, 실업급여, 대출 이자, 평수까지 생활에 필요한 계산을 2026년 기준으로 바로 할 수 있는 serenkit 생활 계산기입니다.',
    items: [
      { url: '/cal/char-count/', name: '글자수 세기·글자수 계산기 자소서·바이트 계산', desc: '공백 포함, 공백 제외 글자수와 바이트를 셀 수 있습니다.' },
      { url: '/cal/age/',        name: '나이 계산기·만 나이 계산기 2026 생년월일로 계산', desc: '생년월일로 2026년 만 나이와 한국 나이를 계산할 수 있습니다.' },
      { url: '/cal/salary/',     name: '연봉 계산기·월급 계산기 2026 실수령액 계산', desc: '4대보험과 세금을 뗀 2026년 실수령액을 계산할 수 있습니다.' },
      { url: '/cal/severance/',  name: '퇴직금 계산기 2026 평균임금·예상 퇴직금 계산', desc: '입사일과 퇴직일, 월급으로 예상 퇴직금을 계산할 수 있습니다.' },
      { url: '/cal/dday/',       name: '디데이 계산기 수능·시험·기념일 남은 날짜 계산', desc: '수능과 시험, 기념일까지 며칠 남았는지 바로 계산할 수 있습니다.' },
      { url: '/cal/date-diff/',  name: '날짜 계산기 일수·개월수·기간 계산', desc: '두 날짜 사이의 일수와 개월수를 바로 계산할 수 있습니다.' },
    ],
  },
  color: {
    path: '/color/',
    name: '색상 코드부터 색 조합까지, 바로 쓰는 색상 도구',
    desc: '색상 코드표와 RGB HEX 변환, 이미지 색상 추출, 색 조합과 그라데이션 만들기까지 색을 다룰 때 필요한 기능을 브라우저에서 바로 쓸 수 있는 serenkit 색상 도구입니다.',
    items: [
      { url: '/color/color-names/',        name: '색상 코드표·색상표 HEX 코드로 색상 이름 찾기', desc: 'HEX 코드로 가장 가까운 색상 이름을 찾을 수 있습니다.' },
      { url: '/color/color-picker/',       name: '컬러 피커 RGB·HEX 색상 코드 선택', desc: '색을 고르고 HEX, RGB 색상 코드를 바로 복사할 수 있습니다.' },
      { url: '/color/palette-generator/',  name: '색 조합 추천 배색·보색 컬러 팔레트 만들기', desc: '기준 색으로 보색과 유사색, 어울리는 색 조합을 만들 수 있습니다.' },
      { url: '/color/color-converter/',    name: 'RGB HEX 변환 색상 코드·CMYK 변환기', desc: 'HEX, RGB, HSL, CMYK 색상 코드를 한 번에 변환할 수 있습니다.' },
      { url: '/color/color-extractor/',    name: '이미지 색상 추출 사진에서 색상 코드 찾기', desc: '사진 속 주요 색상의 HEX, RGB 코드를 바로 추출할 수 있습니다.' },
      { url: '/color/gradient-generator/', name: '그라데이션 만들기 CSS 그라디언트 생성기', desc: 'CSS 그라데이션을 미리 보고 코드를 바로 복사할 수 있습니다.' },
    ],
  },
  dev: {
    path: '/dev/',
    name: 'Base64부터 정규식까지, 바로 쓰는 개발자 도구',
    desc: 'Base64 디코딩과 인코딩, 타임스탬프 변환, URL 인코딩, UUID 생성, 정규식 테스트를 설치 없이 브라우저에서 바로 쓸 수 있는 serenkit 개발자 도구입니다.',
    items: [
      { url: '/dev/base64/',       name: 'Base64 디코딩·인코딩 Base64 변환기', desc: '글을 Base64로 인코딩하거나 원래 글로 디코딩할 수 있습니다.' },
      { url: '/dev/url-encoder/',  name: 'URL 인코딩·URL 디코딩 변환기 한글 주소 변환', desc: '한글 주소를 URL 인코딩하거나 % 주소를 디코딩할 수 있습니다.' },
      { url: '/dev/regex-tester/', name: '정규식 테스트 정규표현식 패턴 검사기', desc: '정규식 패턴이 일치하는 부분과 캡처 그룹을 확인할 수 있습니다.' },
      { url: '/dev/timestamp/',    name: '타임스탬프 변환기 유닉스 시간(Epoch) 변환', desc: '유닉스 타임스탬프를 한국 시간과 UTC 날짜로 변환할 수 있습니다.' },
      { url: '/dev/uuid/',         name: 'UUID 생성기 UUID v4·GUID 생성', desc: 'UUID v4(GUID)를 한 번에 최대 10개까지 만들 수 있습니다.' },
    ],
  },
}

// 네이버 캐러셀 형식의 독립 JSON-LD (@graph로 묶지 않는다)
export function carouselJsonLd(section) {
  const c = CAROUSELS[section]
  const url = `${BASE_URL}${c.path}`
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${url}#list`,
    name: c.name,
    description: c.desc,
    url,
    inLanguage: 'ko-KR',
    numberOfItems: c.items.length,
    itemListElement: c.items.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      description: t.desc,
      image: `${BASE_URL}${ogImage(t.url)}`,
      url: `${BASE_URL}${t.url}`,
    })),
  }
}
