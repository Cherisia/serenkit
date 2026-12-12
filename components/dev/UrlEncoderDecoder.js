'use client'
import { useState, useEffect } from 'react'
import { DEV_INPUT_CLS } from '@/lib/devTools'

// 전체 URL이면 구성 요소와 쿼리 파라미터로 나눠 보여준다
function parseUrl(raw) {
  const str = raw.trim()
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(str) || /\s/.test(str)) return null
  try {
    const u = new URL(str)
    return {
      parts: [
        ['프로토콜', u.protocol.replace(':', '')],
        ['호스트', u.hostname],
        ...(u.port ? [['포트', u.port]] : []),
        ['경로', safeDecode(u.pathname)],
        ...(u.hash ? [['해시', safeDecode(u.hash.slice(1))]] : []),
      ],
      params: [...u.searchParams.entries()],
    }
  } catch { return null }
}
function safeDecode(s) { try { return decodeURIComponent(s) } catch { return s } }

export default function UrlEncoderDecoder() {
  const [tab, setTab] = useState('encode')
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [mode, setMode] = useState('component')   // component | uri

  useEffect(() => {
    setError('')
    setCopied(false)
    if (!input) { setOutput(''); return }
    try {
      if (tab === 'encode') {
        setOutput(mode === 'uri' ? encodeURI(input) : encodeURIComponent(input))
      } else {
        setOutput(decodeURIComponent(input.replace(/\+/g, ' ')))
      }
    } catch {
      setOutput('')
      setError(tab === 'decode' ? '유효하지 않은 URL 인코딩 문자열입니다.' : '인코딩 중 오류가 발생했습니다.')
    }
  }, [input, tab, mode])

  const parsed = parseUrl(input)

  function copy() {
    if (!output) return
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  function handleTabChange(t) {
    setTab(t)
    setInput('')
    setOutput('')
    setError('')
    setCopied(false)
  }

  const btnBase = 'px-4 py-2 text-sm font-black rounded-xl transition-colors'

  return (
    <div className="space-y-4">
      {/* 탭 */}
      <div className="flex gap-2">
        <button onClick={() => handleTabChange('encode')} className={`${btnBase} flex-1 ${tab === 'encode' ? 'bg-violet-500 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-violet-300'}`}>
          인코딩
        </button>
        <button onClick={() => handleTabChange('decode')} className={`${btnBase} flex-1 ${tab === 'decode' ? 'bg-violet-500 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:border-violet-300'}`}>
          디코딩
        </button>
      </div>

      <section className="bg-white border border-slate-200 rounded-2xl p-6">
        <h2 className="text-sm font-black text-slate-800 mb-5 pb-3 border-b border-slate-100">
          {tab === 'encode' ? '인코딩할 텍스트' : '디코딩할 URL 문자열'}
        </h2>
        <textarea
          className={`${DEV_INPUT_CLS} min-h-[100px] resize-y`}
          placeholder={tab === 'encode'
            ? '인코딩할 텍스트를 입력하세요.\n예) 안녕하세요? Hello World!'
            : '디코딩할 URL 문자열을 입력하세요.\n예) %EC%95%88%EB%85%95%ED%95%98%EC%84%B8%EC%9A%94'}
          value={input}
          onChange={e => setInput(e.target.value)}
        />
        {tab === 'encode' && (
          <div className="flex gap-1.5 mt-3" role="group" aria-label="인코딩 범위">
            {[['component', '값만 (encodeURIComponent)'], ['uri', '주소 전체 (encodeURI)']].map(([m, t]) => (
              <button key={m} type="button" onClick={() => setMode(m)} aria-pressed={mode === m}
                className={`flex-1 text-[11px] font-bold rounded-lg border px-2 py-1.5 transition-colors ${mode === m ? 'bg-violet-50 border-violet-400 text-violet-700' : 'bg-white border-slate-200 text-slate-500 hover:border-violet-300'}`}>
                {t}
              </button>
            ))}
          </div>
        )}
        {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
        {!error && input && <p className="mt-1.5 text-[11px] text-violet-400 font-bold">입력과 동시에 실시간 변환됩니다</p>}
      </section>

      {output && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-100">
            <h2 className="text-sm font-black text-slate-800">
              {tab === 'encode' ? '인코딩 결과' : '디코딩 결과'}
            </h2>
            <button onClick={copy}
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-violet-50 text-violet-600 hover:bg-violet-100 transition-colors border border-violet-200">
              {copied ? '복사됨 ✓' : '복사'}
            </button>
          </div>
          <div className="bg-gradient-to-br from-violet-400 to-purple-500 rounded-2xl p-5 mb-4">
            <p className="text-xs text-white/75 mb-2 font-bold">
              {tab === 'encode' ? 'percent-encoding 결과' : '디코딩된 텍스트'}
            </p>
            <p className="text-sm text-white font-mono break-all leading-relaxed">{output}</p>
          </div>
          <div className="text-xs text-slate-400 flex gap-4">
            <span>입력 {input.length}자</span>
            <span>출력 {output.length}자</span>
          </div>
        </section>
      )}

      {parsed && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6">
          <h2 className="text-sm font-black text-slate-800 mb-4 pb-3 border-b border-slate-100">URL 구성 요소</h2>
          <table className="w-full text-xs">
            <tbody className="divide-y divide-slate-100">
              {parsed.parts.map(([k, v]) => (
                <tr key={k}>
                  <td className="py-2 pr-3 text-slate-500 font-bold w-20 align-top">{k}</td>
                  <td className="py-2 text-slate-800 font-mono break-all">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {parsed.params.length > 0 && (
            <>
              <p className="text-xs font-bold text-slate-500 mt-4 mb-2">쿼리 파라미터 {parsed.params.length}개 (디코딩한 값)</p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs font-mono border-collapse">
                  <thead>
                    <tr className="bg-slate-50">
                      <th className="text-left px-3 py-2 border border-slate-200 text-slate-500 font-bold">이름</th>
                      <th className="text-left px-3 py-2 border border-slate-200 text-slate-500 font-bold">값</th>
                    </tr>
                  </thead>
                  <tbody>
                    {parsed.params.map(([k, v], i) => (
                      <tr key={i}>
                        <td className="px-3 py-2 border border-slate-200 text-violet-700 font-bold break-all">{k}</td>
                        <td className="px-3 py-2 border border-slate-200 text-slate-700 break-all">{v || <span className="text-slate-300">(빈 값)</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      )}

      <aside className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-xs text-slate-500 leading-relaxed">
        <h3 className="font-bold text-slate-600 mb-1.5">💡 URL 인코딩이란?</h3>
        <ul className="space-y-1">
          <li>· URL에서 사용할 수 없는 문자를 %XX 형식으로 변환하는 방식입니다</li>
          <li>· 한글, 공백, 특수문자 등을 URL에 안전하게 포함시킬 수 있습니다</li>
          <li>· 값만 방식은 <code className="bg-slate-100 px-1 rounded">encodeURIComponent</code>로 /, ?, # 등도 인코딩하고, 주소 전체 방식은 <code className="bg-slate-100 px-1 rounded">encodeURI</code>로 주소 구조 문자를 그대로 둡니다</li>
          <li>· 디코딩할 때 + 기호는 공백으로 읽습니다 (폼 전송 형식)</li>
          <li>· https://로 시작하는 주소를 넣으면 호스트·경로·쿼리 파라미터를 표로 나눠 보여줍니다</li>
          <li>· 쿼리 파라미터 값, 경로 세그먼트 인코딩에 사용됩니다</li>
        </ul>
      </aside>
    </div>
  )
}
