import { useState } from 'react'
import { Header }      from './components/Header'
import { MarketTable } from './components/MarketTable'
import { DetailPanel } from './components/DetailPanel'
import { AuthPage }    from './components/AuthPage'
import { useMarkets }  from './hooks/useMarkets'
import { translations } from './i18n'
import styles from './App.module.css'

export default function App() {
  const [currency, setCurrency] = useState('usd')
  const [selected, setSelected] = useState(null)
  const [lang, setLang]         = useState('en')
  const [user, setUser]         = useState(null)

  const t = translations[lang]
  const { coins, loading, error, lastUpdated } = useMarkets(currency)

  function handleSelect(coin) {
    setSelected(prev => prev?.id === coin.id ? null : coin)
  }

  function handleCurrencyChange(c) {
    setCurrency(c)
    setSelected(null)
  }

  if (!user) {
    return <AuthPage onLogin={setUser} t={t} lang={lang} onLangChange={setLang} />
  }

  return (
    <div className={styles.app}>
      <Header
        lastUpdated={lastUpdated}
        currency={currency}
        onCurrencyChange={handleCurrencyChange}
        lang={lang}
        onLangChange={setLang}
        t={t}
        user={user}
        onLogout={() => setUser(null)}
      />

      {error && (
        <div className={styles.errorBanner}>
          {error} — {t.error}
        </div>
      )}

      <main className={`${styles.main} ${selected ? styles.split : ''}`}>
        <section className={styles.tablePane}>
          <MarketTable
            coins={coins}
            loading={loading}
            selectedId={selected?.id}
            onSelect={handleSelect}
            currency={currency}
            t={t}
          />
        </section>

        {selected && (
          <aside className={styles.detailPane} key={selected.id}>
            <DetailPanel coin={selected} currency={currency} t={t} />
          </aside>
        )}
      </main>
    </div>
  )
}