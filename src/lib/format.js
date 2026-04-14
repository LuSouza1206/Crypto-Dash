const SYMBOLS = { usd: '$', brl: 'R$', eur: '€' }

export function sym(currency) {
  return SYMBOLS[currency] ?? '$'
}

export function fmtPrice(value, currency = 'usd') {
  const s = sym(currency)
  if (value == null) return `${s}—`
  if (value >= 1_000) {
    return s + value.toLocaleString('en-US', { maximumFractionDigits: 2 })
  }
  if (value >= 1) return s + value.toFixed(2)
  return s + value.toFixed(6)
}

export function fmtBig(value, currency = 'usd') {
  const s = sym(currency)
  if (value == null) return '—'
  if (value >= 1e12) return s + (value / 1e12).toFixed(2) + 'T'
  if (value >= 1e9)  return s + (value / 1e9).toFixed(2) + 'B'
  if (value >= 1e6)  return s + (value / 1e6).toFixed(2) + 'M'
  return s + value.toLocaleString('en-US')
}

export function fmtPct(value, { sign = true } = {}) {
  if (value == null) return '—'
  const prefix = sign && value > 0 ? '+' : ''
  return prefix + value.toFixed(2) + '%'
}

export function fmtTime(ts, days) {
  const d = new Date(ts)
  if (days <= 1) return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
  if (days <= 30) return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
}
