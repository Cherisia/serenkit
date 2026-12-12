'use client'
import { useState, useRef } from 'react'
import { DEV_INPUT_CLS } from '@/lib/devTools'

const MAX_FILE = 5 * 1024 * 1024   // 브라우저가 버벅이지 않게 5MB까지

// 문자열 ↔ Base64 (UTF-8)
function encodeText(str) {
  const bytes = new TextEncoder().encode(str)
  let bin = ''
  bytes.forEach(b => { bin += String.fromCharCode(b) })
  return btoa(bin)
}
const toUrlSafe = (b64) => b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
// URL-safe·공백·data URI 머리말을 정리하고 패딩을 채운다
function normalizeB64(input) {
  let s = input.trim().replace(/^data:[^,]*;base64,/, '').replace(/\s+/g, '').replace(/-/g, '+').replace(/_/g, '/')
  while (s.length % 4) s += '='
  return s
}
function decodeBytes(input) {
  const bin = atob(normalizeB64(input))
  return Uint8Array.from(bin, c => c.charCodeAt(0))
}
const mimeOf = (input) => input.trim().match(/^data:([^;,]+)/)?.[1] ?? null
const fmtSize = (n) => n < 1024 ? `${n}B` : n < 1048576 ? `${(n / 1024).toFixed(1)}KB` : `${(n / 1048576).toFixed(2)}MB`

export default function Base64Tool() {
  const [tab, setTab] = useState('encode')
  const [input, setInput] = useState('')
  const [urlSafe, setUrlSafe] = useState(false)
  const [output, setOutput] = useState('')
  const [file, setFile] = useState(null)        // { name, type, size, dataUri, b64 }
  const [binary, setBinary] = useState(null)    // 디코딩 결과가 텍스트가 아닐 때 { bytes, mime }
  const [error, setError] = useState('')
  const [copied, setCopied] = useState('')
  const fileRef = useRef(null)

  function reset() {
    setOutput(''); setError(''); setCopied(''); setBinary(null)
  }

  function process() {
    reset()
    if (tab === 'encode') {
      if (!input) { setError('텍스트를 입력해주세요.'); return }
      try {
        const b64 = encodeText(input)
        setOutput(urlSafe ? toUrlSafe(b64) : b64)
      } catch {
        setError('인코딩 중 오류가 발생했습니다.')
      }
    } else {
      if (!input.trim()) { setError('Base64 문자열을 입력해주세요.'); return }
      try {
        const bytes = decodeBytes(input)
        try {
          setOutput(new TextDecoder('utf-8', { fatal: true }).decode(bytes))
        } catch {
          // UTF-8 글자가 아니면 파일(이미지 등)로 본다
          const mime = mimeOf(input) || 'application/octet-stream'
          const url = mime.startsWith('image/') ? URL.createObjectURL(new Blob([bytes], { type: mime })) : null
          setBinary({ bytes, mime, url })
        }
      } catch {
        setError('유효하지 않은 Base64 문자열입니다. 올바른 Base64 인코딩 값을 입력해주세요.')
      }
    }
  }

  function readFile(f) {
    if (!f) return
    reset()
    if (f.size > MAX_FILE) { setError(`파일은 ${fmtSize(MAX_FILE)}까지 변환할 수 있습니다.`); return }
    const reader = new FileReader()
    reader.onload = () => {
      const dataUri = String(reader.result)
      const b64 = dataUri.split(',')[1] ?? ''
      setFile({ name: f.name, type: f.type || 'application/octet-stream', size: f.size, dataUri, b64 })
    }
    reader.readAsDataURL(f)
  }

  function copy(text, key) {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key)
      setTimeout(() => setCopied(''), 1500)
    })
  }

  function downloadBinary() {
    const ext = binary.mime.split('/')[1]?.replace('jpeg', 'jpg').replace(/[^a-z0-9]/gi, '') || 'bin'
    const url = URL.createObjectURL(new Blob([binary.bytes], { type: binary.mime }))
    const a = document.createElement('a')
    a.href = url; a.download = `decoded.${ext}`; a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  function handleTabChange(t) {
    setTab(t); setInput(''); setFile(null); reset()
  }

  const btnBase = 'px-4 py-2 text-sm font-black rounded-xl transition-colors'
  const copyBtn = (key) => `text-xs font-bold px-3 py-1.5 rounded-lg transition-colors border ${copied === key ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border-emerald-200'}`
  const fileOut = file ? (urlSafe ? toUrlSafe(file.b64) : file.b64) : ''

  return (
    <div className="space-y-4">
      {/* 탭 */}
      <div className="grid grid-cols-3 gap-2">
        {[['encode', '텍스트 인코딩'], ['decode', '디코딩'], ['file', '파일 → Base64']].map(([t, label]) => (
          <button key={t} type="button" onClick={() => handleTabChange(t)} aria-pressed={tab === t}
            className={`${btnBase} ${tab === t ? 'bg-emerald-500 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-emerald-300'}`}>
            {label}
          </button>
        ))}
      </div>

      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <h2 className="text-sm font-black text-slate-800 mb-5 pb-3 border-b border-slate-100">
          {tab === 'encode' ? '인코딩할 텍스트 입력' : tab === 'decode' ? 'Base64 문자열 입력' : '파일 선택'}
        </h2>

        {tab === 'file' ? (
          <div
            role="button" tabIndex={0}
            onClick={() => fileRef.current?.click()}
            onKeyDown={(e) => e.key === 'Enter' && fileRef.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); readFile(e.dataTransfer.files[0]) }}
            className="flex flex-col items-center justify-center min-h-32 rounded-xl border-2 border-dashed border-slate-200 hover:border-emerald-300 hover:bg-slate-50 cursor-pointer transition-colors px-4 text-center">
            {file ? (
              <>
                {file.type.startsWith('image/') && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={file.dataUri} alt={file.name} className="max-h-28 max-w-full object-contain rounded-lg mb-2" />
                )}
                <p className="text-sm font-bold text-slate-700 break-all">{file.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{file.type} · {fmtSize(file.size)} · 눌러서 다른 파일 선택</p>
              </>
            ) : (
              <>
                <p className="text-sm font-bold text-slate-500">파일을 끌어다 놓거나 눌러서 선택</p>
                <p className="text-xs text-slate-400 mt-1">이미지·PDF 등 {fmtSize(MAX_FILE)}까지 · 파일은 서버로 보내지 않습니다</p>
              </>
            )}
            <input ref={fileRef} type="file" className="hidden" onChange={(e) => readFile(e.target.files[0])} aria-label="Base64로 바꿀 파일 선택" />
          </div>
        ) : (
          <textarea
            className={`${DEV_INPUT_CLS} min-h-[120px] resize-y`}
            placeholder={tab === 'encode' ? '인코딩할 텍스트를 입력하세요...' : 'Base64 문자열을 입력하세요 (data:image/png;base64,... 형식도 됩니다)'}
            aria-label={tab === 'encode' ? '인코딩할 텍스트' : 'Base64 문자열'}
            value={input}
            onChange={e => { setInput(e.target.value); reset() }}
          />
        )}

        {tab !== 'decode' && (
          <label className="flex items-center gap-2 mt-3 text-xs text-slate-600 cursor-pointer">
            <input type="checkbox" checked={urlSafe} onChange={e => { setUrlSafe(e.target.checked); setOutput('') }} className="accent-emerald-500" />
            URL-safe 방식 (<code className="font-mono">+/</code> 대신 <code className="font-mono">-_</code>, <code className="font-mono">=</code> 없음)
          </label>
        )}
        {tab === 'decode' && <p className="mt-2 text-[11px] text-slate-400">URL-safe 방식과 패딩(=)이 빠진 문자열도 그대로 디코딩합니다.</p>}

        {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
        {tab !== 'file' && (
          <button onClick={process}
            className="w-full mt-4 bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-xl py-3.5 text-sm transition-colors">
            {tab === 'encode' ? 'Base64 인코딩' : 'Base64 디코딩'}
          </button>
        )}
      </section>

      {output && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100">
            <h2 className="text-sm font-black text-slate-800">{tab === 'encode' ? '인코딩 결과' : '디코딩 결과'}</h2>
            <button onClick={() => copy(output, 'out')} className={copyBtn('out')}>{copied === 'out' ? '복사됨 ✓' : '복사'}</button>
          </div>
          <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl p-5 mb-4">
            <p className="text-xs text-white/75 mb-2 font-bold">{tab === 'encode' ? 'Base64 인코딩 결과' : '디코딩된 텍스트'}</p>
            <p className="text-sm text-white font-mono break-all whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto">{output}</p>
          </div>
          <div className="text-xs text-slate-400 flex gap-4">
            <span>입력 {input.length.toLocaleString()}자</span>
            <span>출력 {output.length.toLocaleString()}자</span>
            {tab === 'encode' && input.length > 0 && (
              <span>크기 {output.length >= input.length ? '+' : ''}{Math.round((output.length / input.length - 1) * 100)}%</span>
            )}
          </div>
        </section>
      )}

      {binary && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="text-sm font-black text-slate-800 mb-5 pb-3 border-b border-slate-100">디코딩 결과 (파일)</h2>
          {binary.url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={binary.url} alt="디코딩된 이미지"
              className="max-h-64 max-w-full object-contain rounded-lg border border-slate-100 mb-4 mx-auto" />
          )}
          <p className="text-xs text-slate-500 mb-3">글자가 아닌 데이터입니다 · {binary.mime} · {fmtSize(binary.bytes.length)}</p>
          <button type="button" onClick={downloadBinary}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-black rounded-xl py-3 text-sm transition-colors">
            파일로 내려받기
          </button>
        </section>
      )}

      {file && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-black text-slate-800 pb-3 border-b border-slate-100">변환 결과 · {fmtSize(fileOut.length)}</h2>
          {[
            ['Base64', fileOut, 'b64'],
            ['Data URI (img src·CSS에 바로 쓰기)', `data:${file.type};base64,${file.b64}`, 'uri'],
          ].map(([label, text, key]) => (
            <div key={key}>
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-xs font-bold text-slate-500">{label}</p>
                <button onClick={() => copy(text, key)} className={copyBtn(key)}>{copied === key ? '복사됨 ✓' : '복사'}</button>
              </div>
              <p className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-[11px] font-mono text-slate-600 break-all max-h-28 overflow-y-auto">{text}</p>
            </div>
          ))}
        </section>
      )}

      <aside className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs text-slate-500 leading-relaxed">
        <h3 className="font-bold text-slate-600 mb-1.5">💡 Base64란?</h3>
        <ul className="space-y-1">
          <li>· 바이너리 데이터를 ASCII 문자로 표현하는 인코딩 방식입니다</li>
          <li>· 이메일 첨부 파일, 이미지 data URI, JWT 토큰 등에 사용됩니다</li>
          <li>· 원본 대비 약 33% 크기가 증가합니다</li>
          <li>· 한글, 이모지 등 유니코드 문자는 UTF-8로 처리합니다</li>
          <li>· URL-safe 방식은 주소나 JWT에 쓰도록 <code className="font-mono">+</code>, <code className="font-mono">/</code>를 <code className="font-mono">-</code>, <code className="font-mono">_</code>로 바꾸고 <code className="font-mono">=</code>를 뺍니다</li>
          <li>· 파일 변환은 브라우저 안에서만 처리하고 서버로 보내지 않습니다</li>
        </ul>
      </aside>
    </div>
  )
}
