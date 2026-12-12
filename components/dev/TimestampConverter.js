'use client'
import { useState, useEffect } from 'react'
import { DEV_INPUT_CLS } from '@/lib/devTools'

function parseTimestamp(raw) {
  const n = raw.trim().replace(/,/g, '')
  if (!/^\d+$/.test(n)) return null
  const num = parseInt(n, 10)
  // 밀리초 자동 감지: 13자리 이상이면 ms
  const ms = n.length >= 13 ? num : num * 1000
  return new Date(ms)
}

function formatDate(date, tz) {
  return new Intl.DateTimeFormat('ko-KR', {
    timeZone: tz,
    year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
    hour12: false,
  }).format(date)
}

// 시간대가 적히지 않은 'YYYY-MM-DD HH:MM:SS'는 고른 기준(KST·UTC·브라우저)으로 읽는다
const ZONE_OFFSET = { kst: 9, utc: 0 }
function dateStringToTimestamp(raw, zone) {
  const str = raw.trim()
  const m = str.match(/^(\d{4})[-./](\d{1,2})[-./](\d{1,2})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?)?$/)
  if (m && zone !== 'local') {
    const [, y, mo, d, h = 0, mi = 0, se = 0, ms = 0] = m
    const t = Date.UTC(+y, +mo - 1, +d, +h, +mi, +se, +String(ms).padEnd(3, '0')) - ZONE_OFFSET[zone] * 3600000
    const dt = new Date(t)
    return isNaN(t) ? null : dt
  }
  const d = new Date(str)   // 'Z'나 '+09:00'처럼 시간대가 적혀 있으면 그대로 따른다
  if (isNaN(d.getTime())) return null
  return d
}

const EXTRA_ZONES = [
  ['America/New_York', '뉴욕'], ['America/Los_Angeles', 'LA'], ['Europe/London', '런던'],
  ['Europe/Paris', '파리'], ['Asia/Tokyo', '도쿄'], ['Asia/Shanghai', '베이징'], ['Asia/Singapore', '싱가포르'],
]

// '3일 전', '2시간 후'
function relative(ms) {
  const diff = ms - Date.now(), abs = Math.abs(diff)
  const units = [[31536000000, '년'], [2592000000, '개월'], [86400000, '일'], [3600000, '시간'], [60000, '분'], [1000, '초']]
  const [size, name] = units.find(([u]) => abs >= u) ?? [1000, '초']
  const n = Math.floor(abs / size)
  return n === 0 ? '지금' : `${n}${name} ${diff < 0 ? '전' : '후'}`
}

export default function TimestampConverter() {
  const [tsInput, setTsInput] = useState('')
  const [tsResult, setTsResult] = useState(null)
  const [tsError, setTsError] = useState('')

  const [dtInput, setDtInput] = useState('')
  const [dtResult, setDtResult] = useState(null)
  const [dtError, setDtError] = useState('')

  const [tab, setTab] = useState('ts') // 'ts' | 'dt'
  const [zone, setZone] = useState('kst')            // 날짜 입력 기준 시간대
  const [extraZone, setExtraZone] = useState('America/New_York')
  const [now, setNow] = useState(null)
  const [copied, setCopied] = useState('')

  // 지금 시각 (1초마다 갱신)
  useEffect(() => {
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const copy = (text, key) => {
    navigator.clipboard.writeText(String(text)).then(() => { setCopied(key); setTimeout(() => setCopied(''), 1200) })
  }

  function handleNow() {
    const now = Date.now()
    setTsInput(String(now))
    convertTs(String(now))
  }

  function convertTs(val) {
    const raw = val ?? tsInput
    setTsError('')
    setTsResult(null)
    if (!raw.trim()) { setTsError('타임스탬프를 입력해주세요.'); return }
    const d = parseTimestamp(raw)
    if (!d || isNaN(d.getTime())) { setTsError('올바른 Unix 타임스탬프를 입력해주세요.'); return }
    const num = parseInt(raw.trim().replace(/,/g, ''), 10)
    const isMs = raw.trim().replace(/,/g, '').length >= 13
    setTsResult({
      utc: formatDate(d, 'UTC'),
      kst: formatDate(d, 'Asia/Seoul'),
      iso: d.toISOString(),
      unit: isMs ? '밀리초(ms)' : '초(s)',
      epoch: isMs ? num : num * 1000,
      date: d,
    })
  }

  function convertDt() {
    setDtError('')
    setDtResult(null)
    if (!dtInput.trim()) { setDtError('날짜/시간을 입력해주세요.'); return }
    const d = dateStringToTimestamp(dtInput, zone)
    if (!d) { setDtError('올바른 날짜/시간 형식을 입력해주세요.\n예) 2026-03-01 12:00:00'); return }
    setDtResult({
      sec: Math.floor(d.getTime() / 1000),
      ms: d.getTime(),
      iso: d.toISOString(),
      utc: formatDate(d, 'UTC'),
      kst: formatDate(d, 'Asia/Seoul'),
      date: d,
    })
  }

  const btnBase = 'px-4 py-2 text-sm font-black rounded-xl transition-colors'

  return (
    <div className="space-y-4">
      {/* 지금 시각 */}
      <div className="bg-slate-800 rounded-2xl px-5 py-4 text-white">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-slate-400">지금 Unix 타임스탬프</p>
            <p className="text-2xl font-black font-mono tabular-nums tracking-tight">{now ? Math.floor(now / 1000) : '----------'}</p>
            <p className="text-[11px] text-slate-400 font-mono tabular-nums">{now ? `${formatDate(new Date(now), 'Asia/Seoul')} KST` : '\u00a0'}</p>
          </div>
          <div className="flex flex-col gap-1.5 shrink-0">
            <button type="button" onClick={() => now && copy(Math.floor(now / 1000), 'now-s')}
              className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
              {copied === 'now-s' ? '복사됨 ✓' : '초 복사'}
            </button>
            <button type="button" onClick={() => now && copy(now, 'now-ms')}
              className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
              {copied === 'now-ms' ? '복사됨 ✓' : 'ms 복사'}
            </button>
          </div>
        </div>
      </div>

      {/* 탭 */}
      <div className="flex gap-2">
        <button onClick={() => setTab('ts')} className={`${btnBase} flex-1 ${tab === 'ts' ? 'bg-sky-500 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-sky-300'}`}>
          타임스탬프 → 날짜
        </button>
        <button onClick={() => setTab('dt')} className={`${btnBase} flex-1 ${tab === 'dt' ? 'bg-sky-500 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-sky-300'}`}>
          날짜 → 타임스탬프
        </button>
      </div>

      {tab === 'ts' && (
        <>
          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="text-sm font-black text-slate-800 mb-5 pb-3 border-b border-slate-100">타임스탬프 입력</h2>
            <label className="block text-xs font-bold text-slate-500 mb-1.5">Unix 타임스탬프 (초 또는 밀리초)</label>
            <input
              className={DEV_INPUT_CLS}
              placeholder="예) 1709280000 또는 1709280000000"
              value={tsInput}
              onChange={e => setTsInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && convertTs()}
            />
            {tsError && <p className="mt-2 text-xs text-red-500">{tsError}</p>}
            <div className="flex gap-2 mt-4">
              <button onClick={handleNow}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-black rounded-xl py-3 text-sm transition-colors">
                현재 시각
              </button>
              <button onClick={() => convertTs()}
                className="flex-1 bg-sky-500 hover:bg-sky-600 text-white font-black rounded-xl py-3 text-sm transition-colors">
                변환하기
              </button>
            </div>
          </section>

          {tsResult && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6">
              <h2 className="text-sm font-black text-slate-800 mb-5 pb-3 border-b border-slate-100">변환 결과</h2>
              <div className="bg-gradient-to-br from-sky-400 to-cyan-500 rounded-2xl p-5 text-white text-center mb-4">
                <p className="text-xs text-white/75 mb-1">KST (한국 표준시)</p>
                <p className="text-xl font-black tracking-tight">{tsResult.kst}</p>
                <p className="text-xs text-white/60 mt-1">입력 단위: {tsResult.unit}</p>
              </div>
              <table className="w-full text-xs">
                <tbody className="divide-y divide-slate-100">
                  <tr className="py-2">
                    <td className="py-2.5 text-slate-500 font-bold w-24">UTC</td>
                    <td className="py-2.5 text-slate-800 font-mono">{tsResult.utc}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-500 font-bold">KST</td>
                    <td className="py-2.5 text-slate-800 font-mono">{tsResult.kst}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-500 font-bold">ISO 8601</td>
                    <td className="py-2.5 text-slate-800 font-mono break-all">{tsResult.iso}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-500 font-bold">밀리초</td>
                    <td className="py-2.5 text-slate-800 font-mono">{tsResult.epoch.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-500 font-bold">지금부터</td>
                    <td className="py-2.5 text-slate-800">{relative(tsResult.epoch)}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5">
                      <select value={extraZone} onChange={e => setExtraZone(e.target.value)} aria-label="다른 시간대"
                        className="text-xs font-bold text-slate-500 bg-slate-50 border border-slate-200 rounded-lg px-1.5 py-1">
                        {EXTRA_ZONES.map(([z, n]) => <option key={z} value={z}>{n}</option>)}
                      </select>
                    </td>
                    <td className="py-2.5 text-slate-800 font-mono">{formatDate(tsResult.date, extraZone)}</td>
                  </tr>
                </tbody>
              </table>
            </section>
          )}
        </>
      )}

      {tab === 'dt' && (
        <>
          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <h2 className="text-sm font-black text-slate-800 mb-5 pb-3 border-b border-slate-100">날짜/시간 입력</h2>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="ts-dt" className="text-xs font-bold text-slate-500">날짜/시간 문자열</label>
              <div className="flex rounded-lg border border-slate-200 overflow-hidden text-[11px] font-bold" role="group" aria-label="입력한 시각의 기준 시간대">
                {[['kst', 'KST'], ['utc', 'UTC'], ['local', '내 기기']].map(([z, t]) => (
                  <button key={z} type="button" onClick={() => { setZone(z); setDtResult(null) }} aria-pressed={zone === z}
                    className={`px-2.5 py-1 transition-colors ${zone === z ? 'bg-sky-500 text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <input
              id="ts-dt"
              className={DEV_INPUT_CLS}
              placeholder="예) 2026-03-01 09:00:00"
              value={dtInput}
              onChange={e => setDtInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && convertDt()}
            />
            <div className="flex items-center justify-between mt-1.5 gap-2">
              <p className="text-[11px] text-slate-400">YYYY-MM-DD HH:MM:SS 또는 ISO 8601 형식 · 시간대가 없으면 위 기준으로 읽습니다</p>
              <button type="button" onClick={() => { setDtInput(new Intl.DateTimeFormat('sv-SE', { timeZone: zone === 'utc' ? 'UTC' : zone === 'kst' ? 'Asia/Seoul' : undefined, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date())) }}
                className="shrink-0 text-[11px] font-bold text-sky-600 hover:text-sky-700">지금</button>
            </div>
            {dtError && <p className="mt-2 text-xs text-red-500 whitespace-pre-line">{dtError}</p>}
            <button onClick={convertDt}
              className="w-full mt-4 bg-sky-500 hover:bg-sky-600 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
              변환하기
            </button>
          </section>

          {dtResult && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6">
              <h2 className="text-sm font-black text-slate-800 mb-5 pb-3 border-b border-slate-100">변환 결과</h2>
              <div className="bg-gradient-to-br from-sky-400 to-cyan-500 rounded-2xl p-5 text-white text-center mb-4">
                <p className="text-xs text-white/75 mb-1">Unix 타임스탬프 (초)</p>
                <p className="text-2xl font-black tracking-tight font-mono">{dtResult.sec}</p>
              </div>
              <table className="w-full text-xs">
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="py-2.5 text-slate-500 font-bold w-24">초(s)</td>
                    <td className="py-2.5 text-slate-800 font-mono">{dtResult.sec}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-500 font-bold">밀리초(ms)</td>
                    <td className="py-2.5 text-slate-800 font-mono">{dtResult.ms.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-500 font-bold">ISO 8601</td>
                    <td className="py-2.5 text-slate-800 font-mono break-all">{dtResult.iso}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-500 font-bold">UTC</td>
                    <td className="py-2.5 text-slate-800 font-mono">{dtResult.utc}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-500 font-bold">KST</td>
                    <td className="py-2.5 text-slate-800 font-mono">{dtResult.kst}</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 text-slate-500 font-bold">지금부터</td>
                    <td className="py-2.5 text-slate-800">{relative(dtResult.ms)}</td>
                  </tr>
                </tbody>
              </table>
            </section>
          )}
        </>
      )}

      <aside className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs text-slate-500 leading-relaxed">
        <h3 className="font-bold text-slate-600 mb-1.5">💡 사용 기준</h3>
        <ul className="space-y-1">
          <li>· Unix 타임스탬프: 1970-01-01 00:00:00 UTC 기준 경과 시간(초 또는 밀리초)</li>
          <li>· 13자리 이상 입력 시 밀리초로 자동 인식합니다</li>
          <li>· 날짜 입력은 고른 기준(KST·UTC·내 기기 시간대)으로 읽고, Z나 +09:00처럼 시간대가 적혀 있으면 그것을 따릅니다</li>
          <li>· KST는 UTC+9 (한국 표준시)입니다</li>
        </ul>
      </aside>
    </div>
  )
}
