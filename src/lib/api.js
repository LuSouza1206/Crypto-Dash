const BASE = '/api'

async function get(path, params = {}) {
  const url = new URL(path, window.location.origin)
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)))
  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`API ${res.status}: ${res.statusText}`)
  return res.json()
}

export function fetchMarkets(currency = 'usd', perPage = 20) {
  return get('/api/coins/markets', {
    vs_currency: currency,
    order: 'market_cap_desc',
    per_page: perPage,
    page: 1,
    sparkline: false,
    price_change_percentage: '1h,24h,7d',
  })
}

export function fetchHistory(coinId, currency = 'usd', days = 1) {
  const params = { vs_currency: currency, days }
  if (days <= 1) params.interval = 'hourly'
  return get(`/api/coins/${coinId}/market_chart`, params)
}

export function fetchGlobal() {
  return get('/api/global')
}