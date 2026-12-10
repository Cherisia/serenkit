// /llms.txt — AI 검색·답변 엔진이 사이트 구조를 읽는 안내 파일 (https://llmstxt.org)
// 도구 목록은 lib/의 단일 소스에서 만들므로 계산기·도구를 추가하면 자동으로 반영된다.
import { CATEGORIES } from '@/lib/categories'
import { COLOR_TOOLS } from '@/lib/colorTools'
import { DEV_TOOLS } from '@/lib/devTools'
import { SALARY_AMOUNTS, salaryPath, wonLabel } from '@/lib/salary'

export const dynamic = 'force-static'

const SITE = 'https://serenkit.com'

const line = (t) => `- [${t.name}](${SITE}${t.url}): ${t.desc}`

export function GET() {
  const body = [
    '# serenkit',
    '',
    '> 날짜·나이·연봉·퇴직금·대출 이자 같은 생활 계산과 색상 코드 변환, 개발자 변환 도구를 설치나 가입 없이 브라우저에서 바로 쓰는 한국어 사이트입니다. 입력값은 서버로 보내지 않고 브라우저 안에서 계산합니다.',
    '',
    '급여·세금 계산은 2026년 국세청 근로소득 간이세액표와 4대보험 기관의 요율 고시를 기준으로 합니다. 계산 기준과 출처는 소개 페이지에 정리되어 있습니다.',
    '',
    '## 안내',
    '',
    `- [serenkit 소개](${SITE}/about/): 계산 기준과 공식 출처, 운영 방침`,
    `- [생활 계산기 목록](${SITE}/cal/): 날짜·건강·금융·라이프·유틸리티 계산기 전체`,
    `- [색상 도구 목록](${SITE}/color/): 색상 코드 변환·추출·팔레트 도구 전체`,
    `- [개발자 도구 목록](${SITE}/dev/): Base64·타임스탬프·URL·UUID·정규식 도구 전체`,
    '',
    '## 연봉 실수령액 자료',
    '',
    `- [2026 연봉 실수령액 표](${SITE}/cal/salary/table/): 연봉 2,500만~8,000만 원의 월 실수령액·월 공제액·연 실수령액을 100만 원 단위로 정리한 표`,
    ...SALARY_AMOUNTS.map(a => `- [연봉 ${wonLabel(a)} 실수령액](${SITE}${salaryPath(a)}): 월·연 실수령액, 4대보험과 소득세 내역, 부양가족 수별 금액`),
    '',
    ...CATEGORIES.flatMap(cat => [`## ${cat.label.replace(/\s*·\s*/g, '·')} 계산기`, '', ...cat.calcs.map(line), '']),
    '## 색상 도구',
    '',
    ...COLOR_TOOLS.map(line),
    '',
    '## 개발자 도구',
    '',
    ...DEV_TOOLS.map(line),
    '',
    '## Optional',
    '',
    `- [개인정보처리방침](${SITE}/privacy/)`,
    '',
  ].join('\n')

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
