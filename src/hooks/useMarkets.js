import { useState, useEffect, useCallback, useRef } from 'react'
import { fetchMarkets } from '../lib/api'

const cache = { data: null, ts: 0 }
const TTL = 60_000

export function useMarkets(currency) {
  const [coins, setCoins] = useState(cache.data ?? [])
  const [loading, setLoading] = useState(!cache.data)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)
  const activeRef = useRef(true)

  const load = useCallback(async (force = false) => {
    const now = Date.now()
    if (!force && cache.data && now - cache.ts < TTL) {
      setCoins(cache.data)
      setLoading(false)
      return
    }
    try {
      const data = await fetchMarkets(currency)
      if (!activeRef.current) return
      cache.data = data
      cache.ts = Date.now()
      setCoins(data)
      setLastUpdated(new Date())
      setError(null)
    } catch (e) {
      if (!activeRef.current) return
      setError(e.message)
    } finally {
      if (activeRef.current) setLoading(false)
    }
  }, [currency])

  useEffect(() => {
    activeRef.current = true
    load()
    const interval = setInterval(() => load(true), TTL)
    return () => {
      activeRef.current = false
      clearInterval(interval)
    }
  }, [load])

  return { coins, loading, error, lastUpdated, refresh: () => load(true) }
}