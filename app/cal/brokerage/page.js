import CalcLayout from '@/components/calculator/CalcLayout'
import BrokerageCalc from '@/components/calculator/BrokerageCalc'
import JsonLd from '@/components/share/JsonLd'
import { pageMetadata, toolJsonLd } from '@/lib/seo'

const seo = {
  path: '/cal/brokerage/',
  name: "중개수수료 계산기",
  title: "중개수수료 계산기 2026 - 부동산 복비 계산",
  description: "매매가나 보증금, 월세를 넣으면 부동산 중개수수료(복비) 상한액을 계산하는 중개수수료 계산기입니다. 주택·오피스텔·상가 요율과 한도액, 월세 환산 금액, 부가세까지 함께 확인할 수 있습니다.",
  intro: "매매가나 전세·월세 보증금을 넣으면 법정 상한요율로 부동산 중개수수료(복비)를 바로 계산할 수 있습니다.",
  keywords: ["중개수수료 계산기", "복비 계산기", "부동산 중개수수료", "복비 계산", "중개보수 계산", "월세 복비", "전세 복비", "중개수수료 요율표"],
  alternateName: ["복비 계산기", "중개보수 계산기"],
  features: ["매매·전세·월세 중개수수료 계산", "월세 거래금액 환산", "주택 요율표", "부가세 포함 계산"],
  category: 'FinanceApplication',
  modified: '2026-12-09',
}

export const metadata = pageMetadata(seo)

const faqs = [
  { q: "5억 아파트 매매 복비는 얼마인가요?", a: "2억 원 이상 9억 원 미만 주택 매매는 상한요율 0.4%라서 5억 원이면 최대 200만 원입니다. 부가세 10%를 따로 받는 일반과세자 중개사무소라면 220만 원까지 될 수 있습니다." },
  { q: "전세 3억 원 복비는 얼마인가요?", a: "1억 원 이상 6억 원 미만 주택 임대차는 상한요율 0.3%라서 3억 원 전세는 최대 90만 원입니다. 상한요율은 최대치이므로 중개사와 협의해 낮출 수 있습니다." },
  { q: "월세 복비는 어떻게 계산하나요?", a: "보증금 + 월세 × 100을 거래금액으로 보고, 이 값이 5천만 원 미만이면 보증금 + 월세 × 70으로 다시 계산합니다. 보증금 1천만 원, 월세 60만 원이면 7천만 원이 되어 0.4%인 28만 원이 상한입니다." },
  { q: "중개수수료는 누가 내나요?", a: "매매는 매도인과 매수인이, 임대차는 임대인과 임차인이 각자 자기 쪽 중개사에게 냅니다. 계산기 결과는 한쪽이 내는 금액입니다." },
  { q: "오피스텔 중개수수료는 다른가요?", a: "전용 85㎡ 이하이고 부엌·화장실 등을 갖춘 주거용 오피스텔은 매매 0.5%, 임대차 0.4% 이내입니다. 그 밖의 오피스텔과 토지·상가는 0.9% 이내에서 협의합니다." },
  { q: "복비에 부가세가 붙나요?", a: "일반과세자인 중개사무소는 중개수수료의 10%를 부가세로 더 받을 수 있습니다. 간이과세자는 부가세율이 낮으니 영수증 발급 여부와 함께 미리 확인하세요." },
]

export default function Page() {
  return (
    <>
      <JsonLd data={toolJsonLd(seo)} />
      <CalcLayout title={seo.name} desc={seo.intro} currentUrl={seo.path} faqs={faqs}>
        <BrokerageCalc />
      </CalcLayout>
    </>
  )
}
