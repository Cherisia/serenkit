// 하위 페이지별 OG 이미지(1200×630) 생성. 사용: npm run build && npm run og && npm run build
// out/의 h1과 그 아래 설명을 읽어 public/og/에 저장한다. 특정 페이지만: npm run og -- /cal/salary/
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import sharp from 'sharp'

const CHROME = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find(p => p && existsSync(p))
if (!CHROME) throw new Error('Chrome을 찾을 수 없습니다. CHROME_PATH를 지정하세요.')

const asset = (p) => pathToFileURL(resolve('public', p)).href

function template(h1, sub) {
  const size = h1.length > 20 ? 64 : h1.length > 13 ? 70 : h1.length > 10 ? 80 : 92
  return `<!DOCTYPE html><html lang="ko"><meta charset="utf-8"><style>
@font-face{font-family:N;src:url(${asset('fonts/NanumSquareR.woff2')});font-weight:400}
@font-face{font-family:N;src:url(${asset('fonts/NanumSquareEB.woff2')});font-weight:800}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;overflow:hidden;background:#fff;font-family:N;position:relative;color:#1c1917}
svg.p{position:absolute;inset:0}
.c{position:absolute;inset:0;padding:0 170px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;word-break:keep-all}
.l{display:flex;align-items:center;gap:14px;font-size:44px;font-weight:800;letter-spacing:-.025em;margin-bottom:54px}.l img{width:62px}.l b{color:#f59e0b;font-weight:800}
h1{font-size:${size}px;font-weight:400;line-height:1.28;letter-spacing:-.03em;text-wrap:balance}p{margin-top:40px;font-size:30px;line-height:1.5;color:#78716c;text-wrap:balance}
</style><svg class="p" width="1200" height="630" opacity=".55" id="s"></svg><div class="c"><div class="l"><img src="${asset('favicon.svg')}"><span>seren<b>kit</b></span></div><h1>${h1}</h1><p>${sub}</p></div>
<script>
const R=[60,110,150,165,150,120,135,150,110,80,95,60];let h='<defs>';
for(const [k,c] of [['a','#fbbf24'],['b','#ea580c']])h+='<linearGradient id="l'+k+'" x1="1" y1="0" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'" stop-opacity=".1"/></linearGradient><linearGradient id="r'+k+'" x1="0" y1="1" x2="1" y2="0"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'" stop-opacity=".1"/></linearGradient>';h+='</defs>';
R.forEach((r,i)=>{const k=i%2?'b':'a',y=60+i*62,Y=i*62-110,w='stroke-width="27" stroke-linecap="round"/>';h+='<line x1="-40" y1="'+y+'" x2="'+r+'" y2="'+(y-r-40)+'" stroke="url(#l'+k+')" '+w+'<line x1="1240" y1="'+Y+'" x2="'+(1200-r)+'" y2="'+(Y+r+40)+'" stroke="url(#r'+k+')" '+w});document.getElementById('s').innerHTML=h</script></html>`
}

const only = process.argv[2]
const pages = readdirSync('out', { recursive: true }).map(f => String(f).replace(/\\/g, '/')).filter(f => f.endsWith('/index.html'))
const tmp = mkdtempSync(join(tmpdir(), 'serenkit-og-'))
mkdirSync('public/og', { recursive: true })
try {
  for (const f of pages) {
    const path = `/${f.replace('index.html', '')}`
    if (only && only !== path) continue
    const html = readFileSync(`out/${f}`, 'utf8')
    const name = path.replace(/^\/|\/$/g, '').replace(/\//g, '-')
    if (!html.includes(`/og/${name}.png`)) continue   // 공용 이미지를 쓰는 페이지
    const h1 = html.match(/<h1[^>]*>(.*?)<\/h1>/s)[1].replace(/<[^>]+>/g, '')
    const intro = html.match(/<h1.*?<\/h1>\s*<p[^>]*>(.*?)<\/p>/s)?.[1] ?? ''
    const sub = intro.endsWith('니다.') ? intro : 'serenkit.com'
    const page = join(tmp, 'og.html'), shot = join(tmp, 'og.png')
    rmSync(shot, { force: true })
    writeFileSync(page, template(h1, sub))
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1200,630',
      `--user-data-dir=${join(tmp, 'chrome')}`, '--allow-file-access-from-files', '--virtual-time-budget=4000', `--screenshot=${shot}`, pathToFileURL(page).href], { stdio: 'ignore' })
    await sharp(shot).png({ palette: true, quality: 90 }).toFile(`public/og/${name}.png`)
    console.log(`og/${name}.png  ${h1} / ${sub}`)
  }
} finally {
  try { rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }) } catch { /* 임시 폴더 정리 실패는 무시 */ }
}
