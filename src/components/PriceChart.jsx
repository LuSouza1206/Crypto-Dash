import { useMemo } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  LineElement, PointElement,
  LinearScale, CategoryScale,
  Tooltip, Filler,
} from 'chart.js'
import { fmtTime, fmtPrice } from '../lib/format'
import styles from './PriceChart.module.css'

ChartJS.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Filler)

const RANGES = [
  { label: '24h', days: 1 },
  { label: '7D',  days: 7 },
  { label: '1M',  days: 30 },
  { label: '1Y',  days: 365 },
]

export function PriceChart({ data, loading, days, onDaysChange, currency }) {
  const { labels, values, isUp } = useMemo(() => {
    if (!data?.prices?.length) return { labels: [], values: [], isUp: true }
    const prices = data.prices
    const vals = prices.map(p => p[1])
    const lbls = prices.map(p => fmtTime(p[0], days))
    return { labels: lbls, values: vals, isUp: vals[vals.length - 1] >= vals[0] }
  }, [data, days])

  const lineColor = isUp ? '#1e7a4a' : '#c0392b'
  const fillColor = isUp ? 'rgba(30,122,74,0.06)' : 'rgba(192,57,43,0.06)'

  const chartData = {
    labels,
    datasets: [{
      data: values,
      borderColor: lineColor,
      backgroundColor: fillColor,
      borderWidth: 1.5,
      fill: true,
      pointRadius: 0,
      pointHoverRadius: 3,
      pointHoverBackgroundColor: lineColor,
      tension: 0.3,
    }],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 350 },
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1a1208',
        borderColor: 'rgba(26,18,8,0.2)',
        borderWidth: 1,
        padding: 10,
        titleColor: '#a89e8e',
        titleFont: { family: "'DM Mono', monospace", size: 10 },
        bodyColor: '#f5f0e8',
        bodyFont: { family: "'DM Mono', monospace", size: 13, weight: '500' },
        callbacks: {
          title: ctx => ctx[0].label,
          label: ctx => fmtPrice(ctx.raw, currency),
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: {
          color: '#a89e8e',
          font: { family: "'DM Mono', monospace", size: 10 },
          maxTicksLimit: 6, maxRotation: 0, autoSkip: true,
        },
      },
      y: {
        position: 'right',
        grid: { color: 'rgba(26,18,8,0.05)' },
        border: { display: false },
        ticks: {
          color: '#a89e8e',
          font: { family: "'DM Mono', monospace", size: 10 },
          callback: v => fmtPrice(v, currency),
          maxTicksLimit: 5,
        },
      },
    },
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.ranges}>
        {RANGES.map(r => (
          <button
            key={r.days}
            className={`${styles.btn} ${days === r.days ? styles.active : ''}`}
            onClick={() => onDaysChange(r.days)}
          >
            {r.label}
          </button>
        ))}
      </div>
      <div className={styles.chartArea}>
        {loading && <div className={styles.overlay}><span className={styles.spinner} /></div>}
        <Line data={chartData} options={options} />
      </div>
    </div>
  )
}
