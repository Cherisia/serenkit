// 모든 JSON-LD는 이 컴포넌트로 출력한다 (2칸 들여쓰기, 앞뒤 개행)
// "<"는 <로 바꿔 문자열 안의 </script>가 태그를 닫지 못하게 한다.
export default function JsonLd({ data }) {
  const json = JSON.stringify(data, null, 2).replace(/</g, '\\u003c')
  return (
    <script type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: `\n${json}\n` }} />
  )
}
