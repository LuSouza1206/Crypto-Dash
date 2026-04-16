import { useState, useMemo } from 'react'
import { CoinRow } from './CoinRow'
import styles from './MarketTable.module.css'

export function MarketTable({ coins, loading, selectedId, onSelect, currency, t }) {
  const [query, setQuery]     = useState('')
  const [sortKey, setSortKey] = useState('market_cap_rank')
  const [sortDir, setSortDir] = useState(1)

  const COLS = [
    { label: t.cols.rank,  key: 'market_cap_rank',                        align: 'right' },
    { label: t.cols.name,  key: 'name',                                    align: 'left'  },
    { label: t.cols.price, key: 'current_price',                           align: 'right' },
    { label: t.cols.h1,    key: 'price_change_percentage_1h_in_currency',  align: 'right' },
    { label: t.cols.h24,   key: 'price_change_percentage_24h_in_currency', align: 'right' },
    { label: t.cols.d7,    key: 'price_change_percentage_7d_in_currency',  align: 'right' },
    { label: t.cols.mcap,  key: 'market_cap',                              align: 'right', hide: true },
    { label: t.cols.vol,   key: 'total_volume',                            align: 'right', hide: true },
  ]

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return coins.filter(c =>
      c.name.toLowerCase().includes(q) || c.symbol.toLowerCase().includes(q)
    )
  }, [coins, query])

  const sorted = useMemo(() =>
    [...filtered].sort((a, b) => {
      const av = a[sortKey] ?? 0, bv = b[sortKey] ?? 0
      return sortDir * (av < bv ? -1 : av > bv ? 1 : 0)
    }),
    [filtered, sortKey, sortDir]
  )

  function handleSort(key) {
    if (sortKey === key) setSortDir(d => -d)
    else { setSortKey(key); setSortDir(1) }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <input
          type="search"
          placeholder={t.search}
          className={styles.search}
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        {loading && coins.length > 0 && <span className={styles.pulse} aria-label="Refreshing" />}
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr className={styles.headRow}>
              {COLS.map(col => (
                <th
                  key={col.key}
                  className={`${styles.th} ${col.align === 'right' ? styles.right : ''} ${col.hide ? styles.hideOnMobile : ''}`}
                  onClick={() => handleSort(col.key)}
                >
                  <span className={`${styles.thInner} ${sortKey === col.key ? styles.thActive : ''}`}>
                    {col.label}
                    {sortKey === col.key && <span className={styles.arrow}>{sortDir > 0 ? '↑' : '↓'}</span>}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading && !coins.length
              ? Array.from({ length: 12 }).map((_, i) => (
                  <tr key={i} className={styles.skeletonRow}>
                    {COLS.map((col, j) => (
                      <td key={j} className={`${styles.td} ${col.hide ? styles.hideOnMobile : ''}`}>
                        <div className={styles.skeletonCell} style={{ width: `${35 + (i * j * 7) % 45}%` }} />
                      </td>
                    ))}
                  </tr>
                ))
              : sorted.map(coin => (
                  <CoinRow
                    key={coin.id}
                    coin={coin}
                    currency={currency}
                    isActive={selectedId === coin.id}
                    onClick={() => onSelect(coin)}
                  />
                ))
            }
          </tbody>
        </table>

        {!loading && !sorted.length && query && (
          <div className={styles.empty}>{t.noResults} <em>"{query}"</em></div>
        )}
      </div>
    </div>
  )
}