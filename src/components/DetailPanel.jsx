import { useState } from 'react'
import { fmtPrice, fmtBig, fmtPct } from '../lib/format'
import { useHistory } from '../hooks/useHistory'
import { PriceChart } from './PriceChart'
import styles from './DetailPanel.module.css'

function Stat({ label, value }) {
  return (
    <div className={styles.stat}>
      <span className={styles.statLabel}>{label}</span>
      <span className={styles.statValue}>{value}</span>
    </div>
  )
}

export function DetailPanel({ coin, currency }) {
  const [days, setDays] = useState(1)
  const { data, loading } = useHistory(coin.id, currency, days)

  const chg24 = coin.price_change_percentage_24h_in_currency
  const isUp  = chg24 >= 0

  return (
    <div className={styles.panel}>
      <div className={styles.topBar}>
        <span className={styles.topLabel}>Selected</span>
        <span className={`${styles.topChg} ${isUp ? styles.pos : styles.neg}`}>
          {fmtPct(chg24)} 24h
        </span>
      </div>

      <div className={styles.hero}>
        <div className={styles.coinMeta}>
          <img src={coin.image} alt={coin.name} className={styles.img} />
          <div>
            <h2 className={styles.coinName}>{coin.name}</h2>
            <span className={styles.coinSymbol}>{coin.symbol.toUpperCase()}</span>
          </div>
        </div>
        <p className={styles.price}>{fmtPrice(coin.current_price, currency)}</p>
      </div>

      <div className={styles.divider} />

      <div className={styles.stats}>
        <Stat label="24h High"     value={fmtPrice(coin.high_24h, currency)} />
        <Stat label="24h Low"      value={fmtPrice(coin.low_24h, currency)} />
        <Stat label="Market Cap"   value={fmtBig(coin.market_cap, currency)} />
        <Stat label="Volume 24h"   value={fmtBig(coin.total_volume, currency)} />
        <Stat label="Circ. Supply" value={`${(coin.circulating_supply / 1e6).toFixed(2)}M`} />
        <Stat label="Rank"         value={`#${coin.market_cap_rank}`} />
      </div>

      <div className={styles.divider} />

      <PriceChart
        data={data}
        loading={loading}
        days={days}
        onDaysChange={setDays}
        currency={currency}
      />
    </div>
  )
}
