import { useState, useRef, useEffect } from 'react'
import styles from './Header.module.css'

const FLAGS = {
  en: { flag: '🇺🇸', label: 'EN' },
  pt: { flag: '🇧🇷', label: 'PT' },
}

function UserMenu({ user, onLogout, lang }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function handler(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const initials = user.name
    .split(' ')
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div className={styles.userMenu} ref={ref}>
      <button
        className={styles.avatar}
        onClick={() => setOpen(o => !o)}
        aria-label="User menu"
      >
        {initials}
      </button>

      {open && (
        <div className={styles.dropdown}>
          <div className={styles.dropdownHead}>
            <span className={styles.dropdownName}>{user.name}</span>
            <span className={styles.dropdownEmail}>{user.email}</span>
          </div>
          <div className={styles.dropdownDivider} />
          <button
            className={styles.dropdownItem}
            onClick={() => { setOpen(false); onLogout() }}
          >
            {lang === 'pt' ? 'Sair' : 'Sign out'}
          </button>
        </div>
      )}
    </div>
  )
}

export function Header({ lastUpdated, currency, onCurrencyChange, lang, onLangChange, t, user, onLogout }) {
  const now = new Date()
  const dateStr = now.toLocaleDateString(lang === 'pt' ? 'pt-BR' : 'en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric',
  })

  const other = lang === 'en' ? 'pt' : 'en'

  return (
    <header className={styles.header}>
      <div className={styles.eyebrow}>
        <span>{dateStr}</span>
        <div className={styles.eyebrowRight}>
          {lastUpdated && (
            <span>
              {t.updated}{' '}
              {lastUpdated.toLocaleTimeString(lang === 'pt' ? 'pt-BR' : 'en-US', {
                hour: '2-digit', minute: '2-digit', hour12: false,
              })}
            </span>
          )}
          <button
            className={styles.langBtn}
            onClick={() => onLangChange(other)}
            aria-label={`Switch to ${FLAGS[other].label}`}
          >
            <span className={styles.flagIcon}>{FLAGS[other].flag}</span>
            <span>{FLAGS[other].label}</span>
          </button>
          {user && <UserMenu user={user} onLogout={onLogout} lang={lang} />}
        </div>
      </div>

      <div className={styles.masthead}>
        <div className={styles.mastheadLeft}>
          <h1 className={styles.wordmark}>Crypto<em>Dash</em></h1>
          <p className={styles.tagline}>{t.tagline}</p>
        </div>
        <select
          className={styles.select}
          value={currency}
          onChange={e => onCurrencyChange(e.target.value)}
          aria-label="Currency"
        >
          <option value="usd">USD $</option>
          <option value="brl">BRL R$</option>
          <option value="eur">EUR €</option>
        </select>
      </div>

      <div className={styles.rule} />
    </header>
  )
}