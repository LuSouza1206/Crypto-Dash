import { useState, useEffect, useRef } from 'react'
import { fetchHistory } from '../lib/api'

const cache = new Map()

export function useHistory(coinId, currency, days) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const activeRef = useRef(true)

  useEffect(() => {
    if (!coinId) return
    activeRef.current = true

    const key = `${coinId}-${currency}-${days}`
    if (cache.has(key)) {
      setData(cache.get(key))
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    fetchHistory(coinId, currency, days)
      .then(d => {
        if (!activeRef.current) return
        cache.set(key, d)
        setData(d)
        setLoading(false)
      })
      .catch(e => {
        if (!activeRef.current) return
        setError(e.message)
        setLoading(false)
      })

    return () => { activeRef.current = false }
  }, [coinId, currency, days])

  return { data, loading, error }
}