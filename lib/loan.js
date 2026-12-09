// 대출 상환 계산. 대출 이자 계산기와 대출 금액별 페이지가 함께 쓴다.
export function calcEqualInstallment(principal, annualRate, months) {
  // 원리금균등상환
  const r = annualRate / 100 / 12
  if (r === 0) {
    const monthly = principal / months
    return {
      monthlyPayment: monthly,
      schedule: Array.from({ length: months }, (_, i) => ({
        month: i + 1,
        payment: monthly,
        principal: monthly,
        interest: 0,
        balance: principal - monthly * (i + 1),
      })),
    }
  }
  const monthly = (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
  let balance = principal
  const schedule = []
  for (let i = 1; i <= months; i++) {
    const interest = balance * r
    const princ = monthly - interest
    balance -= princ
    schedule.push({
      month: i,
      payment: monthly,
      principal: princ,
      interest,
      balance: Math.max(0, balance),
    })
  }
  return { monthlyPayment: monthly, schedule }
}

export function calcEqualPrincipal(principal, annualRate, months) {
  // 원금균등상환
  const r = annualRate / 100 / 12
  const monthlyPrincipal = principal / months
  let balance = principal
  const schedule = []
  for (let i = 1; i <= months; i++) {
    const interest = balance * r
    const payment = monthlyPrincipal + interest
    balance -= monthlyPrincipal
    schedule.push({
      month: i,
      payment,
      principal: monthlyPrincipal,
      interest,
      balance: Math.max(0, balance),
    })
  }
  const firstPayment = schedule[0]?.payment ?? 0
  const lastPayment = schedule[schedule.length - 1]?.payment ?? 0
  return { firstPayment, lastPayment, schedule }
}

export function calcBullet(principal, annualRate, months) {
  // 만기일시상환
  const r = annualRate / 100 / 12
  const monthlyInterest = principal * r
  const schedule = Array.from({ length: months }, (_, i) => {
    const isLast = i === months - 1
    return {
      month: i + 1,
      payment: isLast ? principal + monthlyInterest : monthlyInterest,
      principal: isLast ? principal : 0,
      interest: monthlyInterest,
      balance: isLast ? 0 : principal,
    }
  })
  return { monthlyInterest, schedule }
}

// ===== 대출 금액별 페이지 (/cal/loan/[만원]/) =====
export const LOAN_AMOUNTS = [1000, 2000, 3000, 5000, 7000, 10000, 15000, 20000, 25000, 30000, 35000, 40000, 50000, 60000, 70000, 80000, 100000]
export const loanPath = (man) => `/cal/loan/${man}/`
/** 만원 → "3억", "1억 5천만", "5천만" */
export function loanLabel(man) {
  const eok = Math.floor(man / 10000), rest = man % 10000
  const r = rest ? `${rest % 1000 ? rest.toLocaleString('ko-KR') : `${rest / 1000}천`}만` : ''
  return eok ? `${eok}억${r ? ` ${r}` : ''}` : r
}
