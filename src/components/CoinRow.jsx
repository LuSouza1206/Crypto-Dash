import { fmtPrice, fmtBig, fmtPct } from '../lib/format'
import styles from './CoinRow.module.css'

function PctCell({ value }) {
  if (value == null) return <td className={styles.td}>—</td>
  const cls = value >= 0 ? styles.pos : styles.neg
  return (
    <td className={`${styles.td} ${styles.mono} ${styles.right}`}>
      <span className={`${styles.badge} ${cls}`}>{fmtPct(value)}</span>
    </td>
  )
}

export function CoinRow({ coin, currency, isActive, onClick }) {
  return (
    <tr
      className={`${styles.row} ${isActive ? styles.active : ''}`}
      onClick={onClick}
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick()}
      role="button"
      aria-pressed={isActive}
      style={{ '--index': coin.market_cap_rank - 1 }}
    >
      <td className={`${styles.td} ${styles.rank}`}>{coin.market_cap_rank}</td>
      <td className={styles.td}>
        <div className={styles.coinInfo}>
          <img src={coin.image} alt={coin.name} className={styles.coinImg} loading="lazy" />
          <div>
            <span className={styles.coinName}>{coin.name}</span>
            <span className={styles.coinSymbol}>{coin.symbol.toUpperCase()}</span>
          </div>
        </div>
      </td>
      <td className={`${styles.td} ${styles.mono} ${styles.right}`}>
        {fmtPrice(coin.current_price, currency)}
      </td>
      <PctCell value={coin.price_change_percentage_1h_in_currency} />
      <PctCell value={coin.price_change_percentage_24h_in_currency} />
      <PctCell value={coin.price_change_percentage_7d_in_currency} />
      <td className={`${styles.td} ${styles.mono} ${styles.right} ${styles.muted} ${styles.hideOnMobile}`}>
        {fmtBig(coin.market_cap, currency)}
      </td>
      <td className={`${styles.td} ${styles.mono} ${styles.right} ${styles.muted} ${styles.hideOnMobile}`}>
        {fmtBig(coin.total_volume, currency)}
      </td>
    </tr>
  )
}
