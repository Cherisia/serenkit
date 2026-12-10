// 배포 전 SEO/GEO 검사. 사용: npm run build && npm run seo
// out/의 모든 페이지를 CLAUDE.md 규칙으로 검사하고 하나라도 어기면 실패(exit 1)한다.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import sharp from 'sharp'

const BASE = 'https://serenkit.com'
const BANNED = ['무료', '도구 모음', '계산기 모음', '온라인 도구', 'D-day', '여러 가지', '—']
const errors = []
const decode = (s = '') => s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const text = (s = '') => decode(s.replace(/<!--.*?-->/gs, '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()

const files = readdirSync('out', { recursive: true }).map(f => String(f).replace(/\\/g, '/'))
  .filter(f => f.endsWith('index.html') && !f.startsWith('_') && !f.startsWith('404'))
const paths = files.map(f => `/${f.replace('index.html', '')}`)
const sitemap = [...readFileSync('public/sitemap.xml', 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])
const seen = { title: {}, description: {}, h1: {}, image: {} }

for (const [i, f] of files.entries()) {
  const path = paths[i], url = BASE + path, home = path === '/'
  const isTool = /^\/(cal|color|dev)\/.+/.test(path)
  // 계산기 아래의 정보 페이지 (/cal/salary/4000/ 등): WebApplication 대신 about으로 상위 계산기를 가리킨다
  const isInfo = isTool && path.split('/').filter(Boolean).length > 2
  const legal = /^\/(privacy|terms)\//.test(path)
  const html = readFileSync(`out/${f}`, 'utf8')
  const bad = (msg) => errors.push(`${path}  ${msg}`)
  const meta = {}
  for (const [tag] of html.matchAll(/<meta [^>]*>/g)) {
    const key = tag.match(/(?:name|property)="([^"]*)"/)?.[1]
    if (key) meta[key] = decode(tag.match(/content="([^"]*)"/)?.[1])
  }
  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1])
  const desc = meta.description ?? ''
  const noindex = /noindex/.test(meta.robots ?? '')

  // 1. 메타 태그
  if (!title.endsWith(' | serenkit') || title.split('| serenkit').length !== 2) bad(`title 끝에 "| serenkit"이 한 번 있어야 함: ${title}`)
  if (title.replace(' | serenkit', '').length > 40) bad(`title이 40자를 넘음: ${title}`)
  if (desc.length < 80 || desc.length > 120) bad(`description은 80~120자: ${desc.length}자`)
  const kw = (meta.keywords ?? '').split(',').filter(Boolean).length
  if (!legal && (kw < 5 || kw > 10)) bad(`keywords는 5~10개: ${kw}개`)
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
  if (canonical !== url) bad(`canonical 불일치: ${canonical}`)

  // 2. OG / 트위터
  if (meta['og:title'] !== title) bad('og:title이 title과 다름')
  if (meta['og:description'] !== desc) bad('og:description이 description과 다름')
  if (meta['og:url']?.replace(/\/$/, '') !== url.replace(/\/$/, '')) bad('og:url 불일치')
  if (meta['og:site_name'] !== 'serenkit') bad('og:site_name 없음')
  if (meta['og:locale'] !== 'ko_KR') bad('og:locale 없음')
  if (!meta['og:image:alt']) bad('og:image:alt 없음')
  if (meta['twitter:card'] !== 'summary_large_image') bad('twitter:card 없음')
  if (meta['twitter:image'] !== meta['og:image']) bad('twitter:image가 og:image와 다름')
  const img = `public${new URL(meta['og:image'] ?? BASE).pathname}`
  if (!existsSync(img) || !img.endsWith('.png')) bad(`OG 이미지 없음: ${img} (npm run og)`)
  else {
    const { width, height } = await sharp(img).metadata()
    if (width !== 1200 || height !== 630) bad(`OG 이미지 크기 ${width}×${height}`)
  }

  // 3. 마크업
  const h1s = [...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/gs)].map(m => text(m[1]))
  if (h1s.length !== 1) bad(`h1이 ${h1s.length}개`)
  const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map(m => +m[1])
  if (levels.some((n, j) => j && n > levels[j - 1] + 1)) bad(`제목 단계를 건너뜀: h${levels.join(' h')}`)
  if (/\p{Extended_Pictographic}/u.test(h1s[0])) bad('h1에 이모지')
  if ((html.match(/<main[\s>]/g) ?? []).length !== 1) bad('main 태그는 1개여야 함')
  else if (html.indexOf('<h1') < html.indexOf('<main')) bad('h1이 main 밖에 있음')
  if (isTool && !html.includes('aria-label="현재 위치"')) bad('화면에 현재 위치(빵부스러기)가 없음')
  const intro = text(html.match(/<h1.*?<\/h1>\s*<p[^>]*>(.*?)<\/p>/s)?.[1])
  if (!legal && !/니다\.$/.test(intro)) bad(`h1 아래 p는 "~니다."로 끝나는 문장: ${intro}`)
  for (const w of BANNED) if ([title, desc, h1s[0], intro].some(s => s?.includes(w))) bad(`쓰지 않는 표현: ${w}`)
  if (/<img (?![^>]*alt=)/.test(html)) bad('alt 없는 img')

  // 4. 구조화 데이터
  const nodes = []
  for (const [, j] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { for (const d of [JSON.parse(j)].flat()) nodes.push(...(d['@graph'] ?? [d])) } catch { bad('JSON-LD 문법 오류') }
  }
  const type = (t) => nodes.filter(n => n['@type'] === t)
  const ids = new Set(nodes.flatMap(n => [n['@id'], n.logo?.['@id'], n.mainEntity?.['@id']]).filter(Boolean))
  JSON.stringify(nodes, (k, v) => {
    if (v && typeof v === 'object' && Object.keys(v).join() === '@id' && !nodes.some(n => n['@id'] === v['@id'] || n.logo?.['@id'] === v['@id'])) bad(`연결이 끊긴 @id: ${v['@id']}`)
    return v
  })
  if (ids.size && type('WebSite').length !== 1) bad('WebSite는 layout.js에서만 1번')
  if (type('Organization').length !== 1) bad('Organization은 layout.js에서만 1번')
  const pageNode = nodes.find(n => n['@id'] === `${url}#webpage`)
  if (!pageNode) bad('WebPage 구조화 데이터 없음')
  else if (pageNode.name !== title || pageNode.description !== desc) bad('WebPage의 이름·설명이 메타 태그와 다름')
  if (!home) {
    const crumb = type('BreadcrumbList')[0]?.itemListElement ?? []
    // 홈 + 경로 단계 수 (/cal/salary/ → 3단계, /cal/salary/4000/ → 4단계)
    if (crumb.length !== path.split('/').filter(Boolean).length + 1 || crumb.at(-1).item !== url) bad('BreadcrumbList 단계 오류')
    for (const c of crumb) if (!paths.includes(c.item.replace(BASE, ''))) bad(`빵부스러기 주소 없음: ${c.item}`)
  }
  if (isTool) {
    const app = type('WebApplication')[0]
    if (isInfo) {
      const parent = url.split('/').slice(0, -2).join('/') + '/'
      if (app) bad('정보 페이지에 WebApplication을 새로 선언함')
      if (pageNode?.about?.['@id'] !== `${parent}#app`) bad('about이 상위 계산기(#app)를 가리키지 않음')
    }
    else if (!app) bad('WebApplication 없음')
    else {
      if (app.name !== h1s[0]) bad(`WebApplication 이름(${app.name})이 h1(${h1s[0]})과 다름`)
      if (!/^(Utilities|Finance|Health|Entertainment|Design|Developer)Application$/.test(app.applicationCategory)) bad(`applicationCategory 오류: ${app.applicationCategory}`)
      if (!app.featureList?.length || !app.alternateName?.length) bad('features / alternateName 없음')
    }
    const faq = type('FAQPage')[0]?.mainEntity ?? []
    if (faq.length < 4) bad(`FAQ는 4개 이상: ${faq.length}개`)
    const body = text(html.replace(/<script.*?<\/script>/gs, ''))
    for (const q of faq) if (!body.includes(text(q.name)) || !body.includes(q.acceptedAnswer.text.replace(/\s+/g, ' ').trim())) bad(`FAQ가 화면에 없음: ${q.name}`)
  }

  // 5. sitemap · 내부 링크 · 중복
  if (noindex === sitemap.includes(url)) bad(noindex ? 'noindex인데 sitemap에 있음' : 'sitemap.xml에 없음')
  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) if (!paths.includes(href)) bad(`깨진 내부 링크: ${href}`)
  for (const [k, v] of Object.entries({ title, description: desc, h1: h1s[0], image: meta['og:image'] })) {
    if (seen[k][v]) bad(`${k}이(가) ${seen[k][v]}와 중복`)
    seen[k][v] = path
  }
}
for (const u of sitemap) if (!paths.includes(u.replace(BASE, ''))) errors.push(`sitemap에 없는 페이지: ${u}`)

if (errors.length) { console.error(`✗ ${errors.length}건\n` + [...new Set(errors)].join('\n')); process.exit(1) }
console.log(`✓ ${files.length}개 페이지 통과`)
